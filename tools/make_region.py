"""Builds a full-detail 3D map of a region beyond the known lands, in the same form as the known lands' map
(tools/make_terrain.py): 1,000 km across, real heights in metres, twelve ground masks, the full 4096-sample heights
in streamed tiles. Each region is laid out from its canon (world/03 and world/04) and must agree with the globe
(tools/make_world.py) at the large scale: where the coast runs, how cold it is, what grows.

Regions:
  ninefold — the Ninefold Coast of the Walking Country round Whalesrest, centred about 54.0° N, 6.5° E: a fjord
             coast of whaling cities facing the Endless Water, coastal mountains with glaciers, the Black Taiga
             behind them, Oathstone on its bog plain, the Long Melt coming down from the tundra to Icemouth.
  kneeling — the Kneeling Fields on the Wake Steppe, centred 60° N, 28° E: a plain of fused ichor-glass about 300 km
             across where seven Seams cross, cracked along them (the cracks glow), Midwife Camp in a ring round the
             Seeps at the crossing, and the open steppe all round: long swells, old moraines, slow rivers, countless lakes.

Map coordinates as in the known lands: x west (0) to east (1), y north (0) to south (1). The map sits on the globe
exactly as globe.js frameAt projects it (a flat 1,000 km frame touching the planet at lat0, lon0); latlon() converts,
and the coast is the globe's own (tools/world_field.py), only made ragged at the scales the globe can't show.

Writes app/src/main/assets/map/regions/<id>/terrain.js, terrain-hd.js and tiles/.
Run: python3 tools/make_region.py ninefold"""
import json, math, os, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make_terrain as mt
from landscape import upsample

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
REGION = sys.argv[1] if len(sys.argv) > 1 else 'ninefold'
N = int(os.environ.get('N', 4096)); NM = N // 2
KM_DEG = 69911 * math.pi / 180      # kilometres in a degree of Marrow's latitude
nz, fbm, ridged, sstep, band, seg_dist = mt.nz, mt.fbm, mt.ridged, mt.sstep, mt.band, mt.seg_dist

R = {
    'ninefold': dict(
        name='The Ninefold Coast', lat0=54.0, lon0=6.5,
        # the nine cities (canon: 04 > The Nine Cities of the Ninefold and each city's own entry), placed against the
        # globe's coast: (name, x, kind, km, radius km). kind: 'fjord' at the head of its own fjord, km inland;
        # 'shore' on the open coast; 'skerry' km out to sea; 'inland' km from the coast; 'river' at the Long Melt's mouth
        cities=[('Firnhold', 0.080, 'fjord', 38, 2.2), ('Hookfast', 0.220, 'shore', 0, 3.2), ('Gravewater', 0.330, 'fjord', 42, 1.4),
                ('Whalesrest', 0.450, 'fjord', 95, 5.0), ('Lanternreach', 0.472, 'skerry', 58, 1.2), ('Saltjaw', 0.570, 'shore', 0, 1.8),
                ('Icemouth', 0.680, 'river', 0, 3.6), ('Oathstone', 0.620, 'inland', 205, 2.8), ('Bell Harbour', 0.870, 'fjord', 24, 1.8)],
        melt_top=(0.742, -0.02),                       # where the Long Melt comes into the map from the tundra
        glacier_x=0.20,                                # the glacier country at the west end, round Firnhold
        seas=[['The Endless Water', 0.42, 0.90]],
        labels=[['The Black Taiga', 0.46, 0.27], ['The Long Melt', 0.762, 0.16]],
    ),
    'kneeling': dict(
        name='The Kneeling Fields', lat0=60.0, lon0=28.0, kind='kneeling',
        glass_r=0.150,          # the plain of fused glass, about 300 km across (03 > The Kneeling Fields)
        camp=(0.5, 0.5),        # Midwife Camp, a ring round the Seeps where the Seams cross (04 > Midwife Camp)
        seas=[], labels=[['The Kneeling Fields', 0.5, 0.415], ['The Wake Steppe', 0.20, 0.16]],
    ),
}[REGION]
OUT = os.path.join(ROOT, 'app', 'src', 'main', 'assets', 'map', 'regions', REGION)
FW = 1000 / 69911                                     # the globe's frame width in radians (globe.js FRAME_W)
L0, O0 = math.radians(R['lat0']), math.radians(R['lon0'])
FC = np.array([math.cos(L0) * math.sin(O0), math.sin(L0), math.cos(L0) * math.cos(O0)])
FE = np.array([math.cos(O0), 0.0, -math.sin(O0)])
FN = np.array([-math.sin(L0) * math.sin(O0), math.cos(L0), -math.sin(L0) * math.cos(O0)])

def latlon(x, y):
    """Where a point of the map is on the globe, exactly as globe.js frameAt projects it."""
    x, y = np.asarray(x, float), np.asarray(y, float)
    d = FC + FE * ((x - 0.5) * FW)[..., None] - FN * ((y - 0.5) * FW)[..., None]
    d = d / np.linalg.norm(d, axis=-1, keepdims=True)
    return np.degrees(np.arcsin(d[..., 1])), np.degrees(np.arctan2(d[..., 0], d[..., 2]))

def globe_pos(x, y):
    la, lo = latlon(x, y); return float(la), float(lo)

def coast_km(n, pad=0.25, m=600):
    """Kilometres inland (+) or out to sea (-) from the globe's own coast (tools/world_field.py), so the region's
    coast meets the globe's at every edge of the map."""
    from scipy import ndimage
    import cv2, world_field
    t = np.linspace(-pad, 1 + pad, m); gx, gy = np.meshgrid(t, t)
    la, lo = latlon(gx, gy)
    land = world_field.field(la, lo) > 0
    kmpx = 1000 * (1 + 2 * pad) / (m - 1)
    sd = ((ndimage.distance_transform_edt(land) - ndimage.distance_transform_edt(~land)) * kmpx).astype(np.float32)
    # the window itself, at n x n
    a = pad / (1 + 2 * pad) * (m - 1); b = (1 + pad) / (1 + 2 * pad) * (m - 1)
    q = np.linspace(a, b, n).astype(np.float32); qx, qy = np.meshgrid(q, q)
    return cv2.remap(sd, qx, qy, cv2.INTER_CUBIC)

def coast_y(sd, x):
    """Where the globe's coast crosses a column of the map (the first land-to-sea step from the north)."""
    n = sd.shape[0]; c = min(n - 1, max(0, int(round(x * (n - 1))))); col = sd[:, c]
    k = np.nonzero((col[:-1] > 0) & (col[1:] <= 0))[0][0]
    return (k + col[k] / (col[k] - col[k + 1])) / (n - 1)

def place_cities(sd):
    out = []
    for nm, cx, kind, km, rkm in R['cities']:
        cy = coast_y(sd, cx)
        y = {'fjord': cy - km / 1000, 'shore': cy - 0.002, 'skerry': cy + km / 1000, 'inland': cy - km / 1000, 'river': cy - 0.003}[kind]
        out.append((nm, cx, y, rkm, kind, cy))
    return out

def fjord_path(cx, cy, mouth_y, seed):
    """A fjord's course from the open sea to its head: a winding glacial trough with one or two side arms."""
    r = np.random.default_rng(seed)
    pts = [(cx + r.normal(0, 0.006), mouth_y)]
    L = mouth_y - cy; k = max(4, int(L / 0.012))
    for i in range(1, k):
        t = i / k
        pts.append((cx + r.normal(0, 0.010) * math.sin(t * math.pi) + 0.012 * math.sin(t * 5 + seed), mouth_y - L * t))
    pts.append((cx, cy))
    arms = []
    for a in range(r.integers(1, 3) if L > 0.03 else 0):
        i = r.integers(1, max(2, k - 1)); bx, by = pts[i]
        ang = r.uniform(0.5, 1.3) * (1 if r.random() < 0.5 else -1); al = r.uniform(0.25, 0.5) * L
        arms.append([(bx, by), (bx + math.sin(ang) * al * 0.55, by - math.cos(ang) * al * 0.5), (bx + math.sin(ang) * al, by - math.cos(ang) * al)])
    return pts, arms

def seam_lines():
    """The seven Seams that cross at the Kneeling Fields: lines through the crossing, each a little off its middle,
    so they tangle rather than meet at one point. (px, py, angle) in map coordinates."""
    r = np.random.default_rng(1312); cx, cy = R['camp']; out = []
    for k in range(7):
        a = k * math.pi / 7 + r.uniform(-0.13, 0.13); off = r.uniform(-0.011, 0.011)
        out.append((cx - math.sin(a) * off, cy + math.cos(a) * off, a))
    return out

def seam_dist(x, y, sl):
    """Distance (map units) to a Seam's line, roughened so it runs jagged like a crack."""
    px, py, a = sl; dx, dy = math.cos(a), math.sin(a)
    along = (x - px) * dx + (y - py) * dy
    d = np.abs(-(x - px) * dy + (y - py) * dx)
    return np.abs(d + 0.0012 * nz(along * 90, a * 7, 3, 70) + 0.0004 * nz(along * 400, a * 9, 2, 71)), along

def build_kneeling(n):
    x, y = mt.grid(n)
    cx, cy = R['camp']
    # the Wake Steppe: a high open plain of long swells and old moraine ridges, falling gently to the south-west
    swell = 70 * fbm(x * 3, y * 3, 5, 1) + 40 * fbm(x * 9, y * 9, 4, 2)
    mor = ridged(x * 13 + 0.4 * fbm(x * 4, y * 4, 3, 3), y * 5 + 0.3 * fbm(x * 4 + 2, y * 4, 3, 9), 4, 4)
    h = 160 + swell + 45 * mor * sstep(0.42, 0.68, fbm(x * 5, y * 5, 3, 5)) + 10 * nz(x * 60, y * 60, 3, 6)
    h = h + 70 * (1 - y) + 30 * x
    # thermokarst: countless shallow hollows, which fill as lakes
    qx = x + 0.012 * fbm(x * 30, y * 30, 4, 17) + 0.004 * fbm(x * 90, y * 90, 3, 18); qy = y + 0.012 * fbm(x * 30 + 5, y * 30, 4, 19) + 0.004 * fbm(x * 90 + 5, y * 90, 3, 20)
    h = h - sstep(0.62, 0.72, fbm(qx * 55, qy * 55, 5, 7)) * 5 - sstep(0.66, 0.76, fbm(qx * 20, qy * 20, 5, 8)) * 8
    # the glass: a lobed sheet of fused ichor-glass, nearly dead flat, a little proud of the steppe, flow-fronts at its edge
    wx = x + 0.05 * nz(x * 4, y * 4, 4, 11) + 0.015 * nz(x * 16, y * 16, 3, 12)
    wy = y + 0.05 * nz(x * 4 + 3, y * 4, 4, 13) + 0.015 * nz(x * 16 + 3, y * 16, 3, 14)
    rg = np.hypot(wx - cx, wy - cy) / R['glass_r']
    glass = sstep(1.0, 0.95, rg)
    import cv2
    sm = cv2.GaussianBlur(h.astype(np.float32), (0, 0), n * 0.03)
    level = sm + 4 + 14 * np.clip(1 - rg ** 2, 0, 1) + 2 * fbm(x * 8, y * 8, 3, 15) + 0.4 * nz(x * 220, y * 220, 2, 16)   # a low dome: water runs off it
    h = h * (1 - glass) + level * glass + 3 * np.exp(-((rg - 0.975) / 0.02) ** 2)
    # the Seams, cracked into the glass: a narrow fissure along each, a few metres down
    seams = seam_lines(); crack = np.zeros_like(h)
    for sl in seams:
        d, _ = seam_dist(x, y, sl)
        crack = np.maximum(crack, np.exp(-(d / 0.0005) ** 2))
    h = h - 5 * crack * glass
    # the Seeps: warm glass-water welling up in pools at the crossing, Midwife Camp ringed round them
    r = np.random.default_rng(5); seeps = [(cx, cy)] + [(cx + r.uniform(-0.0028, 0.0028), cy + r.uniform(-0.0028, 0.0028)) for _ in range(6)]
    seep = np.zeros_like(h)
    for sx, sy in seeps: seep = np.maximum(seep, np.exp(-((x - sx) ** 2 + (y - sy) ** 2) / (0.00045 ** 2)))
    h = h - 3 * seep
    hard = (np.clip(0.4 + 0.5 * fbm(x * 9, y * 9, 4, 28), 0.15, 1.0) * (1 - glass) + glass).astype(np.float32)
    m = dict(glass=glass.astype(np.float32), crack=crack.astype(np.float32), seep=seep.astype(np.float32), rg=rg.astype(np.float32))
    return x, y, h.astype(np.float32), hard, m, seams, seeps

def paint_kneeling(x, y, h, m, water):
    n = h.shape[0]; km = 1000.0 / n
    gy, gx = np.gradient(h, km * 1000)
    slope = np.degrees(np.arctan(np.hypot(gx, gy)))
    glass = sstep(0.4, 0.7, m['glass']); open_ = 1 - glass
    # the steppe is tundra and wake-grass; titan dung meadows go lush, greenest where the titans crowd round the glass
    meadow = np.clip(sstep(0.55, 0.70, fbm(x * 12, y * 12, 4, 40)) * 0.7 + sstep(1.7, 1.05, m['rg']) * 0.55, 0, 1)
    tundra = (0.85 - 0.65 * meadow) * open_ * (0.85 + 0.3 * fbm(x * 40, y * 40, 3, 41))
    import cv2
    near = np.clip(cv2.GaussianBlur(water.astype(np.float32), (0, 0), max(1.0, n / 1400)) * 2.5, 0, 1)   # round the lakes, not square
    marsh = np.clip(near * 0.7 * sstep(4, 1.5, slope) + sstep(0.66, 0.74, fbm(x * 30, y * 30, 3, 42)) * 0.5 * sstep(3, 1, slope), 0, 1) * open_ * (1 - water)
    rock = sstep(14, 24, slope) * open_
    sand = sstep(0.05, 0.4, np.clip(cv2.GaussianBlur(water.astype(np.float32), (0, 0), max(0.7, n / 4000)) * 2.0, 0, 1) - water) * 0.35 * open_
    cx, cy = R['camp']
    rc = np.hypot(x - cx, y - cy) * 1000                       # km from the crossing
    urban = sstep(2.6, 1.9, rc) * sstep(0.6, 1.1, rc) * (1 - m['seep']) * 0.85   # hide domes in a ring round the Seeps
    glow = np.clip(m['crack'] * glass, 0, 1)
    z = np.zeros_like(h)
    t1 = np.stack([z, z, rock, marsh], -1)
    t2 = np.stack([sand, glass, z, tundra], -1)
    t3 = np.stack([np.maximum(water, m['seep'] * glass), glow, z, urban], -1)
    return [np.clip(a, 0, 1).astype(np.float32) for a in (t1, t2, t3)]

def main_kneeling():
    import gc, cv2
    print('building', R['name'], flush=True)
    x, y, h0, hard, m, seams, seeps = build_kneeling(NM)
    mt.DROPS = NM * NM // 3
    print('eroding at', NM, flush=True)
    h1, flow = mt.erode(h0, hard, NM); del flow
    h1 = np.where(m['glass'] > 0.5, h0, h1)                       # glass doesn't wear
    k = N // NM
    h = upsample(h1, k); del h1, h0, hard
    m = {kk: upsample(v, k, 1) for kk, v in m.items()}
    x, y = mt.grid(N)
    h = (h + (4 * nz(x * 160, y * 160, 3, 83) + 2 * nz(x * 420, y * 420, 2, 84)) * (1 - m['glass'])).astype(np.float32)
    # the cracks again at full detail
    crack = np.zeros_like(h)
    for sl in seams:
        d, _ = seam_dist(x, y, sl); crack = np.maximum(crack, np.exp(-(d / 0.0005) ** 2))
    m['crack'] = crack.astype(np.float32); h = h - 3 * crack * m['glass']
    gc.collect()
    print('rivers and lakes', flush=True)
    acc, filled = mt.trace_rivers(h + (3 * nz(x * 120, y * 120, 4, 80)).astype(np.float32))
    area = acc * (1000.0 / N) ** 2; del acc
    water = sstep(900, 3000, area) * (0.6 + 0.4 * sstep(3000, 30000, area))
    lakes = sstep(1.2, 3.0, filled) * (1 - m['glass'])
    water = np.clip(np.maximum(water * sstep(3.0, 1.0, filled), lakes), 0, 1).astype(np.float32); del area, filled
    h = np.where(water > 0.5, h - 2 * water, h).astype(np.float32)
    ts = paint_kneeling(x, y, h, m, water)
    realm = np.full(h.shape, 2, np.uint8)
    meta = dict(size_km=1000, region=REGION, name=R['name'], lat0=R['lat0'], lon0=R['lon0'], volcanoes=[], sink=[9, 9, 0.0001], gullet=[9, 9],
                hotWells=[9, 9], drownlands=[], seas=R['seas'], labels=R['labels'], towns=[['Midwife Camp', R['camp'][0], R['camp'][1], 1.8]],
                greyroot=[0, 0, 0, 0], rivers=[],
                ichor=dict(c=list(R['camp']), r=R['glass_r'], seams=[[round(a, 5), round(b, 5), round(c, 5)] for a, b, c in seams],
                           seeps=[[round(a, 5), round(b, 5)] for a, b in seeps]))
    write(h, ts, meta, realm)
    k2 = max(1, N // 1024); hh = mt.shrink(h, k2); t1, t2, t3 = [mt.shrink(t, k2) for t in ts]
    col = np.zeros(hh.shape + (3,), np.float32); col[:] = (110, 128, 84)
    for c, rgb in ((t2[..., 3], (140, 142, 118)), (t1[..., 3], (80, 92, 64)), (t1[..., 2], (120, 112, 104)), (t2[..., 0], (190, 180, 150)), (t2[..., 1], (60, 34, 80)), (t3[..., 0], (40, 90, 140)), (t3[..., 1], (200, 160, 255)), (t3[..., 3], (160, 70, 50))):
        col = col * (1 - c[..., None]) + np.array(rgb) * c[..., None]
    gy, gx = np.gradient(hh); col *= np.clip(1 + (-gx + gy) * 0.02, 0.5, 1.5)[..., None]
    cv2.imwrite('/tmp/region_preview.jpg', np.clip(col, 0, 255).astype(np.uint8)[..., ::-1])
    print('done')

def MELT_LINE(cities):
    """The Long Melt's course across the map, from the tundra edge to the sea past Icemouth."""
    ic = [c for c in cities if c[0] == 'Icemouth'][0]
    mt0 = R['melt_top']; melt = []
    K = 90
    for i in range(K + 1):   # a big river's bends at several sizes: long swings, then meanders
        t = i / K; e = math.sin(t * math.pi) ** 0.5
        off = e * (0.022 * math.sin(t * 7.1 + 1.0) + 0.009 * math.sin(t * 23.0 + 2.3) + 0.0035 * math.sin(t * 61.0 + 0.4))
        melt.append((mt0[0] + (ic[1] - mt0[0]) * t + off, mt0[1] + (ic[2] - mt0[1]) * t))
    melt.append((ic[1] - 0.004, ic[5] + 0.03))
    return melt

def build(n, sd=None):
    x, y = mt.grid(n)
    if sd is None: sd = coast_km(n)
    cities = place_cities(coast_km(1024)) if n != 1024 else place_cities(sd)
    unit = lambda a: (a - a.mean()) / (a.std() + 1e-6)
    # the coast: the globe's, made ragged at every scale the globe can't show (km)
    rag = 9 * nz(x * 9, y * 9, 4, 12) + 4 * nz(x * 30, y * 30, 4, 13) + 1.6 * nz(x * 90, y * 90, 3, 16) + 0.6 * nz(x * 260, y * 260, 2, 17)
    kmv = sd + rag
    din = np.clip(kmv, 0, None)                         # km inland
    dout = np.clip(-kmv, 0, None)                       # km out to sea
    # glacier country at the west end, round Firnhold; the coast lower and gentler toward Saltjaw and the Melt's mouth
    west = sstep(R['glacier_x'] + 0.04, R['glacier_x'] - 0.08, x + 0.04 * nz(x * 5, y * 5, 3, 24)) * sstep(190, 110, din + 40 * nz(x * 7, y * 7, 3, 23))
    flat = np.exp(-((x - 0.63) / 0.09) ** 2)            # the low shore from Saltjaw to Icemouth
    # the coastal range: high ground right behind the shore, with real ridges, cirques and valleys
    mx = x + 0.012 * nz(x * 20, y * 20, 3, 33); my = y + 0.012 * nz(x * 20 + 5, y * 20, 3, 34)
    rid = np.clip(ridged(x * 9, y * 9, 6, 21), 0, 1)
    crags = unit(ridged(mx * 55, my * 55, 5, 35, gain=0.62)); crags2 = unit(ridged(mx * 125, my * 125, 4, 36, gain=0.6))
    range_ = sstep(0, 8, din) * sstep(150, 70, din + 30 * nz(x * 6, y * 6, 3, 22)) * (1 - 0.75 * flat)
    # the taiga: rolling ground climbing slowly inland, low ridges and wide valleys
    rise = 60 + 140 * (1 - np.exp(-din / 120)) + 160 * sstep(0.45, 0.0, y)
    roll = 90 * fbm(x * 11, y * 11, 5, 6) + 45 * ridged(x * 26, y * 26, 4, 7) + 18 * unit(fbm(x * 95, y * 95, 3, 38))
    h = rise + roll * sstep(0, 5, din)
    h += range_ * (380 + 1050 * rid ** 1.3 + 200 * crags + 85 * crags2)
    h += west * sstep(0, 10, din) * (550 + 350 * fbm(x * 7, y * 7, 4, 24) + 140 * crags)
    # Oathstone's bog plain and the iron fens round it
    oc = [c for c in cities if c[0] == 'Oathstone'][0]
    wx = x + 0.04 * nz(x * 6, y * 6, 3, 31); wy = y + 0.04 * nz(x * 6 + 5, y * 6, 3, 32)
    ro = np.hypot(wx - oc[1], (wy - oc[2]) * 1.25)
    h = h + (130 + 25 * fbm(x * 30, y * 30, 3, 25) - h) * sstep(0.10, 0.05, ro)
    # the Long Melt's broad valley from the tundra to Icemouth
    melt = MELT_LINE(cities)
    dm, along = seg_dist(x, y, melt)
    floor = 8 + 230 * sstep(0.55, 0.0, y)
    h = h + (floor - h) * np.exp(-(dm / (0.03 + 0.03 * along)) ** 2)
    # the fjords: drowned glacial troughs, steep U-shaped walls, deepest a little inside the mouth
    fj = np.zeros_like(h); fjd = np.zeros_like(h)
    for ci, (nm, cx, cyy, rkm, kind, ccy) in enumerate(cities):
        if kind != 'fjord': continue
        pts, arms = fjord_path(cx, cyy, ccy + 0.035, 100 + ci)
        L = (ccy + 0.035 - cyy) * 1000
        for line, main in [(pts, True)] + [(a, False) for a in arms]:
            d, t = seg_dist(x, y, line)
            tt = np.clip(t, 0, 1)
            w = (0.0013 + 0.0017 * min(1.0, L / 60)) * (1.0 if main else 0.65) * (0.85 + 0.3 * fbm(x * 60, y * 60, 3, 40 + ci))
            trough = sstep(2.4, 0.6, d / w)                               # the whole glacial valley
            depth = -(60 + min(1300, 9 * L) * np.sin(np.clip(tt * 1.15, 0, 1) * math.pi * 0.85) ** 0.6) if main else -(40 + 4 * L * (1 - tt))
            head = sstep(0.0, 0.08, tt) if main else 1.0                 # rises to the fjord head's beach
            fd = depth * head + 4 * (1 - head)
            sel = trough > fj
            fj = np.where(sel, trough, fj); fjd = np.where(sel, fd, fjd)
    walls = np.maximum(h, 0)
    h = np.where(fj > 0, walls + (fjd - walls) * (fj ** 1.6), h)
    # the sea floor: a shelf with skerries, then the deep
    sea = -20 - 180 * sstep(0, 40, dout) - 1400 * sstep(60, 260, dout) - 900 * sstep(260, 500, dout) + 90 * nz(x * 8, y * 8, 4, 26) * sstep(5, 40, dout)
    isl = sstep(0.62, 0.68, fbm(x * 40, y * 40, 5, 14)) * sstep(55, 25, dout) + sstep(0.70, 0.76, fbm(x * 14, y * 14, 5, 15)) * sstep(120, 60, dout)
    lr = [c for c in cities if c[0] == 'Lanternreach'][0]
    isl = np.maximum(isl, np.exp(-((x - lr[1]) ** 2 + (y - lr[2]) ** 2) / 0.000035))   # Lanternreach's skerry, farthest out
    hi = 8 + 90 * fbm(x * 30, y * 30, 4, 27) * isl + 40 * rid * isl
    h = np.where(kmv > 0, h, np.where(isl > 0.5, hi, sea))
    h = np.where(fj > 0.6, np.minimum(h, fjd), h)
    hard = np.clip(0.45 + 0.55 * fbm(x * 9, y * 9, 4, 28), 0.15, 1.0) * (1 - 0.25 * range_) * (1 - 0.6 * flat * sstep(40, 0, din))
    m = dict(range=range_, west=west, dm=dm, ro=ro, fj=fj, din=din, flat=flat)
    return x, y, h.astype(np.float32), hard.astype(np.float32), m, cities

def paint(x, y, h, m, water, cities):
    n = h.shape[0]; km = 1000.0 / n
    gy, gx = np.gradient(h, km * 1000)
    slope = np.degrees(np.arctan(np.hypot(gx, gy)))
    land = h > 0
    f1 = fbm(x * 40, y * 40, 4, 60); f2 = fbm(x * 140, y * 140, 3, 61)
    # the whole map is taiga country (the globe's: about 3 °C at sea level); bare ground and ice come with height
    treeline = 980 - 220 * sstep(80, 0, m['din']) - 150 * m['west'] + 120 * (f1 - 0.5)   # lower where the sea wind hits
    rock = np.clip(sstep(28, 40, slope) + sstep(1300, 1900, h) * 0.6, 0, 1) * land
    snowline = 1350 - 300 * m['west'] + 150 * (fbm(x * 12, y * 12, 4, 64) - 0.5)
    ice = np.clip(sstep(snowline, snowline + 250, h) * sstep(34, 24, slope) + m['west'] * sstep(1100, 1350, h) * 0.9, 0, 1) * land
    forest = sstep(treeline + 60, treeline - 120, h) * sstep(0.26, 0.38, fbm(x * 20, y * 20, 4, 62) + 0.1) * (1 - rock) * land
    tundra = sstep(treeline - 100, treeline + 140, h) * (1 - ice) * (1 - forest) * land
    marsh = (sstep(0.09, 0.045, m['ro']) * 0.9 + sstep(0.03, 0.0, m['dm']) * 0.6) * land * sstep(160, 40, h) * (1 - sstep(10, 20, slope))
    sand = sstep(6, 1.5, h) * sstep(6, 2, slope) * land * 0.7
    urban = np.zeros_like(h); farm = np.zeros_like(h)
    for (nm, cx, cyy, rkm, kind, ccy) in cities:
        r = np.hypot(x - cx, y - cyy) * 1000
        urban = np.maximum(urban, sstep(rkm * 1.25, rkm * 0.6, r) * (0.75 + 0.25 * f2) * land)
        farm = np.maximum(farm, sstep(rkm * 4.5, rkm * 1.4, r) * sstep(9, 4, slope) * (h < 250) * land * 0.8 * (1 - urban))
    # Saltjaw's salt pans along its shore
    sj = [c for c in cities if c[0] == 'Saltjaw'][0]
    pans = np.exp(-(((x - sj[1]) / 0.018) ** 2 + ((y - sj[2] + 0.004) / 0.006) ** 2)) * sstep(12, 3, h) * land
    sand = np.maximum(sand, pans)
    forest = forest * (1 - farm) * (1 - urban)
    z = np.zeros_like(h)
    t1 = np.stack([forest, farm, rock, marsh], -1)
    t2 = np.stack([sand, z, z, tundra], -1)
    t3 = np.stack([water, z, ice, urban], -1)
    return [np.clip(a, 0, 1).astype(np.float32) for a in (t1, t2, t3)]

def river_line(water, melt):
    n = water.shape[0]; pts = []
    for (ax, ay), (bx, by) in zip(melt[:-1], melt[1:]):
        L = math.hypot(bx - ax, by - ay); nx, ny = -(by - ay) / L, (bx - ax) / L
        for k in range(int(L / 0.002)):
            t = k * 0.002 / L; px, py = ax + (bx - ax) * t, ay + (by - ay) * t
            if not (0 <= px < 1 and 0 <= py < 1): continue
            offs = np.linspace(-0.012, 0.012, 41)
            vals = [water[min(n - 1, max(0, int((py + ny * o) * n))), min(n - 1, max(0, int((px + nx * o) * n)))] for o in offs]
            o = offs[int(np.argmax(vals))] if max(vals) > 0.3 else 0.0
            pts.append([px + nx * o, py + ny * o])
    pts.append(list(melt[-1]))
    a = np.array(pts)
    for _ in range(3): a[1:-1] = (a[:-2] + 2 * a[1:-1] + a[2:]) / 4
    return [['The Long Melt', [[round(float(px), 5), round(float(py), 5)] for px, py in a]]]

def write(h, ts, meta, realm):
    os.makedirs(os.path.join(OUT, 'tiles'), exist_ok=True)
    for f in os.listdir(os.path.join(OUT, 'tiles')): os.remove(os.path.join(OUT, 'tiles', f))
    n = h.shape[0]; tiles, tb = mt.TILES, mt.TB; tsz = n // tiles; have = []
    pad = np.pad(h, tb, mode='edge')
    for j in range(tiles):
        for i in range(tiles):
            t = pad[j * tsz: j * tsz + tsz + 2 * tb, i * tsz: i * tsz + tsz + 2 * tb]
            if t.max() < -30: have.append('0'); continue
            have.append('1')
            open(os.path.join(OUT, 'tiles', f't_{i}_{j}.js'), 'w').write('MARROW_TILE(%d,%d,"%s");\n' % (i, j, mt.pack_heights(t)))
    meta = dict(meta, fullN=n, tiles=tiles, tileN=tsz, tileBorder=tb, tileHave=''.join(have))
    rk = max(1, realm.shape[0] // 1024)
    base = dict(meta, v=2, masks=mt.MASKS, n=512, heights=mt.pack_heights(mt.shrink(h, n // 512)), sn=512,
                splat=mt.pack_masks([mt.shrink(t, t.shape[0] // 512) for t in ts]), rn=realm.shape[0] // rk, realm=mt.pack_realm(realm[::rk, ::rk]))
    js = lambda nm, obj: 'window.MARROW_REGIONS=window.MARROW_REGIONS||{};window.MARROW_REGIONS%s[%s]=%s;\n' % (nm, json.dumps(REGION), json.dumps(obj, separators=(',', ':')))
    open(os.path.join(OUT, 'terrain.js'), 'w').write(js('', base))
    hn, hs = min(2048, n), min(1024, n)
    hd = dict(v=2, n=hn, heights=mt.pack_heights(mt.shrink(h, n // hn)), sn=hs, splat=mt.pack_masks([mt.shrink(t, t.shape[0] // hs) for t in ts]))
    open(os.path.join(OUT, 'terrain-hd.js'), 'w').write('window.MARROW_REGIONS_HD=window.MARROW_REGIONS_HD||{};window.MARROW_REGIONS_HD[%s]=%s;\n' % (json.dumps(REGION), json.dumps(hd, separators=(',', ':'))))
    for nm in ('terrain.js', 'terrain-hd.js'): print(nm, round(os.path.getsize(os.path.join(OUT, nm)) / 1024), 'KB')
    print('tiles', have.count('1'), 'heights', round(float(h.min())), 'to', round(float(h.max())), 'm')

if __name__ == '__main__':
    import gc
    import landscape as ls
    if R.get('kind') == 'kneeling': main_kneeling(); sys.exit()
    print('building', R['name'], flush=True)
    sd = coast_km(NM)
    x, y, h0, hard, m, cities = build(NM, sd)
    KEEP = ('range', 'west', 'dm', 'ro', 'din')            # the masks the painting and the weather still need
    k = N // NM
    if os.environ.get('RESUME'):   # carry on from the last run's erosion and river tracing (they're kept in /tmp)
        print('resuming from the last erosion', flush=True)
        m = {kk: upsample(m[kk].astype(np.float32), k, 1) for kk in KEEP}
        del x, y, h0, hard; gc.collect()
        h0 = np.fromfile('/tmp/me_h.f32', np.float32).reshape(N, N) * 1000.0
        h1 = np.fromfile('/tmp/me_o.f32', np.float32).reshape(N, N) * 1000.0
        acc = np.fromfile('/tmp/mr_a.f32', np.float32).reshape(N, N); filled = np.fromfile('/tmp/mr_d.f32', np.float32).reshape(N, N)
        h1 = np.where(h0 <= 0, h0, np.maximum(h1, 1.0)); del h0
        x, y = mt.grid(N)
    else:
        # landscape evolution (tools/landscape.py, as for the known lands): rivers cut real valleys into the range
        z = np.zeros_like(h0)
        lm = dict(wD=z, wB=z, grey=z, pale=z, volcanic=z, ridge=np.clip(m['range'] * 1.2 + m['west'] * 0.8, 0, 1), din=m['din'])
        print('landscape evolution at', NM, flush=True)
        hfs, area, heart, east = ls.evolve(mt, x, y, h0, hard, lm, log=lambda s: print(s, flush=True))
        hc = ls.compose(mt, x, y, h0, hfs, area, z, z, lm)
        hc = np.where(m['fj'] > 0.6, np.minimum(hc, h0), hc)          # the fjords stay drowned
        del hfs, area, heart, east, lm, z, h0
        h0 = upsample(hc, k); hard = upsample(hard, k, 1); del hc
        m = {kk: upsample(m[kk].astype(np.float32), k, 1) for kk in KEEP}
        del x, y; gc.collect()
        x, y = mt.grid(N)
        land = h0 > 0
        h0 = h0 + np.where(land, 5 * nz(x * 160, y * 160, 3, 83) + 2.5 * nz(x * 420, y * 420, 2, 84), 0).astype(np.float32); del land
        mt.DROPS = N * N // 4
        print('eroding', flush=True)
        h1, flow = mt.erode(h0, hard, N); del flow, hard
        h1 = np.where(h0 <= 0, h0, np.maximum(h1, 1.0)).astype(np.float32); del h0
        rough = (6 * nz(x * 120, y * 120, 4, 80) + 14 * nz(x * 35, y * 35, 4, 81)).astype(np.float32)
        acc, filled = mt.trace_rivers(h1 + np.where(h1 > 0, rough, 0)); del rough
    gc.collect()
    print('rivers and paint', flush=True)
    area = acc * (1000.0 / N) ** 2; del acc
    water = (sstep(700, 2200, area) * (0.55 + 0.45 * sstep(2200, 20000, area)) * sstep(4.0, 1.5, filled)).astype(np.float32); del area, filled
    # the Long Melt itself, wide, in two channels round Icemouth's bar at the end
    ic = [c for c in cities if c[0] == 'Icemouth'][0]
    melt = MELT_LINE(cities)
    dmx, along = seg_dist(x, y, melt)
    water = np.maximum(water, np.exp(-(dmx / (0.0008 + 0.0016 * along)) ** 2)).astype(np.float32); del dmx, along
    bar = np.exp(-(((x - ic[1]) / 0.0035) ** 2 + ((y - ic[2]) / 0.0055) ** 2))
    side = np.exp(-(np.abs(np.hypot(x - ic[1], (y - ic[2]) * 0.65) - 0.0045) / 0.0012) ** 2) * sstep(ic[2] - 0.012, ic[2] - 0.004, y)
    water = np.maximum(water * (1 - bar), side) * (h1 > 0)
    h = np.where(water > 0.6, h1 - 6 * water, h1).astype(np.float32); del h1
    h = np.where(bar > 0.5, np.maximum(h, 4.0), h).astype(np.float32); del bar, side; gc.collect()
    ts = paint(x, y, h, m, water, cities)
    # the weather's climate classes (weather.js): 2 cold land like the Pale, 3 high ground like the Spine, 8 a cold sea
    realm = np.where(h > 0, np.where((h > 1000) | (m['range'] > 0.6), 3, 2), 8).astype(np.uint8)
    meta = dict(size_km=1000, region=REGION, name=R['name'], lat0=R['lat0'], lon0=R['lon0'], volcanoes=[], sink=[9, 9, 0.0001], gullet=[9, 9],
                hotWells=[9, 9], drownlands=[], seas=R['seas'], labels=R['labels'],
                towns=[[nm, round(cx, 4), round(cy, 4), r] for nm, cx, cy, r, _k, _c in cities], greyroot=[0, 0, 0, 0], rivers=river_line(ts[2][..., 0], melt))
    write(h, ts, meta, realm)
    # a quick picture to check the layout
    import cv2
    k2 = max(1, N // 1024); hh = mt.shrink(h, k2); t1, t2, t3 = [mt.shrink(t, k2) for t in ts]
    col = np.zeros(hh.shape + (3,), np.float32)
    base = np.where(hh[..., None] > 0, np.array([118, 128, 96]), np.array([30, 60, 90]) * (1 + np.clip(hh, -2000, 0)[..., None] / 4000))
    col[:] = base
    for c, rgb in ((t1[..., 0], (40, 70, 45)), (t1[..., 1], (150, 140, 80)), (t1[..., 2], (120, 112, 104)), (t1[..., 3], (70, 90, 70)), (t2[..., 0], (200, 190, 160)), (t2[..., 3], (150, 150, 128)), (t3[..., 2], (235, 240, 245)), (t3[..., 0], (40, 90, 140)), (t3[..., 3], (160, 70, 50))):
        col = col * (1 - c[..., None]) + np.array(rgb) * c[..., None]
    gy, gx = np.gradient(hh); col *= np.clip(1 + (-gx + gy) * 0.004, 0.5, 1.5)[..., None]
    cv2.imwrite('/tmp/region_preview.jpg', np.clip(col, 0, 255).astype(np.uint8)[..., ::-1])
    np.save('/tmp/region_h.npy', h)
    print('globe positions:', {nm: tuple(round(v, 3) for v in globe_pos(cx, cy)) for nm, cx, cy, r, _k, _c in cities})
