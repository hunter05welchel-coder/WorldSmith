"""Builds Marrow's 3D map terrain from the geography written in world/03.

Everything is laid out in map coordinates: x runs west (0) to east (1), y runs north (0) to south (1).
The same coordinates, times 100, are what the app stores in an entry's "Map pin" field.

Writes app/src/main/assets/map/terrain.js (heights, painted texture, glow map) and prints the
pin positions used for places. Run: python3 tools/make_terrain.py   (numpy + Pillow)
To change the land itself (a coastline, a mountain), change the layout below and run it again.
"""
import base64, io, json, os, sys
import numpy as np
from PIL import Image, ImageFilter

OUT = os.path.join(os.path.dirname(__file__), '..', 'app', 'src', 'main', 'assets', 'map', 'terrain.js')
TEX = int(os.environ.get('TEX', 2048))  # painted texture size
MESH = 321          # height samples per side for the 3D mesh (320 x 320 squares)
rng = np.random.default_rng(1312)

# ---------------------------------------------------------------- noise
LAT = 256
lattices = [rng.random((LAT, LAT)).astype(np.float32) for _ in range(16)]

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

def nz(x, y, oct=5, seed=0):
    """fbm stretched to roughly -1..1 (plain fbm mostly sits between 0.33 and 0.66)."""
    return np.clip((fbm(x, y, oct, seed) - 0.5) * 3.0, -1.2, 1.2)

def ridged(x, y, oct=5, seed=0):
    s, a, f, norm = 0, 1.0, 1.0, 0
    for o in range(oct):
        n = 1 - np.abs(vnoise(x * f + o * 5.7, y * f + o * 3.3, seed + o) * 2 - 1)
        s = s + a * n * n
        norm += a; a *= 0.5; f *= 2.1
    return s / norm

sstep = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
def band(v, a, b, soft=0.03): return sstep(a - soft, a + soft, v) * sstep(b + soft, b - soft, v)

def seg_dist(x, y, pts):
    d = np.full(x.shape, 9.0, np.float32); along = np.zeros(x.shape, np.float32); total = 0
    lens = [np.hypot(pts[i+1][0]-pts[i][0], pts[i+1][1]-pts[i][1]) for i in range(len(pts)-1)]
    L = sum(lens)
    for i in range(len(pts) - 1):
        (ax, ay), (bx, by) = pts[i], pts[i + 1]
        dx, dy = bx - ax, by - ay
        t = np.clip(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy), 0, 1)
        di = np.hypot(x - (ax + t * dx), y - (ay + t * dy))
        closer = di < d
        d = np.where(closer, di, d); along = np.where(closer, (total + t * lens[i]) / L, along)
        total += lens[i]
    return d, along

# ---------------------------------------------------------------- layout (matches world/03)
OSSLAND = [  # the coastline of Ossland, clockwise from the north-west; noise roughens it
    (0.17, 0.20), (0.22, 0.12), (0.30, 0.085), (0.36, 0.105), (0.40, 0.07), (0.47, 0.078), (0.52, 0.05),
    (0.58, 0.07), (0.64, 0.058), (0.70, 0.09), (0.76, 0.075), (0.80, 0.13), (0.775, 0.19), (0.84, 0.24),
    (0.885, 0.31), (0.87, 0.40), (0.895, 0.47), (0.86, 0.55), (0.875, 0.61), (0.82, 0.665), (0.75, 0.66),
    (0.70, 0.705), (0.63, 0.69), (0.585, 0.735), (0.53, 0.70), (0.47, 0.715), (0.42, 0.69), (0.36, 0.715),
    (0.30, 0.68), (0.25, 0.695), (0.21, 0.645), (0.19, 0.595), (0.165, 0.567), (0.18, 0.535), (0.15, 0.50),
    (0.13, 0.44), (0.15, 0.38), (0.125, 0.32), (0.16, 0.27)]

def poly_sd(x, y, pts):
    """Signed distance to a closed polygon: positive inside."""
    ring = pts + [pts[0]]
    d, _ = seg_dist(x, y, ring)
    inside = np.zeros(x.shape, bool)
    for (ax, ay), (bx, by) in zip(ring[:-1], ring[1:]):
        cond = ((ay > y) != (by > y)) & (x < (bx - ax) * (y - ay) / (by - ay + 1e-12) + ax)
        inside ^= cond
    return np.where(inside, d, -d)
ASHWARD = [  # volcanic islands: cx, cy, radius, peak height
    (0.36, 0.865, 0.030, 0.42), (0.44, 0.835, 0.026, 0.38), (0.515, 0.878, 0.048, 0.62),
    (0.60, 0.848, 0.032, 0.50), (0.675, 0.886, 0.028, 0.40), (0.745, 0.852, 0.022, 0.32),
    (0.47, 0.926, 0.018, 0.25), (0.57, 0.922, 0.016, 0.22)]
SINK = (0.665, 0.445, 0.034)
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
SCORCH = [(0.43, 0.205), (0.655, 0.31)]
RIME_WALL = [(0.20, 0.248), (0.33, 0.241), (0.47, 0.250)]
SEAMS = [
    [(0.20, 0.30), (0.42, 0.38), (0.665, 0.445), (0.77, 0.42), (0.88, 0.37)],
    [(0.55, 0.12), (0.62, 0.30), (0.665, 0.445), (0.70, 0.60), (0.64, 0.70)],
    [(0.77, 0.20), (0.77, 0.42), (0.80, 0.62)],
    [(0.30, 0.62), (0.50, 0.50), (0.665, 0.445)],
    [(0.58, 0.40), (0.77, 0.42), (0.86, 0.50)],
    [(0.40, 0.16), (0.46, 0.30), (0.52, 0.42)],
]

def terrain(x, y):
    """Height (sea level 0, highest peaks about 1) and the masks used for painting."""
    wx = x + 0.045 * nz(x * 2.5, y * 2.5, 5, 1)
    wy = y + 0.045 * nz(x * 2.5 + 7, y * 2.5, 5, 2)
    land = poly_sd(wx, wy, OSSLAND) / 0.08
    land = land + 0.30 * nz(x * 6, y * 6, 6, 3) + 0.22 * nz(x * 14, y * 14, 5, 27) + 0.12 * nz(x * 34, y * 34, 3, 39)
    wD = sstep(0.30, 0.18, x) * band(y, 0.27, 0.70)                     # the Drownlands' broken coast
    chan = np.abs(fbm(x * 14, y * 14, 4, 4) * 2 - 1)                    # winding tidal channels
    land = land + wD * (0.35 * (fbm(x * 9, y * 9, 4, 28) - 0.45) - 0.5 * sstep(0.09, 0.0, chan))
    isl = np.full(x.shape, -1.0, np.float32)
    for cx, cy, r, pk in ASHWARD:
        rr_ = r * (1 + 0.45 * (fbm(x * 14 + cx * 9, y * 14, 4, 5) - 0.5))
        isl = np.maximum(isl, 1 - np.hypot(x - cx, y - cy) / rr_)
    landv = np.maximum(land, isl)

    # ---- sea floor
    h = np.where(landv < 0, -0.03 - 0.35 * sstep(0, 0.5, -landv), 0).astype(np.float32)
    q = ((x - GULLET[0]) / 0.075) ** 2 + ((y - GULLET[1]) / 0.022) ** 2
    h = h - 0.6 * np.exp(-q) * (landv < 0)

    # ---- land
    base = 0.025 + 0.08 * fbm(x * 5, y * 5, 5, 6) + 0.05 * ridged(x * 13, y * 13, 5, 7)
    hl = base * sstep(0, 0.12, landv)
    hl = hl + 0.10 * sstep(0.30, 0.15, y) * (0.6 + 0.4 * fbm(x * 8, y * 8, 4, 8))     # the Pale plateau
    spx = 0.535 + 0.012 * np.sin(y * 13) + 0.03 * nz(y * 3, x * 0.3, 3, 9)
    dxs = np.abs(x - spx) / (0.042 * (0.7 + 0.6 * fbm(x * 4, y * 4, 3, 10)))
    taper = sstep(0.07, 0.17, y) * sstep(0.73, 0.62, y)
    ridge = np.exp(-dxs ** 2) * taper
    peaks = ridged(x * 11, y * 11, 6, 11)
    spurs = ridged(x * 26, y * 26, 5, 29)
    hl = hl + ridge * (0.12 + 0.88 * peaks ** 1.6) * 1.0 + np.exp(-(dxs / 2.4) ** 2) * taper * (0.05 + 0.12 * spurs ** 2)
    hl = hl + 0.05 * band(y, 0.24, 0.40) * band(x, 0.18, 0.48) * ridged(x * 18, y * 18, 4, 12)  # Greyroot hills
    hl = hl + 0.035 * ridged(x * 30, y * 30, 4, 32) * (landv > 0.05)                                # small hills everywhere
    dw, _ = seg_dist(x, y, RIME_WALL)
    hl = hl + 0.018 * np.exp(-(dw / 0.0022) ** 2)
    ds, _ = seg_dist(x, y, SCORCH)
    scorch = np.exp(-(ds / 0.004) ** 2) * sstep(0.08, 0.2, hl)
    hl = hl - 0.07 * scorch
    # the Sink: a stepped, collapsed basin with a raised rim
    r = np.hypot(x - SINK[0], y - SINK[1]); R = SINK[2] * (1 + 0.12 * (fbm(x * 40, y * 40, 3, 13) - 0.5))
    t = np.clip((R - r) / (R * 0.5), 0, 1)
    steps = (np.floor(t * 6) + sstep(0.7, 1.0, t * 6 - np.floor(t * 6))) / 6
    rimh = hl + 0.03
    hl = np.where(r < R, rimh + (0.012 - rimh) * steps, hl) + 0.035 * np.exp(-((r - R) / 0.008) ** 2)
    sinkm = sstep(R * 1.05, R * 0.9, r)
    # the Warm Barrens: mesas and cracked ground
    wB = sstep(0.715, 0.77, x) * band(y, 0.26, 0.64) * (landv > 0)
    mesa = fbm(x * 16, y * 16, 4, 14)
    crack = np.abs(fbm(x * 60, y * 60, 3, 15) * 2 - 1)
    hl = hl + wB * (0.02 + 0.05 * sstep(0.56, 0.6, mesa)) - wB * 0.012 * (crack < 0.06)
    rw = np.hypot(x - HOT_WELLS[0], y - HOT_WELLS[1])
    hl = hl - 0.03 * np.exp(-(rw / 0.018) ** 2)
    # the Drownlands: marsh almost at sea level, with channels
    marsh = 0.008 + 0.012 * fbm(x * 30, y * 30, 3, 16)
    hl = hl * (1 - wD) + np.minimum(hl, marsh) * wD
    # the Vell
    dv, along = seg_dist(x + 0.012 * (fbm(x * 20, y * 20, 3, 17) - 0.5), y + 0.008 * (fbm(x * 20 + 5, y * 20, 3, 40) - 0.5), VELL)
    wv = 0.0022 + 0.004 * along
    hl = hl - 0.03 * np.exp(-(dv / 0.035) ** 2) * (hl > 0.03)
    riv = np.exp(-(dv / wv) ** 2)
    hl = hl * (1 - riv) + (-0.008) * riv
    for st in STREAMS:
        dst, al = seg_dist(x + 0.01 * (fbm(x * 25, y * 25, 3, 34) - 0.5), y + 0.007 * (fbm(x * 25 + 2, y * 25, 3, 41) - 0.5), st)
        w_ = 0.0012 + 0.0022 * al
        hl = hl - 0.015 * np.exp(-(dst / 0.02) ** 2) * (hl > 0.04)
        rs = np.exp(-(dst / w_) ** 2)
        hl = hl * (1 - rs) + (-0.006) * rs
        riv = np.maximum(riv, rs)
    # the Ashward volcanoes rise straight from the sea: no flat shelf around them
    hl = np.where(y > 0.775, hl * 0.2, hl)
    lava = np.zeros(x.shape, np.float32)
    for cx, cy, rr, pk in ASHWARD:
        d = np.hypot(x - cx, y - cy)
        ang_ = np.arctan2(y - cy, x - cx)
        gully = 1 - 0.18 * np.abs(np.sin(ang_ * 9 + 4 * fbm(x * 40, y * 40, 2, 33)))
        cone = pk * np.clip(1 - d / (rr * 1.35), 0, 1) ** 1.5 * gully
        crater = d < rr * 0.16
        cone = np.where(crater, cone - pk * 0.22 * (1 - d / (rr * 0.16)), cone)
        hl = np.maximum(hl, cone + 0.01 * (isl > 0))
        lava = np.maximum(lava, np.exp(-(d / (rr * 0.12)) ** 2) * (pk > 0.3))
        # a lava flow down one side
        ang = (cx * 37 + cy * 11) % 6.28
        fx, fy = cx + np.cos(ang) * rr * 0.6, cy + np.sin(ang) * rr * 0.6
        df, _ = seg_dist(x, y, [(cx, cy), (fx, fy)])
        lava = np.maximum(lava, np.exp(-(df / 0.0018) ** 2) * (pk > 0.45) * 0.8)
    hl = hl + 0.008 * (fbm(x * 45, y * 45, 3, 18) - 0.5) * (landv > 0)
    h = np.where(landv > 0, np.maximum(hl, 0.0006), h)
    h = np.where((landv > 0) & (riv > 0.55) & (hl < 0.2), -0.006, h)       # rivers run below sea level so the water shows
    return h, dict(landv=landv, wD=wD, wB=wB, ridge=ridge, scorch=scorch, sink=sinkm, dv=dv, wv=wv, lava=lava,
                   crack=crack, mesa=mesa, rw=rw, isl=isl)

# ---------------------------------------------------------------- build
def grid(n):
    c = (np.arange(n, dtype=np.float32) + 0.5) / n
    return np.meshgrid(c, c)

def blur(a, r):
    """Soft blur (three box passes each way)."""
    for axis in (0, 1):
        for _ in range(3):
            p = np.pad(a, [(r + 1, r)] if False else [((r + 1, r) if ax == axis else (0, 0)) for ax in range(2)], mode='edge')
            c = np.cumsum(p, axis=axis, dtype=np.float64)
            a = ((np.take(c, range(2 * r + 1, c.shape[axis]), axis=axis) - np.take(c, range(0, c.shape[axis] - 2 * r - 1), axis=axis)) / (2 * r + 1)).astype(np.float32)
    return a

def paint(h, m, x, y):
    n = h.shape[0]
    def col(hexs): return np.array([int(hexs[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
    def mix(a, b, t): return a * (1 - t[..., None]) + b * t[..., None]
    land = (h >= 0) & (m['landv'] > -0.02)
    f1, f2, f3 = fbm(x * 30, y * 30, 4, 20), fbm(x * 110, y * 110, 3, 21), fbm(x * 7, y * 7, 4, 22)
    canopy = sstep(0.42, 0.62, fbm(x * 170, y * 170, 3, 24))
    grey = band(y, 0.235, 0.42, 0.03) * band(x, 0.15, 0.50, 0.05)
    woods = np.clip(grey * 0.95 + sstep(0.6, 0.7, f3) * 0.55, 0, 1) * (1 - m['wD'] * 0.7)
    # lowlands
    img = mix(col('#707a4f'), col('#857f55'), sstep(0.4, 0.7, f3))
    img = mix(img, col('#5d6a43'), sstep(0.5, 0.75, f1) * 0.6)
    farm = band(x, 0.17, 0.50, 0.05) * band(y, 0.43, 0.70, 0.05) * (1 - woods)
    cx_ = x * 260 + 6 * (fbm(x * 9, y * 9, 3, 35) - 0.5); cy_ = y * 260 + 6 * (fbm(x * 9 + 4, y * 9, 3, 36) - 0.5)
    cell = vnoise(np.floor(cx_), np.floor(cy_), 23)
    fc = np.where(cell[..., None] < 0.3, col('#8f8a56'), np.where(cell[..., None] < 0.65, col('#6f7c48'), col('#a19463')))
    edge = np.maximum(np.abs(cx_ - np.round(cx_)), np.abs(cy_ - np.round(cy_))) < 0.06      # hedgerows
    fc = np.where(edge[..., None], col('#4d5634'), fc)
    img = mix(img, fc, farm * 0.42)
    # woods: clumped canopy, darker in Greyroot, with pale birch flecks
    wc = mix(col('#3f4b33'), col('#263021'), canopy)
    img = mix(img, wc, woods * (0.55 + 0.45 * canopy))
    img = mix(img, col('#a3a593'), grey * canopy * sstep(0.86, 0.93, fbm(x * 500, y * 500, 1, 25)) * 0.7)
    # the Drownlands: marsh, reeds and mud
    marsh = mix(mix(col('#5d6a4f'), col('#7a7255'), sstep(0.35, 0.65, f1)), col('#8a8268'), sstep(0.01, 0.0, h) * 0.6)
    img = mix(img, marsh, m['wD'] * 0.92)
    # mountains
    gy, gx = np.gradient(h, 1.0 / n)
    slope = np.hypot(gx, gy)
    strata = np.sin(h * 140 + 8 * f1) * 0.5 + 0.5
    rockc = mix(mix(col('#8b857b'), col('#6e675e'), strata), col('#4e4842'), sstep(3.0, 9.0, slope))
    rock = np.clip(sstep(0.10, 0.28, h) + m['ridge'] * sstep(0.06, 0.12, h), 0, 1) * (1 - sstep(0.0, 0.3, -m['landv']))
    img = mix(img, rockc, rock)
    snowline = 0.52 + 0.08 * (f3 - 0.5) - 0.16 * sstep(0.30, 0.12, y)
    snow = sstep(snowline, snowline + 0.07, h) * (1 - 0.75 * sstep(5.0, 12.0, slope))
    img = mix(img, mix(col('#f1f3f4'), col('#c9d1d8'), sstep(0.4, 0.7, f2)), snow)
    # the Pale: tundra, snowfields, an icy coast
    pale = sstep(0.28, 0.17, y) * (m['landv'] > 0)
    tund = mix(col('#9ea294'), col('#b9b8a6'), sstep(0.4, 0.7, f1))
    snowp = sstep(0.05, 0.5, nz(x * 12, y * 12, 5, 26) + 0.45 * sstep(0.16, 0.06, y) + 1.0 * sstep(0.16, 0.26, h) - 0.05)
    img = mix(img, mix(tund, col('#e9eef0'), snowp), pale)
    img = mix(img, col('#dfe8ec'), pale * sstep(0.03, 0.0, h) * 0.8)
    dw, _ = seg_dist(x, y, RIME_WALL)
    img = mix(img, col('#5e5a54'), np.exp(-(dw / 0.0013) ** 2) * 0.95)
    # the Sink
    bands = np.sin(h * 700 + 3 * f1) * 0.5 + 0.5
    sinkc = mix(mix(col('#8c7d66'), col('#62584d'), bands), col('#34322e'), sstep(0.03, 0.013, h))
    img = mix(img, sinkc, m['sink'])
    # the Warm Barrens
    barc = mix(col('#b08b58'), col('#94653b'), sstep(0.38, 0.62, f1))
    barc = mix(barc, col('#c9b086'), sstep(0.56, 0.6, m['mesa']) * 0.55)
    barc = mix(barc, col('#5a4330'), (m['crack'] < 0.05) * 0.45)
    img = mix(img, barc, m['wB'])
    img = mix(img, col('#d8cea0'), np.exp(-(m['rw'] / 0.012) ** 2) * 0.9)
    # the Ashward
    ash = (m['isl'] > -0.1) & (y > 0.78)
    ashc = mix(mix(col('#2a2827'), col('#3d3530'), sstep(0.4, 0.6, f1)), col('#6a6560'), sstep(0.15, 0.45, h))
    img = mix(img, ashc, ash * 0.97)
    # the Scorch Line
    img = mix(img, col('#0f0f10'), np.clip(m['scorch'] * 1.4, 0, 1))
    # coasts and sea floor
    beach = sstep(0.008, 0.0, h) * (h >= 0) * (1 - m['wD']) * (1 - ash) * (1 - pale)
    img = mix(img, col('#ada284'), beach * 0.75)
    img = np.where((h < 0)[..., None], mix(col('#6c6853'), col('#283035'), sstep(0, 0.15, -h)), img)
    # painterly grain
    img = img * (0.93 + 0.14 * f2[..., None]) * (0.97 + 0.06 * fbm(x * 600, y * 600, 1, 37)[..., None])
    # relief shading from detailed heights (light from the north-west) and soft hollows
    hs = h + 0.004 * fbm(x * 140, y * 140, 3, 38) * land + 0.0025 * canopy * woods
    gy, gx = np.gradient(hs * 0.06, 1.0 / n)
    nx, ny, nzz = -gx, -gy, np.ones_like(gx)
    L = np.array([-0.55, -0.6, 0.58]); L = L / np.linalg.norm(L)
    nl = np.sqrt(nx * nx + ny * ny + nzz * nzz)
    lam = (nx * L[0] + ny * L[1] + nzz * L[2]) / nl
    shade = np.clip(0.30 + 1.05 * lam, 0.35, 1.25)
    hollow = np.clip((hs - blur(hs, max(2, n // 200))) * 18, -0.22, 0.22)
    img = img * (shade + hollow)[..., None]
    img = np.where((h < 0)[..., None], img * 0.9 + 0.1 * col('#283035'), img)
    return np.clip(img, 0, 1)

def glowmap(m, x, y):
    n = x.shape[0]
    g = np.zeros((n, n, 3), np.float32)
    g[..., 0] = np.clip(m['lava'], 0, 1)
    g[..., 0] = np.maximum(g[..., 0], 0.55 * np.exp(-(m['rw'] / 0.007) ** 2))            # the Hot Wells
    seam = np.zeros(x.shape, np.float32)
    for pts in SEAMS:
        wob = [(px + 0.0, py) for px, py in pts]
        d, _ = seg_dist(x + 0.006 * (fbm(x * 18, y * 18, 2, 30) - 0.5), y + 0.006 * (fbm(x * 18 + 3, y * 18, 2, 31) - 0.5), wob)
        seam = np.maximum(seam, 0.9 * np.exp(-(d / 0.0009) ** 2) + 0.18 * np.exp(-(d / 0.004) ** 2))
    for cx, cy in [(SINK[0], SINK[1]), (0.77, 0.42)]:
        seam = np.maximum(seam, 0.55 * np.exp(-(np.hypot(x - cx, y - cy) / 0.009) ** 2))
    g[..., 1] = np.clip(seam, 0, 1)
    g[..., 2] = np.clip(m['scorch'] * 1.2, 0, 1)
    return g

def b64(data): return base64.b64encode(data).decode()

if __name__ == '__main__':
    x, y = grid(TEX)
    h, m = terrain(x, y)
    img = paint(h, m, x, y)
    Image.fromarray((img * 255).astype(np.uint8)).save('/tmp/marrow_tex.png')
    jb = io.BytesIO(); Image.fromarray((img * 255).astype(np.uint8)).save(jb, 'JPEG', quality=84, optimize=True)
    xg, yg = grid(1024)
    hg, mg = terrain(xg, yg)
    gl = glowmap(mg, xg, yg)
    gb = io.BytesIO(); Image.fromarray((gl * 255).astype(np.uint8)).save(gb, 'PNG', optimize=True)
    # mesh heights: sample on the vertex grid (edges included)
    c = np.linspace(0, 1, MESH, dtype=np.float32)
    xm, ym = np.meshgrid(c, c)
    hm, _ = terrain(xm, ym)
    lo, hi = float(hm.min()), float(hm.max())
    q = np.round((hm - lo) / (hi - lo) * 65535).astype('<u2')
    data = dict(n=MESH, lo=lo, hi=hi, heights=b64(q.tobytes()),
                texture='data:image/jpeg;base64,' + b64(jb.getvalue()), glow='data:image/png;base64,' + b64(gb.getvalue()),
                volcanoes=[[cx, cy, pk] for cx, cy, r, pk in ASHWARD if pk >= 0.38], sink=list(SINK), gullet=list(GULLET),
                hotWells=list(HOT_WELLS), drownlands=[[0.14, 0.40], [0.12, 0.52], [0.18, 0.62]],
                seas=[['The Hollow Sea', 0.40, 0.76], ['The Western Deep', 0.05, 0.45], ['The Rimewater', 0.45, 0.035]],
                labels=[['The Rime Wall', 0.33, 0.238]])
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    open(OUT, 'w').write('window.MARROW_TERRAIN=' + json.dumps(data, separators=(',', ':')) + ';\n')
    Image.fromarray((gl * 255).astype(np.uint8)).save('/tmp/marrow_glow.png')
    np.save('/tmp/marrow_h.npy', h)
    print('terrain.js', round(os.path.getsize(OUT) / 1024), 'KB; heights', round(lo, 3), 'to', round(hi, 3))
