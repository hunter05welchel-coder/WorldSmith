"""Builds Marrow's 3D map terrain from the geography written in world/03.

Everything is laid out in map coordinates: x runs west (0) to east (1), y runs north (0) to south (1).
The same coordinates, times 100, are what the app stores in an entry's "Map pin" field. The map is
1,000 km across, and heights are real metres: sea floor below 0, the Spine's highest peaks about 5,000 (canon: −1 to 10 °C on the peaks in summer).

Steps: the canon layout (coasts, the Spine, the Pale, the Sink, the Ashward's volcanoes) gives the big
shapes at 2048 px; tools/landscape.py runs FastScape landscape evolution over them so rivers carve real
valleys and hills everywhere, then puts the canon shapes back; that is raised to 4096 px (about 244 m a
sample) and tools/erode.c rains on it for the fine gullies; then the land is painted into masks the map's
shader colours (forest, farmland, rock, marsh, sand, volcanic rock, barrens, tundra, rivers, lava, ice, towns).

Writes app/src/main/assets/map/terrain.js (512 px, loads first), map/terrain-hd.js (2048 px heights,
1024 px masks, loaded after), and map/tiles/ (the full 4096 px heights in 16 x 16 tiles the map streams in
only where you look, the way big games stream terrain). Run: python3 tools/make_terrain.py
(numpy, scipy, Pillow, gcc, fastscapelib)
To change the land itself (a coastline, a mountain), change the layout below and run it again.
"""
import base64, zlib, io, json, os, subprocess, sys
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'app', 'src', 'main', 'assets', 'map')
N = int(os.environ.get('N', 4096))          # height samples per side (4096 = about a quarter of a kilometre each)
N_MACRO = int(os.environ.get('N_MACRO', 2048))   # the big shapes and the landscape evolution run at this size
KM = 1000.0 / N                              # kilometres per sample
DROPS = int(os.environ.get('DROPS', N * N // 4))
rng = np.random.default_rng(1312)

# ---------------------------------------------------------------- noise
LAT = 256
lattices = [rng.random((LAT, LAT)).astype(np.float32) for _ in range(24)]

def vnoise(x, y, seed=0):
    g = lattices[seed % len(lattices)]
    xi, yi = np.floor(x).astype(np.int64), np.floor(y).astype(np.int64)
    xf, yf = (x - xi).astype(np.float32), (y - yi).astype(np.float32)
    u, v = xf * xf * (3 - 2 * xf), yf * yf * (3 - 2 * yf)
    x0, y0 = xi % LAT, yi % LAT
    x1, y1 = (x0 + 1) % LAT, (y0 + 1) % LAT
    a, b, c, d = g[y0, x0], g[y0, x1], g[y1, x0], g[y1, x1]
    return (a + (b - a) * u) + ((c + (d - c) * u) - (a + (b - a) * u)) * v

def fbm(x, y, oct=5, seed=0, lac=2.0, gain=0.5):
    s, a, f, norm = 0, 1.0, 1.0, 0
    for o in range(oct):
        s = s + a * vnoise(x * f + o * 17.3, y * f - o * 9.1, seed + o)
        norm += a; a *= gain; f *= lac
    return s / norm

def nz(x, y, oct=5, seed=0): return fbm(x, y, oct, seed) * 2 - 1

def ridged(x, y, oct=5, seed=0, gain=0.5):
    s, a, f, norm = 0, 1.0, 1.0, 0
    for o in range(oct):
        n = 1 - np.abs(vnoise(x * f + o * 31.7, y * f + o * 7.7, seed + 40 + o) * 2 - 1)
        s = s + a * n * n; norm += a; a *= gain; f *= 2.0
    return s / norm

def sstep(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)

def band(v, a, b, soft=0.03): return sstep(a - soft, a + soft, v) * sstep(b + soft, b - soft, v)

def seg_dist(x, y, pts):
    """Distance to a polyline, and how far along it (0..1) the nearest point is."""
    best = np.full(x.shape, 1e9, np.float32); along = np.zeros(x.shape, np.float32)
    total = sum(np.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(pts[:-1], pts[1:])); acc = 0
    for (ax, ay), (bx, by) in zip(pts[:-1], pts[1:]):
        dx, dy = bx - ax, by - ay; L2 = dx * dx + dy * dy + 1e-12
        t = np.clip(((x - ax) * dx + (y - ay) * dy) / L2, 0, 1)
        d = np.hypot(x - (ax + t * dx), y - (ay + t * dy))
        m = d < best; best = np.where(m, d, best)
        along = np.where(m, (acc + t * np.sqrt(L2)) / total, along); acc += np.sqrt(L2)
    return best, along

# ---------------------------------------------------------------- layout (matches world/03 and every map pin)
OSSLAND = [  # the coastline of Ossland, clockwise from the north-west; noise roughens it
    (0.17, 0.20), (0.22, 0.12), (0.30, 0.085), (0.36, 0.105), (0.40, 0.07), (0.47, 0.078), (0.52, 0.05),
    (0.58, 0.07), (0.64, 0.058), (0.70, 0.09), (0.76, 0.075), (0.80, 0.13), (0.775, 0.19), (0.84, 0.24),
    (0.885, 0.31), (0.87, 0.40), (0.895, 0.47), (0.86, 0.55), (0.875, 0.61), (0.82, 0.665), (0.75, 0.66),
    (0.70, 0.705), (0.63, 0.69), (0.585, 0.735), (0.53, 0.70), (0.47, 0.715), (0.42, 0.69), (0.36, 0.715),
    (0.30, 0.68), (0.25, 0.695), (0.21, 0.645), (0.19, 0.595), (0.165, 0.567), (0.18, 0.535), (0.15, 0.50),
    (0.13, 0.44), (0.15, 0.38), (0.125, 0.32), (0.16, 0.27)]
ASHWARD = [  # volcanoes of the Ashward: x, y, shore radius (map units), old peak index -> metres below
    (0.36, 0.865, 0.030, 0.42), (0.44, 0.835, 0.026, 0.38), (0.515, 0.878, 0.048, 0.62),
    (0.60, 0.848, 0.032, 0.50), (0.675, 0.886, 0.028, 0.40), (0.745, 0.852, 0.022, 0.32),
    (0.47, 0.926, 0.018, 0.25), (0.57, 0.922, 0.016, 0.22)]
SINK = (0.665, 0.445, 0.034)          # a collapsed basin forty miles across
GULLET = (0.555, 0.765)
HOT_WELLS = (0.795, 0.49)
STREAMS = [
    [(0.47, 0.22), (0.42, 0.26), (0.36, 0.27), (0.29, 0.255), (0.22, 0.24)],
    [(0.58, 0.20), (0.63, 0.16), (0.66, 0.11), (0.68, 0.07)],
    [(0.56, 0.60), (0.60, 0.645), (0.63, 0.69)],
    [(0.50, 0.58), (0.47, 0.62), (0.43, 0.66), (0.40, 0.695)],
]
VELL = [(0.515, 0.485), (0.47, 0.505), (0.42, 0.522), (0.385, 0.532), (0.345, 0.537),
        (0.30, 0.548), (0.255, 0.553), (0.215, 0.558), (0.17, 0.562)]
SCORCH = [(0.43, 0.205), (0.655, 0.31)]          # Luxna's scorched line across the Spine
RIME_WALL = [(0.20, 0.248), (0.33, 0.241), (0.47, 0.250)]
RIMEGATE = (0.37, 0.236)                         # the one easy pass
TOWNS = [  # name, x, y, radius in km (from each place's Layout in world/04)
    ('Greyhallow', 0.385, 0.528, 2.6), ('Cinderhaven', 0.528, 0.892, 1.7), ('Saltmere', 0.169, 0.470, 1.6),
    ('Vellmouth', 0.198, 0.552, 0.9), ('Kretmouth', 0.615, 0.860, 0.5), ('Frosthold', 0.370, 0.150, 0.45),
    ('Lastlight', 0.641, 0.418, 0.5), ('Rimegate', 0.370, 0.236, 0.25), ('The Coldhouse', 0.182, 0.566, 0.12)]

def grid(n):
    c = (np.arange(n, dtype=np.float32) + 0.5) / n
    return np.meshgrid(c, c)

def poly_inside(x, y, pts):
    ring = pts + [pts[0]]
    inside = np.zeros(x.shape, bool)
    for (ax, ay), (bx, by) in zip(ring[:-1], ring[1:]):
        inside ^= ((ay > y) != (by > y)) & (x < (bx - ax) * (y - ay) / (by - ay + 1e-12) + ax)
    return inside

def spine_axis(x, y):
    return 0.535 + 0.012 * np.sin(y * 13) + 0.03 * nz(y * 3, x * 0.3, 3, 9)

# ---------------------------------------------------------------- the land
def build(n):
    x, y = grid(n)
    km = 1000.0 / n
    # --- coastline of Ossland and the Drownlands' broken coast
    wx = x + 0.045 * nz(x * 2.5, y * 2.5, 5, 1)
    wy = y + 0.045 * nz(x * 2.5 + 7, y * 2.5, 5, 2)
    inside = poly_inside(wx, wy, OSSLAND)
    edge = ndimage.distance_transform_edt(inside) - ndimage.distance_transform_edt(~inside)
    landv = edge * km / 80.0
    landv = landv + 0.30 * nz(x * 6, y * 6, 6, 3) + 0.22 * nz(x * 14, y * 14, 5, 27) + 0.12 * nz(x * 34, y * 34, 3, 39) + 0.07 * nz(x * 75, y * 75, 3, 42)
    wD = sstep(0.30, 0.18, x) * band(y, 0.27, 0.70)
    chan = np.abs(fbm(x * 14, y * 14, 4, 4) * 2 - 1)
    landv = landv + wD * (0.35 * (fbm(x * 9, y * 9, 4, 28) - 0.45) - 0.5 * sstep(0.09, 0.0, chan))
    land = landv > 0
    din = ndimage.distance_transform_edt(land) * km        # km inland
    dout = ndimage.distance_transform_edt(~land) * km      # km out to sea

    # --- regions (soft masks with natural, wandering edges)
    rx = x + 0.035 * nz(x * 5, y * 5, 4, 43) + 0.012 * nz(x * 18, y * 18, 3, 44)
    ry = y + 0.035 * nz(x * 5 + 3, y * 5, 4, 45) + 0.012 * nz(x * 18 + 3, y * 18, 3, 46)
    dwall, _ = seg_dist(x, y, RIME_WALL)
    pale = np.clip(sstep(0.262, 0.215, ry) * sstep(0.08, 0.2, rx) * sstep(0.88, 0.80, rx), 0, 1)
    grey = band(ry, 0.262, 0.42, 0.035) * band(rx, 0.16, 0.49, 0.045)
    wB = sstep(0.71, 0.775, rx) * band(ry, 0.26, 0.64, 0.04)
    spx = spine_axis(x, y)
    dxs = np.abs(x - spx) / (0.042 * (0.7 + 0.6 * fbm(x * 4, y * 4, 3, 10)))
    taper = sstep(0.07, 0.17, y) * sstep(0.74, 0.62, y)
    ridge = np.exp(-dxs ** 2) * taper
    dv, along_v = seg_dist(x + 0.012 * (fbm(x * 20, y * 20, 3, 17) - 0.5), y + 0.008 * (fbm(x * 20 + 5, y * 20, 3, 40) - 0.5), VELL)

    # --- land heights, metres
    rise = 230 * (1 - np.exp(-din / 35)) + 170 * (1 - np.exp(-din / 140))
    roll = 140 * fbm(x * 11, y * 11, 5, 6) + 60 * ridged(x * 26, y * 26, 4, 7)
    E = rise + roll * sstep(0, 6, din)
    E += grey * (260 + 420 * ridged(x * 17, y * 17, 5, 12))                    # Greyroot's hills
    peaks = ridged(x * 11, y * 11, 6, 11); spurs = ridged(x * 26, y * 26, 5, 29)
    E += ridge * (700 + 3200 * peaks ** 1.5)                                    # the Spine
    E += np.exp(-(dxs / 2.3) ** 2) * taper * (250 + 900 * spurs ** 2)           # its foothills
    # the mountains' own ridges and valleys, a few km to a few dozen across, so the slopes are as steep as real ones
    mx = x + 0.012 * nz(x * 20, y * 20, 3, 33); my = y + 0.012 * nz(x * 20 + 5, y * 20, 3, 34)
    unit = lambda a: (a - a.mean()) / (a.std() + 1e-6)      # noise rescaled so its spread is exactly 1
    crags = unit(ridged(mx * 55, my * 55, 5, 35, gain=0.62))
    crags2 = unit(ridged(mx * 125, my * 125, 4, 36, gain=0.6))
    E += np.exp(-(dxs / 1.6) ** 2) * taper * (500 * crags + 210 * crags2)
    E += np.exp(-(dxs / 2.8) ** 2) * taper * 140 * crags2
    E += grey * 75 * unit(ridged(mx * 70, my * 70, 4, 37, gain=0.6))              # Greyroot's knolls
    E += 22 * unit(fbm(x * 95, y * 95, 3, 38)) * sstep(0, 6, din)                  # the lowlands' small swells
    plateau = 1150 + 260 * fbm(x * 9, y * 9, 4, 8) + 120 * ridged(x * 30, y * 30, 3, 13)
    plateau = plateau + 55 * unit(ridged(x * 85, y * 85, 4, 39, gain=0.6))
    E = E * (1 - pale) + np.maximum(E, plateau * sstep(0, 25, din) + 40) * pale  # the Pale plateau
    dw, _ = seg_dist(x, y, RIME_WALL)
    notch = 1 - 0.62 * np.exp(-((x - RIMEGATE[0]) / 0.010) ** 2)
    E += 1500 * np.exp(-(dw / 0.0075) ** 2) * (0.75 + 0.5 * ridged(x * 40, y * 40, 3, 14)) * notch * (1 - 0.6 * pale)
    mesa = fbm(x * 16, y * 16, 4, 14)
    canyon = sstep(0.05, 0.0, np.abs(nz(mx * 30, my * 30, 4, 41)))
    E = E * (1 - wB) + (380 + 90 * fbm(x * 8, y * 8, 3, 15) + 170 * sstep(0.56, 0.60, mesa) + 90 * sstep(0.55, 0.58, fbm(x * 45, y * 45, 3, 42)) - 160 * canyon) * wB * sstep(0, 20, din) + E * wB * 0.15
    E *= 1 - 0.55 * np.exp(-(dv / 0.035) ** 2) * (1 - ridge)                   # the Vell's broad valley
    cliffs = sstep(0.62, 0.72, fbm(x * 18, y * 18, 3, 19)) * (1 - wD) * (1 - grey)
    E += cliffs * 55 * sstep(0.0, 1.2, din)                                    # rocky stretches of coast
    wDs = sstep(0.32, 0.17, rx) * band(ry, 0.28, 0.69, 0.04)                          # the marsh, with a wandering edge
    E = E * (1 - sstep(0.25, 0.75, wDs)) + np.minimum(E, 2 + 5 * fbm(x * 30, y * 30, 3, 16)) * sstep(0.25, 0.75, wDs)

    # --- sea floor
    shelf = 25 + 45 * sstep(0.20, 0.12, x) + 25 * sstep(0.68, 0.78, y) * 0 + 30 * band(y, 0.40, 0.65) * sstep(0.25, 0.15, x)
    depth = -(12 + 140 * sstep(0, shelf, dout)) - 2300 * sstep(shelf, shelf + 70, dout) - 1500 * sstep(shelf + 70, shelf + 260, dout)
    depth += 120 * nz(x * 9, y * 9, 4, 20) * sstep(10, 60, dout)
    hollow = band(y, 0.74, 0.97, 0.03) * band(x, 0.28, 0.80, 0.05)          # the Hollow Sea is shallower
    depth = depth * (1 - 0.35 * hollow)
    q = ((x - GULLET[0]) / 0.075) ** 2 + ((y - GULLET[1]) / 0.022) ** 2
    depth -= 3200 * np.exp(-q) * sstep(3, 20, dout)                            # the Gullet

    h = np.where(land, E, depth).astype(np.float32)

    # --- the Ashward's volcanoes, rising straight from the sea floor. Each island is several vents along a
    #     crack in the sea floor: a young, steep main cone with fresh lava, and older, lower, worn-down vents.
    volc = np.full(x.shape, -1e4, np.float32); hard = np.ones(x.shape, np.float32)
    lava = np.zeros(x.shape, np.float32); volcanic = np.zeros(x.shape, np.float32); young = np.zeros(x.shape, np.float32)
    volcanoes = []
    D = 1700.0
    def cone_of(cx, cy, r, peak, p, warp, seed):
        ux = x + warp * r * nz(x * 40 + seed, y * 40, 3, 70 + seed % 9)
        uy = y + warp * r * nz(x * 40, y * 40 + seed, 3, 71 + seed % 9)
        ang = np.arctan2(uy - cy, ux - cx)
        rr = r * (1 + 0.16 * nz(np.cos(ang) * 1.4 + seed, np.sin(ang) * 1.4, 3, 50 + seed % 9))
        t_ = np.hypot(ux - cx, uy - cy) / rr
        T = 1.0 / (1.0 - (D / (peak + D)) ** (1.0 / p))
        hgt = np.where(t_ < T, (peak + D) * np.clip(1 - t_ / T, 0, 1) ** p - D, -1e4)
        # rain cuts gullies straight down the slopes, deepest halfway down, with sharp ridges between them
        ga = ang * (13 + seed % 7) + 2.4 * nz(ux * 28 + seed, uy * 28, 3, 90 + seed % 9)
        valley = 1 - sstep(0.0, 0.9, np.abs(np.sin(ga * 0.5)))
        band = sstep(0.05, 0.22, t_) * sstep(1.0, 0.5, t_)
        hgt = hgt - valley * band * 0.13 * (peak + D) * np.clip(1.15 - t_, 0, 1)
        return hgt, t_
    for k, (cx, cy, r, pk) in enumerate(ASHWARD):
        peak = 600 + pk * 4200
        g = np.random.default_rng(200 + k)
        axis = g.uniform(-0.6, 0.6)                        # the rift runs roughly east-west
        main, t = cone_of(cx, cy, r * 0.78, peak, 1.85, 0.10, k * 7)
        crater = sstep(0.085, 0.035, t)
        main = main - crater * (0.06 * peak) + 50 * np.exp(-((t - 0.085) / 0.022) ** 2)
        isl = main
        # older vents along the rift: lower, broader, more worn
        nv = 1 + int(pk * 5) if pk > 0.3 else 1
        for j in range(nv):
            side = 1 if j % 2 == 0 else -1
            off = g.uniform(0.45, 0.85) * r * side
            a = axis + g.uniform(-0.45, 0.45)
            vx, vy = cx + np.cos(a) * off, cy + np.sin(a) * off
            old, t2 = cone_of(vx, vy, r * g.uniform(0.40, 0.62), peak * g.uniform(0.28, 0.55), g.uniform(1.25, 1.55), 0.22, k * 7 + j + 1)
            isl = np.logaddexp(isl / 180.0, old / 180.0) * 180.0      # join them with smooth saddles
        # a ragged shore: bays and headlands where the sea has worked at the old flows
        shore = sstep(-900, 0, isl) * sstep(900, 0, isl)
        isl = isl + shore * (150 * nz(x * 90, y * 90, 4, 72 + k) + 80 * nz(x * 220, y * 220, 2, 73 + k))
        # young lava flows run down from the summit, some reaching the sea as new land
        if pk >= 0.38:
            for j in range(1 + (pk > 0.45) + (pk > 0.55)):
                a = (cx * 37 + cy * 11 + j * 2.1) % 6.283
                pts = [(cx, cy)]
                for s_ in range(1, 8):
                    a += 0.3 * np.sin(s_ * 1.9 + k + j)
                    pts.append((cx + np.cos(a) * r * s_ * 0.16, cy + np.sin(a) * r * s_ * 0.16))
                df, al = seg_dist(x, y, pts)
                wl = r * (0.014 + 0.035 * al)
                flow = np.exp(-(df / wl) ** 2) * (al < 0.98)
                isl = isl + 70 * flow * sstep(0.08, 0.25, t) + 160 * flow * sstep(0.7, 0.95, al) * (isl < 40)
                lava = np.maximum(lava, flow * np.clip(1 - al, 0, 1) ** 2.2 * (pk > 0.45))
        lava = np.maximum(lava, np.exp(-(t / 0.05) ** 2) * (pk >= 0.38))
        upd = isl > volc
        volc = np.where(upd, isl, volc)
        volcanic = np.maximum(volcanic, (isl > -600).astype(np.float32))
        young = np.maximum(young, sstep(1.0, 0.4, t))
        volcanoes.append([cx, cy, float(peak)])
    hard = np.where(volc > -600, 1.0 - 0.6 * young, hard)
    h = np.maximum(h, volc)

    # --- how easily each place erodes
    hard = hard * (1 - sstep(0.25, 0.75, wDs))          # marsh stays flat
    hard = hard * (1 - 0.45 * pale) * (1 - 0.25 * ridge)
    hard = np.where(h < -300, 0.3, hard)
    return x, y, h, hard, dict(young=young, landv=landv, land=land, din=din, dout=dout, pale=pale, grey=grey, wB=wB, wD=wDs, ridge=ridge,
                               dv=dv, along_v=along_v, mesa=mesa, lava=lava, volcanic=volcanic, volcanoes=volcanoes)

def erode(h, hard, n):
    exe = '/tmp/marrow_erode'
    src = os.path.join(ROOT, 'tools', 'erode.c')
    if not os.path.exists(exe) or os.path.getmtime(exe) < os.path.getmtime(src):
        subprocess.check_call(['gcc', '-O3', '-march=native', '-o', exe, src, '-lm'])
    u = (h / 1000.0).astype(np.float32)          # erosion works in kilometres; a cell is 1000/n km
    talus = np.tan(np.radians(32)) * 1000.0 / n / 1.0   # loose rock rests at about 32°: that much height (km) per cell
    u.tofile('/tmp/me_h.f32'); hard.astype(np.float32).tofile('/tmp/me_k.f32')
    subprocess.check_call([exe, '/tmp/me_h.f32', '/tmp/me_k.f32', str(n), str(DROPS), '1312', '/tmp/me_o.f32', '/tmp/me_f.f32', '%.4f' % talus])
    out = np.fromfile('/tmp/me_o.f32', np.float32).reshape(n, n) * 1000.0
    flow = np.fromfile('/tmp/me_f.f32', np.float32).reshape(n, n)
    return out, flow

def trace_rivers(h):
    exe = '/tmp/marrow_rivers'; src = os.path.join(ROOT, 'tools', 'rivers.c')
    if not os.path.exists(exe) or os.path.getmtime(exe) < os.path.getmtime(src):
        subprocess.check_call(['gcc', '-O3', '-march=native', '-o', exe, src, '-lm'])
    h.astype(np.float32).tofile('/tmp/mr_h.f32')
    subprocess.check_call([exe, '/tmp/mr_h.f32', str(h.shape[0]), '/tmp/mr_a.f32', '/tmp/mr_d.f32'])
    return np.fromfile('/tmp/mr_a.f32', np.float32).reshape(h.shape), np.fromfile('/tmp/mr_d.f32', np.float32).reshape(h.shape)

def f_sink(x, y):
    return sstep(SINK[2] * 1.05, SINK[2] * 0.85, np.hypot(x - SINK[0], y - SINK[1]))

def finish(x, y, h, m, flow):
    """Shapes that come after the rain: the Sink, the Scorch Line, the Hot Wells, rivers."""
    n = h.shape[0]; km = 1000.0 / n
    # the Sink: a stepped, collapsed basin with a raised rim, its walls cut into layered rock
    r = np.hypot(x - SINK[0], y - SINK[1]); R = SINK[2] * (1 + 0.10 * nz(x * 40, y * 40, 3, 13))
    t = np.clip((R - r) / (R * 0.55), 0, 1)
    steps = (np.floor(t * 6) + sstep(0.72, 1.0, t * 6 - np.floor(t * 6))) / 6
    rim = h + 70 * np.exp(-((r - R) / 0.006) ** 2)
    floor = 70 + 50 * fbm(x * 50, y * 50, 3, 22)            # dry: fog and Sunken Varrow lie at the bottom, not water
    h = np.where(r < R, rim + (floor - rim) * steps, rim)
    sink = sstep(R * 1.04, R * 0.9, r)
    # the Scorch Line: a straight black groove where Arc's light almost caught Luxna
    ds, _ = seg_dist(x, y, SCORCH)
    scorch = np.exp(-(ds / 0.0016) ** 2) * sstep(400, 900, h)
    h = h - 140 * scorch
    # the Hot Wells: a hot, steaming hollow
    rw = np.hypot(x - HOT_WELLS[0], y - HOT_WELLS[1])
    h = h - 90 * np.exp(-(rw / 0.012) ** 2)
    hot = np.exp(-(rw / 0.009) ** 2)
    # the Vell: a channel along its canon course, so the traced water follows it to Vellmouth
    vch = np.exp(-(m['dv'] / 0.0016) ** 2) * (h > 0)
    h = h - vch * np.clip(h, 0, 60) * 0.6 * (1 - m['along_v'] * 0.3)
    # the Drownlands stay at the water's edge
    h = np.where((m['wD'] > 0.5) & (h > 0), np.minimum(h, 6), h)
    # rivers: the Vell and the named streams, plus whatever the rain found
    # a few metres of natural unevenness so water meanders across flats instead of running in straight lines
    rough = 6 * nz(x * 120, y * 120, 4, 80) + 14 * nz(x * 35, y * 35, 4, 81) + 25 * nz(x * 9, y * 9, 3, 82)
    acc, filled = trace_rivers(h + np.where(h > 0, rough, 0))   # cells of land draining through each cell, and how deep pits were filled
    area = acc * (1000.0 / n) ** 2                         # km² of land upstream
    water = sstep(900, 2600, area) * (0.55 + 0.45 * sstep(2600, 20000, area)) * sstep(4.0, 1.5, filled)   # none across closed basins
    wv = (0.0007 + 0.0011 * m['along_v'])                 # the Vell widens toward the sea
    water = np.maximum(water, np.exp(-(m['dv'] / wv) ** 2))
    water = water * (h > 0) * (1 - f_sink(x, y)) * (1 - sstep(0.3, 0.7, m['wD']))
    water = np.maximum(water, np.exp(-(m['dv'] / (0.0007 + 0.0011 * m['along_v'])) ** 2) * (h > 0))
    h = np.where(water > 0.6, h - 6 * water, h)
    return h, dict(sink=sink, scorch=scorch, hot=hot, water=water, rw=rw)

def paint(x, y, h, m, f):
    """Masks for the shader: what covers the ground."""
    n = h.shape[0]; km = 1000.0 / n
    gy, gx = np.gradient(h, km * 1000)
    slope = np.degrees(np.arctan(np.hypot(gx, gy)))
    land = h > 0
    f1, f2 = fbm(x * 40, y * 40, 4, 60), fbm(x * 140, y * 140, 3, 61)
    clearing = sstep(0.30, 0.42, fbm(x * 22, y * 22, 4, 62))
    rock = np.clip(sstep(24, 36, slope) + sstep(2900, 3600, h) * 0.9 + f['sink'] * sstep(6, 14, slope) * 0.8, 0, 1)
    forest = np.zeros_like(h)
    forest += m['grey'] * (0.95 - 0.5 * (1 - clearing))                                    # Greyroot
    forest += m['ridge'] * band(h, 350, 1900, 150) * sstep(0.35, 0.55, f1) * 0.85            # pine on the Spine's slopes
    forest += sstep(0.62, 0.72, fbm(x * 18, y * 18, 4, 63)) * 0.55 * (1 - m['pale']) * (1 - m['wB'])  # woods anywhere
    forest = np.clip(forest, 0, 1) * (1 - rock) * (h < 2100) * (1 - m['volcanic'] * 0.85) * (1 - m['wD'] * 0.4)
    heart = band(x, 0.15, 0.53, 0.04) * band(y, 0.41, 0.73, 0.04) * (1 - m['grey'])
    east = band(x, 0.55, 0.80, 0.04) * band(y, 0.47, 0.70, 0.04) * (1 - m['wB'])
    farm = (heart * 0.9 + east * 0.45) * (h < 520) * sstep(9, 4, slope) * (1 - forest) * (1 - m['wD'])
    marsh = m['wD'] * land
    sand = sstep(10, 2, h) * sstep(7, 2, slope) * land * (m['din'] < 2.5) * (1 - m['wD']) * (1 - m['pale']) * (1 - m['volcanic'])
    # the Ashward feeds itself from its old, worn lower slopes: dry terraced fields between the black flows
    ash_farm = m['volcanic'] * land * (1 - m['young']) * sstep(650, 150, h) * sstep(11, 4, slope) * sstep(0.42, 0.58, fbm(x * 30, y * 30, 4, 66))
    farm = np.maximum(farm, ash_farm * 0.85)
    volcanic = m['volcanic'] * land * (1 - ash_farm * 0.85) + f['scorch']
    barrens = m['wB'] * land * (1 - f['sink'])
    tundra = m['pale'] * land
    ice = np.clip(m['pale'] * land * sstep(0.42, 0.62, fbm(x * 10, y * 10, 5, 64) + 0.25 * sstep(0.17, 0.08, y)), 0, 1)
    urban = np.zeros_like(h)
    for name, tx, ty, rkm in TOWNS:
        urban = np.maximum(urban, sstep(rkm * 1.25, rkm * 0.6, np.hypot(x - tx, y - ty) * 1000) * (0.75 + 0.25 * f2))
    glow = np.clip(m['lava'] + 0.5 * f['hot'], 0, 1)
    t1 = np.stack([forest, farm, rock, marsh], -1)
    t2 = np.stack([sand, volcanic, barrens, tundra], -1)
    t3 = np.stack([f['water'], glow, ice, urban], -1)
    return [np.clip(a, 0, 1) for a in (t1, t2, t3)]

def realms(x, y, h, m):
    """Who holds the ground, from each region's "Who controls it" in world/03:
    1 Varrow (the Heartlands) · 2 the Pale Holds · 3 the Deep Clans (the Spine) · 4 the Tide Courts (the Drownlands)
    5 the Ash Concord (the Ashward) · 6 the Sink, claimed by Varrow and the Deep Clans, held by no one
    7 Greyroot, claimed by Varrow but held by the Mycel · 0 the Warm Barrens, no one's · 255 sea"""
    land = h > 0
    r = np.ones(h.shape, np.uint8)
    spx = spine_axis(x, y)
    r[(x > spx) & (m['ridge'] < 0.3) & (y < 0.60) & ((x > 0.60) | (y < 0.45))] = 6   # the Crossroads sits on its edge
    r[m['grey'] > 0.5] = 7
    r[m['ridge'] > 0.3] = 3
    r[m['wB'] > 0.5] = 0
    r[m['wD'] > 0.5] = 4
    r[(x < 0.20) & (y > 0.27) & (y < 0.70)] = 4
    r[m['pale'] > 0.5] = 2
    r[(m['volcanic'] > 0.5) | (y > 0.78)] = 5
    r[~land] = 255
    return r

# ---------------------------------------------------------------- packing
# Raw bytes, not images: browsers may colour-correct or premultiply PNGs, which would bend the numbers.
# Each plane is predicted from its left, upper and upper-left neighbours (like PNG's filters), the leftovers
# are zlib-compressed, and the app undoes both with the browser's own DecompressionStream.
def predict(q, mod):
    q = q.astype(np.int64)
    p = np.zeros_like(q)
    p[1:, 1:] = q[1:, :-1] + q[:-1, 1:] - q[:-1, :-1]
    p[0, 1:] = q[0, :-1]; p[1:, 0] = q[:-1, 0]
    return (q - p) % mod

def blob(raw):
    return base64.b64encode(zlib.compress(raw, 9)).decode()

def pack_heights(h):
    q = np.clip(np.round((h + 6000.0) / 0.2), 0, 65535).astype(np.int64)   # 0.2 m steps from -6,000 m
    r = predict(q, 65536).astype('<u2')
    return blob(r.tobytes())

def pack_masks(ts):
    planes = [t[..., c] for t in ts for c in range(t.shape[-1])]
    return blob(b''.join(predict(to8(p), 256).astype(np.uint8).tobytes() for p in planes))

def shrink(a, k):
    if k == 1: return a
    s = a.shape
    return a.reshape(s[0] // k, k, s[1] // k, k, *s[2:]).mean(axis=(1, 3))

def to8(a): return (np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)

MASKS = ['forest', 'farm', 'rock', 'marsh', 'sand', 'volcanic', 'barrens', 'tundra', 'water', 'glow', 'ice', 'urban']

def pack_realm(r):
    return blob(predict(r, 256).astype(np.uint8).tobytes())

def river_lines(ts):
    """The Vell's real channel as a line, for the map to paint as water: walk its canon course and,
    at each step, move sideways onto the strongest water the rain carved nearby."""
    water = ts[2][..., 0]; n = water.shape[0]
    pts = []
    for (ax, ay), (bx, by) in zip(VELL[:-1], VELL[1:]):
        L = np.hypot(bx - ax, by - ay); nx, ny = -(by - ay) / L, (bx - ax) / L
        for k in range(int(L / 0.002)):
            t = k * 0.002 / L; px, py = ax + (bx - ax) * t, ay + (by - ay) * t
            offs = np.linspace(-0.009, 0.009, 37)
            vals = [water[min(n - 1, int((py + ny * o) * n)), min(n - 1, int((px + nx * o) * n))] for o in offs]
            o = offs[int(np.argmax(vals))] if max(vals) > 0.3 else 0.0
            pts.append([px + nx * o, py + ny * o])
    pts.append(list(VELL[-1]))
    a = np.array(pts)
    for _ in range(3): a[1:-1] = (a[:-2] + 2 * a[1:-1] + a[2:]) / 4
    return [['The Vell', [[round(float(x), 5), round(float(y), 5)] for x, y in a]]]

TILES, TB = 16, 2           # 16 x 16 tiles of the full heights, each with a 2-sample border shared with its neighbours

def write_tiles(h):
    """The full-resolution heights as tiles the map loads only where you look. All-sea tiles are left out:
    the sea floor needs no more detail than the HD file has."""
    d = os.path.join(OUT, 'tiles'); os.makedirs(d, exist_ok=True)
    for f in os.listdir(d): os.remove(os.path.join(d, f))
    n = h.shape[0]; ts = n // TILES; have = []
    pad = np.pad(h, TB, mode='edge')
    total = 0
    for j in range(TILES):
        for i in range(TILES):
            t = pad[j * ts: j * ts + ts + 2 * TB, i * ts: i * ts + ts + 2 * TB]
            if t.max() < -30: have.append('0'); continue
            have.append('1')
            body = 'MARROW_TILE(%d,%d,"%s");\n' % (i, j, pack_heights(t))
            open(os.path.join(d, 't_%d_%d.js' % (i, j)), 'w').write(body); total += len(body)
    print('tiles', have.count('1'), 'of', TILES * TILES, round(total / 1048576, 1), 'MB')
    return dict(tiles=TILES, tileN=ts, tileBorder=TB, tileHave=''.join(have))

def write_outputs(h, ts, meta, realm):
    os.makedirs(OUT, exist_ok=True)
    n = h.shape[0]
    meta = dict(meta, rivers=river_lines(ts), fullN=n, **write_tiles(h))
    rk = max(1, realm.shape[0] // 1024)
    base = dict(meta, v=2, masks=MASKS, n=512, heights=pack_heights(shrink(h, n // 512)),
                sn=512, splat=pack_masks([shrink(t, ts[0].shape[0] // 512) for t in ts]), rn=realm.shape[0] // rk, realm=pack_realm(realm[::rk, ::rk]))
    open(os.path.join(OUT, 'terrain.js'), 'w').write('window.MARROW_TERRAIN=' + json.dumps(base, separators=(',', ':')) + ';\n')
    hd = dict(v=2, n=2048, heights=pack_heights(shrink(h, n // 2048)), sn=1024, splat=pack_masks([shrink(t, ts[0].shape[0] // 1024) for t in ts]))
    open(os.path.join(OUT, 'terrain-hd.js'), 'w').write('window.MARROW_TERRAIN_HD=' + json.dumps(hd, separators=(',', ':')) + ';\n')
    for nm in ('terrain.js', 'terrain-hd.js'):
        print(nm, round(os.path.getsize(os.path.join(OUT, nm)) / 1024), 'KB')
    print('heights', round(float(h.min())), 'to', round(float(h.max())), 'm')

if __name__ == '__main__':
    if os.environ.get('PACK_ONLY'):   # re-pack the last build without eroding again
        h = np.load('/tmp/marrow_h.npy'); ts = [np.load(f'/tmp/marrow_t{k + 1}.npy') for k in range(3)]
        write_outputs(h, ts, json.load(open('/tmp/marrow_meta.json')), np.load('/tmp/marrow_realm.npy')); raise SystemExit
    import landscape as ls
    me = sys.modules[__name__]
    x, y, h0, hard, m = build(N_MACRO)
    print('built', N_MACRO, 'px; landscape evolution...', flush=True)
    hfs, area, heart, east = ls.evolve(me, x, y, h0, hard, m, log=lambda s: print(s, flush=True))
    hc = ls.compose(me, x, y, h0, hfs, area, heart, east, m)
    del hfs, area
    k = N // N_MACRO
    print('raising to', N, 'px...', flush=True)
    keep = {kk: v for kk, v in m.items() if not isinstance(v, np.ndarray)}
    m = {kk: (ls.upsample(v.astype(np.float32), k, 1) if isinstance(v, np.ndarray) and v.shape == h0.shape else v) for kk, v in m.items()}
    m['land'] = m['land'] > 0.5; m.update(keep)
    h0 = ls.upsample(hc, k); hard = ls.upsample(hard, k, 1)
    del x, y, hc
    x, y = grid(N)
    land = h0 > 0
    h0 = h0 + np.where(land, (5 * nz(x * 160, y * 160, 3, 83) + 2.5 * nz(x * 420, y * 420, 2, 84)) * (1 - sstep(0.3, 0.7, m['wD'])), 0)   # something for the rain to work on
    print('eroding with', DROPS, 'raindrops...', flush=True)
    h1, flow = erode(h0, hard, N)
    del h0, flow
    h, f = finish(x, y, h1, m, None)
    ts = paint(x, y, h, m, f)
    meta = dict(size_km=1000, volcanoes=m['volcanoes'], sink=list(SINK), gullet=list(GULLET), hotWells=list(HOT_WELLS),
                drownlands=[[0.14, 0.40], [0.12, 0.52], [0.18, 0.62]],
                seas=[['The Hollow Sea', 0.40, 0.76], ['The Western Deep', 0.05, 0.45], ['The Rimewater', 0.45, 0.035]],
                labels=[['The Rime Wall', 0.33, 0.238]], towns=[[nm, tx, ty, r] for nm, tx, ty, r in TOWNS],
                greyroot=[0.16, 0.255, 0.49, 0.42])
    np.save('/tmp/marrow_h.npy', h)
    for k, t in enumerate(ts): np.save(f'/tmp/marrow_t{k + 1}.npy', t)
    realm = realms(x, y, h, m)
    np.save('/tmp/marrow_realm.npy', realm)
    json.dump(meta, open('/tmp/marrow_meta.json', 'w'))
    write_outputs(h, ts, meta, realm)
