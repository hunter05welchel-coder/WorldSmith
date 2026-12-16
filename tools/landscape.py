"""Real landforms for Marrow, the way terrain is made for big games and for geoscience: landscape evolution.

FastScape (fastscapelib, open source; Braun & Willett 2013, used for game terrain by Cordonnier et al. 2016)
lifts the land and lets rivers cut into it by the stream-power law while soil creep rounds the hills, step after step,
until the whole map is a real drainage network: valleys inside valleys, ridges between them, hills everywhere.
Then the canon's big shapes are put back on top (mountain heights, the Pale plateau, the Vell's broad valley, the
coast), keeping only the carved detail smaller than about 10 km — so nothing in world/03 moves.

Region by region (world/03): the Heartlands are rolling farmland with river valleys (rounded hills, flat floodplains);
the Spine has high peaks and deep valleys; the Pale is a high plateau cut at its edges; the Warm Barrens are cracked
badlands (soft ground, sharp gullies); the Drownlands stay flat at the water's edge; the Ashward keeps its cones.
Hills are boosted to about twice natural relief so they read from the air (Hunter, 2026-12-15)."""
import numpy as np, time
from scipy.ndimage import gaussian_filter, minimum_filter, zoom
import fastscapelib as fs

K0, KD0, U0, STEPS, DT = 1e-5, 0.15, 5e-4, 150, 2e4     # erodibility, soil creep (m²/yr), uplift (m/yr), steps, years per step
GAIN_LOW, GAIN_MOUNT = 2.1, 1.5                           # how strongly the carved relief is kept (about 2x natural)


def evolve(mt, x, y, h0, hard, m, log=print):
    n = h0.shape[0]; dx = 1000e3 / n
    sea = h0 <= 0
    marsh = mt.sstep(0.3, 0.7, m['wD'])
    rng = np.random.default_rng(5)
    h = h0.astype(np.float64) + np.where(sea, 0, 25 * mt.nz(x * 60, y * 60, 4, 91) + rng.normal(0, 2, h0.shape))
    grid = fs.RasterGrid([n, n], [dx, dx], fs.NodeStatus.FIXED_VALUE)
    fg = fs.FlowGraph(grid, [fs.SingleFlowRouter(), fs.MSTSinkResolver()])
    fg.base_levels = np.flatnonzero(sea).astype(np.uint64)          # every river ends in the sea
    # soft ground erodes fast (the Barrens' badlands); volcanic rock and the marsh barely at all
    K = K0 * (0.35 + 0.65 * hard) * (1 + 2.0 * m['wB']) * (1 - 0.97 * marsh)
    spl = fs.SPLEroder(fg, np.where(sea, 0, K), 0.45, 1.0)
    heart = mt.band(x, 0.15, 0.56, 0.05) * mt.band(y, 0.40, 0.75, 0.05) * (1 - m['grey']) * (1 - m['ridge'])
    east = mt.band(x, 0.55, 0.80, 0.05) * mt.band(y, 0.47, 0.72, 0.05) * (1 - m['wB']) * (1 - m['ridge'])
    kd = KD0 * (1 + 2.0 * np.maximum(heart, east)) * (1 + 1.0 * m['grey']) * (1 - 0.7 * m['wB']) * (1 - 0.9 * marsh)  # creep rounds the farmland
    diff = fs.DiffusionADIEroder(grid, kd)
    U = U0 * (0.6 + 0.4 * np.clip(np.maximum(h0, 0) / 1500.0, 0, 2.0))
    U = np.where(sea, 0, U) * (1 - marsh)
    t0 = time.time()
    for s in range(STEPS):
        up = h + DT * U
        fg.update_routes(up)
        A = fg.accumulate(1.0)
        e1 = spl.erode(up, A, DT)
        e2 = diff.erode(up - e1, DT)
        h = np.where(sea, h0, up - e1 - e2)
        if s % 25 == 0: log(f'  landscape step {s}/{STEPS}, {time.time() - t0:.0f} s')
    fg.update_routes(h)
    return h, fg.accumulate(1.0), heart, east


def compose(mt, x, y, h0, h, area, heart, east, m):
    """The canon's big shapes, with the carved valleys and hills (smaller than ~10 km) laid into them."""
    n = h0.shape[0]; dx = 1000e3 / n
    sig = 10e3 / dx
    land0 = h0 > 0
    lp = lambda a: gaussian_filter(a, sig, mode='nearest')
    wl = np.maximum(lp(land0.astype(float)), 1e-3)
    macro = lp(np.where(land0, h0, 0)) / wl                   # averaged over land only, so the coast doesn't drag it down
    detail = np.where(land0, h - lp(np.where(land0, h, 0)) / wl, 0)
    mount = np.clip(m['ridge'] * 1.4, 0, 1)
    vary = 0.65 + 0.7 * mt.fbm(x * 7, y * 7, 3, 95)          # some stretches gentle, some hill country
    farm = np.maximum(heart, east)
    g = GAIN_LOW * vary * (1 - 0.1 * farm) * (1 + 0.25 * m['grey']) * (1 + 0.15 * m['pale']) * (1 + 0.5 * m['wB'])
    g = (g * (1 - mount) + GAIN_MOUNT * mount) * (1 - mt.sstep(0.3, 0.7, m['wD']))
    out = macro + g * detail
    # floodplains: where much water gathers the valley floor is flat silt, not more hills
    A = area / 1e6
    fp = mt.sstep(4000, 15000, A) * (1 - mount) * (1 - 0.7 * m['wB'])     # only along the big rivers
    floor = gaussian_filter(minimum_filter(out, int(2000 / dx) | 1), 1000 / dx)
    fpw = np.clip(gaussian_filter(fp, 1200 / dx) * 1.6, 0, 1)
    out = out + (np.minimum(out, floor + 8) - out) * fpw
    out = np.where(land0, np.maximum(out, 1.5 + 2 * mt.sstep(0, 3, m['din'])), h0)   # the coast stays where canon has it
    out = np.where(m['volcanic'] > 0.5, h0, out)                                   # the Ashward keeps its own cones
    return out.astype(np.float32)


def upsample(a, k, order=3):
    return zoom(a, k, order=order, mode='nearest', grid_mode=True).astype(np.float32)
