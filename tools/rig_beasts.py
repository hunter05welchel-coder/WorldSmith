"""Rigs each leviathan's 3D body for animation, the way creature riggers find a skeleton automatically:
the mesh is filled into voxels, thinned to its medial skeleton (skimage), and the longest path through the
skeleton becomes the spine, from tail to head (the head is the model's front, +z). Every vertex then learns:
how far along the spine it is (t: 0 tail, 1 head), how far out from the spine it sits compared with the body's
own thickness there (L: near 0 for the body, towards 1 for fins, flippers, tentacles and calves), which side it is
on, and the spine's side and up directions where it is attached — enough for the shader to send real swimming
waves down a curved body and to beat fins and flippers. Span, which stands, is rigged by its legs instead: each
vertex below the body knows which leg it belongs to and how far down it is.
Writes app/src/main/assets/map/beasts/<file>.rig.js. Run: python3 tools/rig_beasts.py   (trimesh, scikit-image, scipy)"""
import base64, io, json, os, re, struct, sys
import numpy as np
import trimesh
from scipy import ndimage
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra
from scipy.spatial import cKDTree
from skimage.morphology import skeletonize

DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app', 'src', 'main', 'assets', 'map', 'beasts')
STANDING = {'span'}
# the titans walk on four legs (the Kneeling Fields): where each one's legs end and its body starts, as a share of its height
WALKERS = {'hillback': 0.30, 'crownelk': 0.30, 'ruinbear': 0.30}
# which way each model's head lies (model coordinates; Rodin puts most heads toward +z)
HEAD = {'fork': (0, 1.0, 0.35), 'clutch': (0, 0.2, 1.0)}


def load(name):
    src = open(os.path.join(DIR, name + '.js')).read()
    glb = base64.b64decode(re.search(r'="([^"]+)"', src).group(1))
    sc = trimesh.load(io.BytesIO(glb), file_type='glb', process=False, force='scene')
    g = list(sc.geometry.values())[0]
    return np.asarray(g.vertices, np.float64), np.asarray(g.faces)


def voxels(v, f, res=110):
    lo, hi = v.min(0), v.max(0); size = (hi - lo).max()
    m = trimesh.Trimesh((v - lo) / size, f, process=False)
    vg = m.voxelized(1.0 / res)
    dense = vg.matrix.copy()
    dense = ndimage.binary_closing(dense, iterations=2)
    dense = ndimage.binary_fill_holes(dense)
    origin = vg.transform[:3, 3]; pitch = vg.pitch[0] if np.ndim(vg.pitch) else vg.pitch
    return dense, origin, pitch, lo, size


def skeleton_graph(dense):
    sk = skeletonize(dense)
    pts = np.argwhere(sk)
    idx = -np.ones(sk.shape, np.int64); idx[tuple(pts.T)] = np.arange(len(pts))
    rows, cols, w = [], [], []
    for d in [(a, b, c) for a in (-1, 0, 1) for b in (-1, 0, 1) for c in (-1, 0, 1) if (a, b, c) != (0, 0, 0)]:
        q = pts + d
        ok = np.all((q >= 0) & (q < sk.shape), axis=1)
        j = idx[tuple(q[ok].T)]; i = np.arange(len(pts))[ok]
        keep = j >= 0
        rows.append(i[keep]); cols.append(j[keep]); w.append(np.full(keep.sum(), np.sqrt(sum(x * x for x in d))))
    g = coo_matrix((np.concatenate(w), (np.concatenate(rows), np.concatenate(cols))), shape=(len(pts), len(pts))).tocsr()
    # keep the biggest connected piece
    from scipy.sparse.csgraph import connected_components
    n, lab = connected_components(g, directed=False)
    big = np.argmax(np.bincount(lab))
    return pts, g, lab == big


def spine(pts, g, keep, head_dir):
    """The head is the skeleton's end furthest toward the model's head; the tail is the end that lies furthest back
    from it and far along the body (so the flukes, not a front fin, and the tail tip of a coiled serpent)."""
    deg = np.diff(g.indptr)
    ends = np.flatnonzero(keep & (deg == 1))
    if len(ends) < 2: ends = np.flatnonzero(keep)
    head = int(ends[np.argmax(pts[ends] @ head_dir)])
    dh, pred = dijkstra(g, indices=head, return_predecessors=True)
    dh[~keep] = -1
    # the tail: an end both far from the head along the body and lying furthest away from the head's direction
    reach = dh[ends] / max(np.max(dh[ends]), 1e-6)
    back = -(pts[ends] - pts[head]) @ head_dir; back = back / max(np.max(back), 1e-6)
    tail = int(ends[np.argmax(0.35 * reach + 0.65 * back)])
    path = [tail]
    while path[-1] != head: path.append(int(pred[path[-1]]))
    p = pts[path].astype(np.float64)                         # tail first, head last
    # even spacing, then smoothing
    seg = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]
    s = np.linspace(0, seg[-1], 64)
    q = np.stack([np.interp(s, seg, p[:, k]) for k in range(3)], 1)
    for _ in range(6): q[1:-1] = (q[:-2] + 2 * q[1:-1] + q[2:]) / 4
    return q


def frames(q):
    T = np.gradient(q, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)
    up = np.array([0, 1.0, 0])
    U = up - (T @ up)[:, None] * T
    bad = np.linalg.norm(U, axis=1) < 0.2
    alt = np.array([1.0, 0, 0]); U[bad] = (alt - (T[bad] @ alt)[:, None] * T[bad])
    U /= np.linalg.norm(U, axis=1, keepdims=True)
    S = np.cross(T, U)
    return T, U, S


def rig_swimmer(name, v, f):
    dense, origin, pitch, lo, size = voxels(v, f)
    pts, g, keep = skeleton_graph(dense)
    # skeleton points in the mesh's own coordinates
    world = (pts + 0.5) * pitch + origin
    world = world * size + lo
    hd = np.array(HEAD.get(name, (0, 0, 1.0))); hd /= np.linalg.norm(hd)
    q = spine(world, g, keep, hd)
    T, U, S = frames(q)
    dense_s = np.linspace(0, 1, len(q))
    # each vertex: its nearest point on the spine
    fine_t = np.linspace(0, 1, 400)
    fq = np.stack([np.interp(fine_t, dense_s, q[:, k]) for k in range(3)], 1)
    tree = cKDTree(fq)
    dist, ii = tree.query(v)
    t = fine_t[ii]
    # the body's own thickness along the spine (the median distance of the vertices there), to find what sticks out
    bins = np.minimum((t * 40).astype(int), 39)
    R = np.array([np.median(dist[bins == k]) if np.any(bins == k) else np.nan for k in range(40)])
    R = np.where(np.isnan(R), np.nanmedian(R), R)
    R = ndimage.gaussian_filter1d(R, 2.0)
    r = R[bins]
    L = np.clip((dist / r - 1.25) / (2.6 - 1.25), 0, 1)
    L = L * L * (3 - 2 * L)
    k = np.minimum((t * (len(q) - 1)).round().astype(int), len(q) - 1)
    Sv, Uv = S[k], U[k]
    lat = np.clip(((v - fq[ii]) * Sv).sum(1) / (2.0 * r), -1, 1)
    return dict(t=t, L=L, lat=lat, s=np.zeros_like(t), S=Sv, U=Uv, leg=np.zeros(len(v)), spine=q)


def rig_stander(name, v, f):
    lo, hi = v.min(0), v.max(0)
    hgt = (v[:, 1] - lo[1]) / (hi[1] - lo[1])
    body = 0.70                                           # above this the body; below, the legs
    dense, origin, pitch, vlo, size = voxels(v, f)
    pts, g, keep = skeleton_graph(dense)
    world = ((pts + 0.5) * pitch + origin) * size + vlo
    sy = (world[:, 1] - lo[1]) / (hi[1] - lo[1])
    low = keep & (sy < body - 0.05)
    # the legs: separate pieces of the skeleton below the body
    sub = np.flatnonzero(low)
    from scipy.sparse.csgraph import connected_components
    n, lab = connected_components(g[sub][:, sub], directed=False)
    sizes = np.bincount(lab)
    legs = [k for k in np.argsort(-sizes) if sizes[k] > 8][:8]
    leg_pts = [world[sub[lab == k]] for k in legs]
    leg_id = np.zeros(len(v)); s = np.zeros(len(v))
    lowv = hgt < body
    if leg_pts:
        trees = [cKDTree(p) for p in leg_pts]
        d = np.stack([tr.query(v[lowv])[0] for tr in trees], 1)
        leg_id[lowv] = np.argmin(d, 1) + 1
        s[lowv] = 1 - hgt[lowv] / body                    # 0 at the hip, 1 at the foot
    t = hgt
    S = np.tile([1.0, 0, 0], (len(v), 1)); U = np.tile([0, 0, 1.0], (len(v), 1))
    print('  legs found:', len(leg_pts))
    return dict(t=t, L=(hgt < body).astype(float) * s, lat=np.zeros(len(v)), s=s, S=S, U=U, leg=leg_id, spine=np.zeros((2, 3)))


def rig_walker(name, v, f):
    """A titan on four legs, head toward +z: every vertex below the belly belongs to the nearest of four legs (found by
    clustering the low part of the mesh seen from above), numbered for a walking gait in the lateral sequence —
    1 left hind, 2 left fore, 3 right hind, 4 right fore — with how far down the leg it is (0 hip, 1 foot)."""
    lo, hi = v.min(0), v.max(0)
    hgt = (v[:, 1] - lo[1]) / (hi[1] - lo[1])
    body = WALKERS[name]
    low = hgt < body
    q = v[low][:, [0, 2]]
    xc, zc = np.median(q[:, 0]), np.median(q[:, 1])
    cen = np.array([[q[(q[:, 0] < xc) & (q[:, 1] < zc)].mean(0)], [q[(q[:, 0] < xc) & (q[:, 1] >= zc)].mean(0)],
                    [q[(q[:, 0] >= xc) & (q[:, 1] < zc)].mean(0)], [q[(q[:, 0] >= xc) & (q[:, 1] >= zc)].mean(0)]])[:, 0]
    for _ in range(12):   # k-means, from the four quarters (x < 0 is the beast's left when it faces +z... either side works)
        lab = np.argmin(((q[:, None, :] - cen[None]) ** 2).sum(-1), 1)
        cen = np.array([q[lab == k].mean(0) if (lab == k).any() else cen[k] for k in range(4)])
    # number them: hind (smaller z) before fore, left (larger x when facing +z) before right
    order = sorted(range(4), key=lambda k: (-cen[k, 0] > -np.median(cen[:, 0]), cen[k, 1] > np.median(cen[:, 1])))
    ids = np.zeros(4, int)
    for rank, k in enumerate(order): ids[k] = rank + 1
    leg = np.zeros(len(v)); leg[low] = ids[lab]
    s = np.where(low, 1 - hgt / body, 0.0)
    t = (v[:, 2] - lo[2]) / (hi[2] - lo[2])
    S = np.tile([1.0, 0, 0], (len(v), 1)); U = np.tile([0, 1.0, 0], (len(v), 1))
    print('  leg centres (x, z):', np.round(cen, 3).tolist(), 'ids', ids.tolist())
    return dict(t=t, L=s, lat=np.zeros(len(v)), s=s, S=S, U=U, leg=leg, spine=np.zeros((2, 3)))


def pack(r):
    u8 = lambda a: np.clip(np.round(a * 255), 0, 255).astype(np.uint8)
    s8 = lambda a: np.clip(np.round(a * 127), -127, 127).astype(np.int8)
    A = np.stack([u8(r['t']), u8(r['L']), u8(r['lat'] * 0.5 + 0.5), u8(r['s'])], 1)
    B = np.concatenate([s8(r['S']), np.clip(r['leg'], 0, 127).astype(np.int8)[:, None]], 1)
    C = np.concatenate([s8(r['U']), np.zeros((len(r['t']), 1), np.int8)], 1)
    b64 = lambda a: base64.b64encode(a.tobytes()).decode()
    return dict(n=len(r['t']), a=b64(A), b=b64(B), c=b64(C))


def main(names):
    for name in names:
        v, f = load(name)
        r = rig_walker(name, v, f) if name in WALKERS else rig_stander(name, v, f) if name in STANDING else rig_swimmer(name, v, f)
        data = pack(r)
        open(os.path.join(DIR, name + '.rig.js'), 'w').write('(window.MARROW_RIGS=window.MARROW_RIGS||{})["%s"]=%s;\n' % (name, json.dumps(data, separators=(',', ':'))))
        print(name, len(v), 'vertices; limbs', round(float((r['L'] > 0.5).mean()) * 100), '%', 'rig', round(os.path.getsize(os.path.join(DIR, name + '.rig.js')) / 1024), 'KB', flush=True)
        np.save(f'/tmp/rig_{name}.npy', np.c_[v, r['t'], r['L'], r['leg']])


if __name__ == '__main__':
    main(sys.argv[1:] or sorted(n[:-3] for n in os.listdir(DIR) if n.endswith('.js') and not n.endswith('.rig.js')))
