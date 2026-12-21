"""Builds the whole of Marrow for the globe: where the continents, oceans, ice caps, mountain belts, deserts, forests
and volcanic chains lie, from a fixed seed so it is the same every time.

The known lands (Ossland, the Ashward, the Drownlands) sit at about 40 N, longitude 0, in open sea; Reach keeps
every sea round them stretched (canon, 02 > The Size of Marrow), so no other land is put near them. The placed
leviathans swim in open water, so the seas round their ranges stay open. About three tenths of the surface is land.

Climate follows real physics on a world this size: Marrow is eleven times Earth's width and turns in 26 hours, so its
winds break into about nine belts in each hemisphere instead of Earth's three, and from the equator to the poles the
land passes through a rain belt and a dry belt about every ten degrees. Inland, thousands of kilometres from any
sea, it dries out; it cools toward the poles and with height.

Writes:
  tools/world-layout.json             continents, oceans and features with their places (for the canon)
  app/src/main/assets/map/world.js    the globe's pictures (colour, and height + kind of ground), as data URLs
  /tmp/world_*.png                    previews

Usage: python3 tools/make_world.py [width]
"""
import json, math, os, sys, base64
import numpy as np
import cv2

W = int(sys.argv[1]) if len(sys.argv) > 1 else 4096
H = W // 2
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R_KM = 69911.0
rng = np.random.default_rng(1312)

# ------------------------------------------------------------------ the grid: every pixel's direction on the sphere
lat = (0.5 - (np.arange(H) + 0.5) / H) * math.pi          # +90 at the top
lon = ((np.arange(W) + 0.5) / W - 0.5) * 2 * math.pi       # 0 at the middle (the known lands' meridian)
LON, LAT = np.meshgrid(lon, lat)
X = np.cos(LAT) * np.sin(LON); Y = np.sin(LAT); Z = np.cos(LAT) * np.cos(LON)   # same frame as globe.js dirOf

def dir_of(la, lo):
    la, lo = math.radians(la), math.radians(lo)
    return math.cos(la) * math.sin(lo), math.sin(la), math.cos(la) * math.cos(lo)

def ang_to(la, lo):   # angle (radians) from every pixel to a point
    x, y, z = dir_of(la, lo)
    return np.arccos(np.clip(X * x + Y * y + Z * z, -1, 1))

# ------------------------------------------------------------------ 3D value noise on the sphere
PERM = rng.permutation(4096).astype(np.int64)
def hash3(ix, iy, iz):
    h = PERM[(ix & 4095)]; h = PERM[(h + iy) & 4095]; h = PERM[(h + iz) & 4095]
    return h.astype(np.float32) / 4095.0
def vnoise(x, y, z):
    xi, yi, zi = np.floor(x).astype(np.int64), np.floor(y).astype(np.int64), np.floor(z).astype(np.int64)
    xf, yf, zf = (x - xi).astype(np.float32), (y - yi).astype(np.float32), (z - zi).astype(np.float32)
    u, v, w = xf * xf * (3 - 2 * xf), yf * yf * (3 - 2 * yf), zf * zf * (3 - 2 * zf)
    c = lambda a, b, d: hash3(xi + a, yi + b, zi + d)
    x00 = c(0, 0, 0) + (c(1, 0, 0) - c(0, 0, 0)) * u; x10 = c(0, 1, 0) + (c(1, 1, 0) - c(0, 1, 0)) * u
    x01 = c(0, 0, 1) + (c(1, 0, 1) - c(0, 0, 1)) * u; x11 = c(0, 1, 1) + (c(1, 1, 1) - c(0, 1, 1)) * u
    return (x00 + (x10 - x00) * v) + ((x01 + (x11 - x01) * v) - (x00 + (x10 - x00) * v)) * w
def fbm(f, octaves=6, off=0.0, px=X, py=Y, pz=Z):
    s = np.zeros(px.shape, np.float32); a = 0.5; norm = 0
    for o in range(octaves):
        s += a * vnoise(px * f + off + o * 17.1, py * f + off * 1.3 + o * 7.7, pz * f + off * 0.7 + o * 3.3); norm += a
        f *= 2.03; a *= 0.5
    return s / norm
def ridged(f, octaves=6, off=0.0, px=X, py=Y, pz=Z):
    s = np.zeros(px.shape, np.float32); a = 0.5; norm = 0; prev = np.ones(px.shape, np.float32)
    for o in range(octaves):
        n = 1 - np.abs(2 * vnoise(px * f + off + o * 11.3, py * f + off + o * 5.1, pz * f + off + o * 2.9) - 1)
        n = n * n * prev; prev = np.clip(n * 1.6, 0, 1)
        s += a * n; norm += a; f *= 2.1; a *= 0.5
    return s / norm

print('noise…', flush=True)
# domain warp so coasts and belts wander naturally
wx = fbm(1.4, 5, 3.0) - 0.5; wy = fbm(1.4, 5, 9.0) - 0.5; wz = fbm(1.4, 5, 21.0) - 0.5
vx = fbm(4.5, 4, 33.0) - 0.5; vy = fbm(4.5, 4, 39.0) - 0.5; vz = fbm(4.5, 4, 45.0) - 0.5
PX, PY, PZ = X + 0.55 * wx + 0.16 * vx, Y + 0.55 * wy + 0.16 * vy, Z + 0.55 * wz + 0.16 * vz

# ------------------------------------------------------------------ the continents (each a cluster of rounded masses)
CONTINENTS = {
    'north':      [(60, -40, 15), (65, 0, 13), (62, 40, 15), (70, 78, 13), (72, -82, 11), (57, 22, 8), (75, 30, 12)],
    'west':       [(36, -95, 13), (20, -100, 12), (5, -93, 10), (46, -112, 10), (-6, -86, 7), (28, -84, 7)],
    'east':       [(36, 56, 14), (21, 62, 12), (46, 82, 12), (29, 92, 10), (12, 47, 8), (50, 58, 9)],
    'south':      [(-30, -10, 12), (-41, 10, 10), (-24, -31, 9), (-46, -25, 9), (-33, 22, 7)],
    'farsouth':   [(-25, -150, 11), (-38, -140, 9), (-14, -161, 7), (-30, -128, 6)],
    'fareast':    [(55, 170, 13), (49, -160, 10), (63, -148, 10), (46, 156, 8), (67, 140, 9)],
    'farwest':    [(10, -135, 12), (23, -124, 9), (0, -146, 8), (-3, -126, 6)],
}
POLAR_S = -68.0
ISLAND_ARCS = [   # volcanic chains: (start lat, lon) -> (end lat, lon), how many islands, size (deg)
    ('brand', (-24, 54), (-42, 92), 26, 1.6),
    ('thousand', (-12, 118), (12, 132), 34, 1.3),
    ('northarc', (40, 116), (50, 142), 22, 1.4),
    ('westarc', (2, -70), (-18, -60), 14, 1.2),
    ('farsoutharc', (-48, -168), (-56, -120), 16, 1.3),
    ('eastarc', (-2, 70), (-8, 100), 14, 1.1),
]

def cap(la, lo, r):
    a = ang_to_p(la, lo)
    return np.exp(-(a / math.radians(r)) ** 2)
def ang_to_p(la, lo):   # angle from the warped positions (so the masses' edges wander)
    x, y, z = dir_of(la, lo); n = np.sqrt(PX * PX + PY * PY + PZ * PZ)
    return np.arccos(np.clip((PX * x + PY * y + PZ * z) / n, -1, 1))

print('continents…', flush=True)
shape = np.zeros((H, W), np.float32); which = np.full((H, W), -1, np.int16)
best = np.zeros((H, W), np.float32)
names = list(CONTINENTS.keys())
for ci, (name, bumps) in enumerate(CONTINENTS.items()):
    m = np.zeros((H, W), np.float32)
    for (la, lo, r) in bumps:
        m = np.maximum(m, cap(la, lo, r))
        for k in range(5):   # smaller lobes round each mass: peninsulas, bays, capes
            b = rng.uniform(0, 2 * math.pi); dd = r * rng.uniform(0.6, 1.1)
            m = np.maximum(m, 0.92 * cap(la + dd * math.sin(b), lo + dd * math.cos(b) / max(0.2, math.cos(math.radians(la))), r * rng.uniform(0.25, 0.5)))
    shape = np.maximum(shape, m); upd = m > best; which[upd] = ci; best = np.maximum(best, m)
pol = np.clip((math.radians(POLAR_S) - np.arcsin(np.clip(PY / np.sqrt(PX * PX + PY * PY + PZ * PZ), -1, 1))) / math.radians(6) + 0.5, 0, 1)
pol = pol * pol * (3 - 2 * pol)
upd = pol > best; which[upd] = len(names); best = np.maximum(best, pol); shape = np.maximum(shape, pol)
names.append('polar')
# islands along the arcs
arcs = np.zeros((H, W), np.float32); arc_id = np.full((H, W), -1, np.int16)
for ai, (nm, a0, a1, n, size) in enumerate(ISLAND_ARCS):
    for k in range(n):
        t = k / max(1, n - 1)
        la = a0[0] + (a1[0] - a0[0]) * t + rng.normal(0, 0.8); lo = a0[1] + (a1[1] - a0[1]) * t + rng.normal(0, 1.2)
        s = size * (0.5 + rng.random())
        a = ang_to(la, lo); m = np.exp(-(a / math.radians(s)) ** 2)
        upd = (m > arcs) & (m > 0.25); arc_id[upd] = ai; arcs = np.maximum(arcs, m)
# scattered islands in the open oceans
for k in range(140):
    la = math.degrees(math.asin(rng.uniform(-0.95, 0.95))); lo = rng.uniform(-180, 180); s = rng.uniform(0.3, 1.4)
    a = ang_to(la, lo); m = np.exp(-(a / math.radians(s)) ** 2) * 0.9
    arcs = np.maximum(arcs, m)

coast = (fbm(2.6, 6, 41.0) - 0.5) * 1.6 + (fbm(7.5, 5, 61.0) - 0.5) * 1.1 + (fbm(19.0, 4, 63.0) - 0.5) * 0.45
detail = fbm(11.0, 5, 77.0) - 0.5
# inland seas and great gulfs break the masses up, so no interior lies impossibly far from the sea
inland = np.clip((fbm(5.5, 5, 67.0) - 0.56) / 0.06, 0, 1) * np.clip((shape - 0.55) / 0.3, 0, 1)
inland2 = np.clip((fbm(10.5, 5, 69.0) - 0.6) / 0.05, 0, 1) * np.clip((shape - 0.5) / 0.25, 0, 1)
lakes = np.clip((fbm(23.0, 4, 71.0) - 0.66) / 0.04, 0, 1) * np.clip((shape - 0.55) / 0.25, 0, 1)
f_cont = shape + 0.42 * coast + 0.12 * detail - 0.9 * inland - 0.9 * inland2 - 0.9 * lakes
f_isl = arcs + 0.5 * coast + 0.25 * detail

# ------------------------------------------------------------------ the open seas canon needs
print('seas…', flush=True)
open_sea = np.zeros((H, W), np.float32)
def keep_open(la, lo, r_lat, r_lon):
    d_lat = np.abs(np.degrees(LAT) - la) / r_lat
    dl = (np.degrees(LON) - lo + 540) % 360 - 180
    d_lon = np.abs(dl) * np.cos(LAT) / (r_lon * math.cos(math.radians(la)))
    d = np.sqrt(d_lat ** 2 + d_lon ** 2)
    return np.clip(1.4 - d, 0, 1)
SEAS = [   # the known lands, and each placed leviathan's range (with room)
    ('known', 40, 0, 9.5, 9.5),
    ('Haven', -14, 36, 7, 9), ('Fork', 17, -58, 13, 18), ('Brand', -33, 72, 5, 6), ('Clutch', 6, 112, 6, 7),
    ('Drowse', -1, -24, 4, 5), ('Fester', 29, 141, 8, 10), ('Kith', -42, -104, 9, 12), ('Rush', 11, 163, 17, 31),
    ('Yore', -56, 152, 7, 9),
]
for (_, la, lo, rl, ro) in SEAS: open_sea = np.maximum(open_sea, keep_open(la, lo, rl, ro))

# land where the field clears a threshold chosen to make three tenths of the surface land
area = np.cos(LAT)
def land_frac(th):
    land = ((f_cont > th) | (f_isl > th + 0.18)) & (open_sea < 0.5)
    return (land * area).sum() / area.sum(), land
lo_t, hi_t = 0.0, 1.0
for it in range(30):
    mid = (lo_t + hi_t) / 2; fr, _ = land_frac(mid)
    if fr > 0.30: lo_t = mid
    else: hi_t = mid
TH = (lo_t + hi_t) / 2; frac, land = land_frac(TH)
print(f'threshold {TH:.3f}, land {frac:.3f}', flush=True)
field = np.maximum(f_cont - TH, f_isl - TH - 0.18) - open_sea * 0.6

# ------------------------------------------------------------------ distances (km) to the coast, on land and at sea
km_px_lat = math.pi * R_KM / H
def dist_km(mask):
    pad = W // 8
    m = np.concatenate([mask[:, -pad:], mask, mask[:, :pad]], axis=1).astype(np.uint8)
    d = cv2.distanceTransform(m, cv2.DIST_L2, 5)[:, pad:pad + W]
    return d * km_px_lat   # (east-west distances near the poles come out too large; good enough for climate)
d_in = dist_km(land); d_out = dist_km(~land)

# ------------------------------------------------------------------ height: plains, mountain belts, shelves, deeps
print('height…', flush=True)
belt = fbm(1.1, 4, 101.0); belt2 = fbm(2.3, 4, 131.0)
mzone = np.clip((belt - 0.52) / 0.12, 0, 1) * np.clip((belt2 - 0.35) / 0.2, 0, 1)
# mountains also run along some coasts (where an ocean plate dives under a continent)
coastal = np.exp(-d_in / 500.0) * np.clip((fbm(0.9, 3, 151.0) - 0.55) / 0.1, 0, 1)
rid = ridged(5.0, 7, 171.0)
mount = np.clip(np.maximum(mzone, coastal), 0, 1)
hills = fbm(7.0, 6, 191.0)
plateau = np.clip((fbm(1.4, 4, 211.0) - 0.6) / 0.1, 0, 1)
elev_land = 30 + 220 * np.clip(d_in / 800.0, 0, 1) + 700 * (hills - 0.3).clip(0) * np.clip(d_in / 300, 0, 1) + 1100 * plateau + mount * (300 + 6800 * rid ** 1.8)
ridge = ridged(1.8, 5, 231.0)
elev_sea = -120 - 5200 * (1 - np.exp(-d_out / 260.0)) + 2600 * np.clip((ridge - 0.72) / 0.2, 0, 1) * np.clip(d_out / 900.0, 0, 1)
elev_sea -= 1200 * (fbm(4.0, 5, 251.0) - 0.5)
elev = np.where(land, elev_land, elev_sea).astype(np.float32)
# the south polar continent is ice-buried highland
elev = np.where(land & (which == names.index('polar')), np.maximum(elev, 1800 + 1600 * hills), elev)

# ------------------------------------------------------------------ volcanoes and the Seams' great crossings
volc = np.zeros((H, W), np.float32)
volc = np.maximum(volc, np.where((arc_id >= 0) & land & (fbm(14.0, 4, 263.0) > 0.58), 1.0, 0.0))   # the cones and lava fields of the volcanic arcs; the rest of each island greens over
hot = []
for k in range(36):   # hotspots and inland volcanic fields
    la = math.degrees(math.asin(rng.uniform(-0.85, 0.9))); lo = rng.uniform(-180, 180)
    hot.append((la, lo)); a = ang_to(la, lo); volc = np.maximum(volc, np.exp(-(a / math.radians(rng.uniform(0.8, 2.2))) ** 2) * (fbm(9, 3, 271.0 + k) > 0.45))
seams = []
seam_f = np.zeros((H, W), np.float32)
cand = np.argwhere(land & (d_in > 700))
for k in range(40):   # the great Seam crossings out in the uncharted lands, where titans are born
    y, x = cand[rng.integers(len(cand))]
    la, lo = math.degrees(lat[y]), math.degrees(lon[x]); seams.append((la, lo))
    a = ang_to(la, lo); seam_f = np.maximum(seam_f, np.exp(-(a / math.radians(rng.uniform(0.6, 1.4))) ** 2))

# ------------------------------------------------------------------ climate: warmth and rain
print('climate…', flush=True)
latd = np.degrees(LAT)
temp = 28 - 0.0085 * latd ** 2 - 6.5 * np.maximum(elev, 0) / 1000 + 3 * (fbm(2.0, 3, 301.0) - 0.5)
temp -= 4 * np.clip(d_in / 3000, 0, 1) * np.clip((np.abs(latd) - 25) / 30, 0, 1)   # colder interiors at mid-latitudes
band = 0.5 + 0.5 * np.cos(2 * np.pi * latd / 20.0)              # nine wind belts a hemisphere: wet every 20 degrees
itcz = np.exp(-(latd / 7) ** 2)
rain = 2500 * (0.22 + 0.78 * band) * (0.55 + 0.45 * itcz + 0.25 * itcz)
rain *= np.exp(-d_in / 3000.0)                                     # the far interiors dry out
rain *= np.clip((temp + 22) / 40, 0.15, 1.2)                     # cold air carries little water
rain *= 0.75 + 0.5 * fbm(3.0, 4, 321.0)
rain += 1200 * mount * np.exp(-d_in / 1200) * (fbm(2.5, 3, 341.0) > 0.5)   # wet windward ranges

# ------------------------------------------------------------------ biomes
B = {'ocean': 0, 'ice': 1, 'tundra': 2, 'taiga': 3, 'steppe': 4, 'colddesert': 5, 'tempforest': 6, 'grassland': 7,
     'hotdesert': 8, 'savanna': 9, 'rainforest': 10, 'marsh': 11, 'mountain': 12, 'volcanic': 13, 'seamfield': 14, 'shrub': 15}
bio = np.zeros((H, W), np.uint8)
L = land
snowline = 5200 - 52 * np.abs(latd)
bio[L & (temp >= 18) & (rain < 250)] = B['hotdesert']
bio[L & (temp >= 18) & (rain >= 250) & (rain < 700)] = B['shrub']
bio[L & (temp >= 18) & (rain >= 700) & (rain < 1500)] = B['savanna']
bio[L & (temp >= 18) & (rain >= 1500)] = B['rainforest']
bio[L & (temp >= 4) & (temp < 18) & (rain < 250)] = B['colddesert']
bio[L & (temp >= 4) & (temp < 18) & (rain >= 250) & (rain < 550)] = B['steppe']
bio[L & (temp >= 4) & (temp < 18) & (rain >= 550) & (rain < 800)] = B['grassland']
bio[L & (temp >= 4) & (temp < 18) & (rain >= 800)] = B['tempforest']
bio[L & (temp >= -4) & (temp < 4) & (rain >= 250)] = B['taiga']
bio[L & (temp >= -4) & (temp < 4) & (rain < 250)] = B['colddesert']
bio[L & (temp >= -15) & (temp < -4)] = B['tundra']
bio[L & ((temp < -15) | (elev > snowline + 600))] = B['ice']
bio[L & (elev > 2600) & (mount > 0.3) & (bio != B['ice'])] = B['mountain']
bio[L & (d_in < 140) & (elev < 120) & (rain > 1300) & (temp > 6)] = B['marsh']
bio[L & (volc > 0.5) & (bio != B['ice'])] = B['volcanic']
bio[L & (seam_f > 0.5) & (bio != B['ice'])] = B['seamfield']
# sea ice round the poles
seaice = (~L) & (temp < -11 + 2 * (fbm(6.0, 3, 361.0) - 0.5))

# ------------------------------------------------------------------ colour: painted, in the 3D map's palette
print('colour…', flush=True)
PAL = {0: (16, 42, 66), 1: (232, 238, 244), 2: (128, 132, 108), 3: (40, 66, 48), 4: (152, 146, 92), 5: (184, 170, 140),
       6: (50, 92, 48), 7: (112, 138, 66), 8: (224, 190, 128), 9: (170, 158, 78), 10: (22, 72, 34), 11: (62, 92, 66),
       12: (112, 104, 96), 13: (58, 46, 44), 14: (110, 156, 170), 15: (158, 138, 86)}
col = np.zeros((H, W, 3), np.float32)
for k, c in PAL.items(): col[bio == k] = c
# blend the land between neighbouring biomes so the borders are soft (only land with land), and add grain
Lf = L.astype(np.float32)[..., None]
sig = 1.2 * W / 2048
col = cv2.GaussianBlur(col * Lf, (0, 0), sig) / np.maximum(cv2.GaussianBlur(Lf, (0, 0), sig)[..., None], 1e-4)
grain = (fbm(28.0, 4, 401.0) - 0.5)[..., None]
col = col * (1 + 0.3 * grain)
# carry the land's colours out over the sea, so the globe can draw a sharp coast anywhere between pixels (it
# decides land or sea from the height picture and paints the sea itself, by depth)
filled = np.where(L[..., None], col, 0).astype(np.float32); have = Lf[..., 0].copy()
for sg in (2, 6, 18, 54):
    num = cv2.GaussianBlur(np.where(L[..., None], col, 0).astype(np.float32), (0, 0), sg * W / 2048)
    den = cv2.GaussianBlur(Lf[..., 0], (0, 0), sg * W / 2048)
    fill = (have < 0.5) & (den > 1e-3)
    filled[fill] = num[fill] / den[fill][..., None]; have[fill] = 1
filled[have < 0.5] = (90, 100, 80)
col = np.clip(filled, 0, 255).astype(np.uint8)

# ------------------------------------------------------------------ write
os.makedirs('/tmp', exist_ok=True)
cv2.imwrite('/tmp/world_colour.png', cv2.cvtColor(col, cv2.COLOR_RGB2BGR))
prev = np.where(L[..., None], col, np.where(seaice[..., None], 220, np.stack([16 + 30 * (1 + elev / 6500).clip(0, 1) ** 3, 40 + 70 * (1 + elev / 6500).clip(0, 1) ** 3, 66 + 70 * (1 + elev / 6500).clip(0, 1) ** 2.5], -1))).astype(np.uint8)
cv2.imwrite('/tmp/world_preview.jpg', cv2.cvtColor(cv2.resize(prev, (1600, 800), interpolation=cv2.INTER_AREA), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 88])
# height + kind of ground for the globe's shader: R height (sea 0..95, land 96..255), G biome, B volcanic/seam glow
hq = np.where(L, 96 + 159 * np.clip(elev / 9000.0, 0, 1) ** 0.6, 95 * (1 - np.clip(-elev / 6500.0, 0, 1)))
bio_m = np.where(seaice, B['ice'], bio).astype(np.float32)
glow = np.clip(volc * (bio == B['volcanic']) * 255, 0, 255)
meta = np.stack([hq, bio_m * 16, glow], -1).astype(np.uint8)
mw = W // 2
meta_s = cv2.resize(meta, (mw, mw // 2), interpolation=cv2.INTER_NEAREST)
ok1, jpg = cv2.imencode('.jpg', cv2.cvtColor(col, cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 86])
ok2, png = cv2.imencode('.png', cv2.cvtColor(meta_s, cv2.COLOR_RGB2BGR))
out = os.path.join(ROOT, 'app/src/main/assets/map/world.js')
with open(out, 'w') as f:
    f.write('/* The whole of Marrow for the globe, made by tools/make_world.py: colour, and height + kind of ground. */\n')
    f.write('window.WORLD_MAP = ' + json.dumps({'w': W, 'h': H, 'mw': mw, 'colour': 'data:image/jpeg;base64,' + base64.b64encode(jpg.tobytes()).decode(),
                                              'meta': 'data:image/png;base64,' + base64.b64encode(png.tobytes()).decode()}) + ';\n')
print('wrote', out, os.path.getsize(out) // 1024, 'KB', flush=True)

# the layout for the canon: each continent's extent, area, climates; each ocean; volcano and Seam fields
def stats(mask):
    a = (mask * area).sum() / area.sum() * 4 * math.pi * R_KM ** 2
    ys, xs = np.nonzero(mask)
    if len(ys) == 0: return None
    las = np.degrees(lat[ys]); los = np.degrees(lon[xs])
    bios = {k: float((mask & (bio == v)).sum() / mask.sum()) for k, v in B.items() if (mask & (bio == v)).sum() > 0}
    return {'area_km2': float(a), 'lat': [float(las.min()), float(las.max())], 'lon': [float(los.min()), float(los.max())],
            'centre': [float(las.mean()), float(np.degrees(np.arctan2((np.sin(np.radians(los))).mean(), (np.cos(np.radians(los))).mean())))],
            'max_elev_m': float(elev[mask].max()), 'biomes': dict(sorted(bios.items(), key=lambda kv: -kv[1])[:8])}
layout = {'land_fraction': float(frac), 'continents': {}, 'arcs': {}, 'hotspots': hot, 'seam_crossings': seams}
cont_mask = L & (f_cont - TH >= f_isl - TH - 0.18)
for ci, nm in enumerate(names):
    st = stats(cont_mask & (which == ci))
    if st: layout['continents'][nm] = st
for ai, (nm, *_rest) in enumerate(ISLAND_ARCS):
    st = stats(L & (arc_id == ai) & ~cont_mask)
    if st: layout['arcs'][nm] = st
json.dump(layout, open(os.path.join(ROOT, 'tools/world-layout.json'), 'w'), indent=1)
print(json.dumps({k: {kk: (round(vv['area_km2'] / 1e6), [round(x) for x in vv['lat']], [round(x) for x in vv['lon']]) for kk, vv in layout[k].items()} for k in ('continents', 'arcs')}, indent=0))
