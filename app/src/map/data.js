import { repairRealmMask } from './realm-repair.cjs';
/* Reads the land data written by tools/make_terrain.py (map/terrain.js and map/terrain-hd.js): heights in
   metres and twelve masks for what covers the ground. Both are stored as zlib-compressed leftovers after
   predicting each value from its left, upper and upper-left neighbours; this undoes that. */
export const MASKS = ['forest', 'farm', 'rock', 'marsh', 'sand', 'volcanic', 'barrens', 'tundra', 'water', 'glow', 'ice', 'urban'];

async function inflate(b64) {
  const bin = atob(b64), raw = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
  const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

function unpredict(r, n, mod, out) {   // r: residuals, n×n; out gets the values
  const m = mod - 1;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x;
    let p = 0;
    if (y && x) p = out[i - 1] + out[i - n] - out[i - n - 1]; else if (x) p = out[i - 1]; else if (y) p = out[i - n];
    out[i] = (r[i] + p) & m;
  }
  return out;
}

export async function readLand(T) {
  const n = T.n, sn = T.sn;
  const hb = await inflate(T.heights);
  const q = unpredict(new Uint16Array(hb.buffer, hb.byteOffset, n * n), n, 65536, new Int32Array(n * n));
  const h = new Float32Array(n * n);
  for (let i = 0; i < n * n; i++) h[i] = q[i] * 0.2 - 6000;
  const mb = await inflate(T.splat), planes = [];
  for (let k = 0; k < 12; k++) planes.push(unpredict(mb.subarray(k * sn * sn, (k + 1) * sn * sn), sn, 256, new Uint8Array(sn * sn)));
  let realm = null, realmRepair = null;
  if (T.realm) {
    realm = unpredict(await inflate(T.realm), T.rn, 256, new Uint8Array(T.rn * T.rn));
    realmRepair = repairRealmMask(realm, T.rn, h, n);
  }
  return { n, h, sn, planes, at: sampler(h, n), realm, rn: T.rn, realmRepair };
}

export function sampler(h, n) {   // bilinear height in metres at map x, y (0..1)
  return (x, y) => {
    const fx = Math.min(Math.max(x * n - 0.5, 0), n - 1), fy = Math.min(Math.max(y * n - 0.5, 0), n - 1);
    const x0 = Math.floor(fx), y0 = Math.floor(fy), x1 = Math.min(x0 + 1, n - 1), y1 = Math.min(y0 + 1, n - 1), tx = fx - x0, ty = fy - y0;
    const a = h[y0 * n + x0], b = h[y0 * n + x1], c = h[y1 * n + x0], d = h[y1 * n + x1];
    return (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
  };
}
