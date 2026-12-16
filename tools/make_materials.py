"""Packs the hand-painted ground textures (made with Higgsfield in the Arcane / Seven Deadly Sins look) into the
map's material set: each is made seamless (blended with a copy shifted half a tile, so its edges meet its own
middle), scaled to 512 px, and given a painted height from its brightness for height-based blending.
Writes map/materials.js: the colour strip (layers stacked top to bottom) and the height strip, as JPEGs inside a script.
Run: python3 tools/make_materials.py <folder with grass.png tundra.png ...>"""
import os, sys
import numpy as np
from PIL import Image, ImageFilter

LAYERS = ['grass', 'tundra', 'field', 'canopy', 'rock', 'scree', 'snow', 'sand', 'volcanic', 'barrens', 'marsh']
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app', 'src', 'main', 'assets', 'map')
SIZE = 512

def seamless(a):
    n = a.shape[0]; u = (np.arange(n) + 0.5) / n
    w = (np.sin(np.pi * u)[:, None] ** 2 * np.sin(np.pi * u)[None, :] ** 2) ** 0.35
    rolled = np.roll(np.roll(a, n // 2, 0), n // 2, 1)
    out = a * w[..., None] + rolled * (1 - w[..., None])
    # blending two copies flattens contrast where they overlap; give it back
    m = out.mean(axis=(0, 1)); s0 = a.std(axis=(0, 1)); s1 = out.std(axis=(0, 1))
    return np.clip(m + (out - m) * (s0 / np.maximum(s1, 1e-3)) ** 0.6, 0, 1)

def main(src):
    cols, hts = [], []
    for name in LAYERS:
        a = np.asarray(Image.open(os.path.join(src, name + '.png')).convert('RGB'), np.float32) / 255
        a = seamless(a)
        im = Image.fromarray((a * 255 + 0.5).astype(np.uint8)).resize((SIZE, SIZE), Image.LANCZOS)
        cols.append(im)
        lum = np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(1.2)), np.float32)
        lo, hi = np.percentile(lum, 2), np.percentile(lum, 98)
        hts.append(Image.fromarray((np.clip((lum - lo) / max(hi - lo, 1), 0, 1) * 255).astype(np.uint8)))
    strip = Image.new('RGB', (SIZE, SIZE * len(LAYERS))); hstrip = Image.new('L', (SIZE, SIZE * len(LAYERS)))
    for i, (c, h) in enumerate(zip(cols, hts)): strip.paste(c, (0, i * SIZE)); hstrip.paste(h, (0, i * SIZE))
    strip.save(os.path.join(OUT, 'materials.jpg'), quality=90, optimize=False)
    hstrip.save(os.path.join(OUT, 'materials-h.jpg'), quality=88, optimize=False)
    # wrapped as a script, like the terrain: the app runs from local files, where a plain image can't be read back
    import base64
    b64 = lambda f: base64.b64encode(open(os.path.join(OUT, f), 'rb').read()).decode()
    open(os.path.join(OUT, 'materials.js'), 'w').write('window.MARROW_MATERIALS={c:"%s",h:"%s"};\n' % (b64('materials.jpg'), b64('materials-h.jpg')))
    for f in ('materials.jpg', 'materials-h.jpg'): os.remove(os.path.join(OUT, f))
    print('materials.js', round(os.path.getsize(os.path.join(OUT, 'materials.js')) / 1024), 'KB')

if __name__ == '__main__':
    main(sys.argv[1])
