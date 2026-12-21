"""The globe's land-or-sea field (tools/make_world.py), worked out again on any small patch of latitudes and
longitudes, so a regional 3D map (tools/make_region.py) can put its coast exactly where the globe has it.

make_world.py runs top to bottom on the whole planet; this replays its first part (the noise, the continents, the
island arcs, the canon's open seas) on the given grid instead, with the same seed, so every random draw is the same.
field > 0 is land."""
import math, os
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
TH = 0.237      # make_world's land threshold (three tenths of the surface land), as it printed for the 4096 build

def field(lat_deg, lon_deg):
    src = open(os.path.join(HERE, 'make_world.py')).read()
    src = src.split('# land where the field clears')[0]
    src = src.replace("W = int(sys.argv[1]) if len(sys.argv) > 1 else 4096", "W = __W__")
    src = src.replace("H = W // 2", "H = __H__")
    src = src.replace("LON, LAT = np.meshgrid(lon, lat)", "LON, LAT = __LON__, __LAT__")
    src = src.replace("print(", "(lambda *a, **k: None)(")
    g = {'__name__': 'world_field_replay', '__file__': os.path.join(HERE, 'make_world.py'), '__W__': lat_deg.shape[1], '__H__': lat_deg.shape[0],
         '__LON__': np.radians(lon_deg), '__LAT__': np.radians(lat_deg)}
    exec(compile(src, 'make_world.py', 'exec'), g)
    return np.maximum(g['f_cont'] - TH, g['f_isl'] - TH - 0.18) - g['open_sea'] * 0.6

if __name__ == '__main__':
    la, lo = np.meshgrid(np.linspace(55.5, 52.5, 61), np.linspace(4.0, 9.0, 101), indexing='ij')
    f = field(la, lo)
    for r in range(0, 61, 3): print('%6.2f ' % la[r, 0] + ''.join('#' if v > 0 else '.' for v in f[r, ::3]))
