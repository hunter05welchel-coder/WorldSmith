/* Shader code shared by everything that shows the weather — the clouds themselves, their shadows on the land, the
   fog — so a cloud's shadow always falls exactly where the cloud is. */
import * as THREE from 'three';

// cloud heights, real metres above the sea (the map raises heights 2.6×, the same as the mountains, so the Spine's
// peaks stand up through the low cloud as they should)
export const CLOUD_M = { lowBase: 1100, lowTop: 2500, mid: 4800, high: 9500, towerBase: 2600, towerTop: 11500 };

/* a tiling noise texture: r a soft billow, g finer detail, b a second billow, a long streaks (for cirrus) */
export function makeWxNoise() {
  const N = 256, data = new Uint8Array(N * N * 4);
  const h = (x, y, s) => { let v = (x * 374761393 + y * 668265263 + s * 982451653) | 0; v = Math.imul(v ^ (v >>> 13), 1274126177); return ((v ^ (v >>> 16)) >>> 0) / 4294967296; };
  const vn = (x, y, p, s) => {   // value noise with period p, so it tiles
    const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const g = (a, b) => h(((i + a) % p + p) % p, ((j + b) % p + p) % p, s);
    return g(0, 0) * (1 - u) * (1 - v) + g(1, 0) * u * (1 - v) + g(0, 1) * (1 - u) * v + g(1, 1) * u * v;
  };
  const fbm = (x, y, oct, s, base) => { let a = 0, w = 0.5, t = 0, f = base; for (let o = 0; o < oct; o++) { a += w * vn(x * f, y * f, f, s + o); t += w; w *= 0.5; f *= 2; } return a / t; };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N, i = (y * N + x) * 4;
    const b1 = fbm(u, v, 5, 1, 4), b2 = fbm(u, v, 4, 9, 8), d = fbm(u, v, 4, 17, 16);
    const billow = 1 - Math.abs(fbm(u, v, 4, 25, 4) * 2 - 1);
    data[i] = Math.min(255, (b1 * 0.75 + billow * 0.25) * 255);
    data[i + 1] = d * 255; data[i + 2] = b2 * 255;
    data[i + 3] = fbm(u, v * 0.25, 4, 33, 8) * 255;   // stretched one way: streaks
  }
  // stretch to the full range so coverage thresholds mean the same thing everywhere
  for (let c = 0; c < 4; c++) { let lo = 255, hi = 0; for (let i = c; i < data.length; i += 4) { lo = Math.min(lo, data[i]); hi = Math.max(hi, data[i]); } for (let i = c; i < data.length; i += 4) data[i] = (data[i] - lo) * 255 / Math.max(1, hi - lo); }
  const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}
export function makeWxTex(n) {
  const t = new THREE.DataTexture(new Uint8Array(n * n * 4), n, n, THREE.RGBAFormat);
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true;
  return t;
}

/* the uniforms every weather-aware shader shares (added to the map's shared uniforms) */
export function wxUniforms() {
  return {
    uWxA: { value: null }, uWxB: { value: null }, uWxNoise: { value: null }, uWxOff: { value: new THREE.Vector2() }, uWxOn: { value: 1 },
    uWxFlash: { value: new THREE.Vector4(0, 0, 1, 0) }, uTide: { value: 0 }, uFloodSpill: { value: 0 },
    // the cloud pass: the scene's depth when clouds draw at low resolution, and a cheaper cloud light on weak phones
    uSceneDepth: { value: null }, uUseDepth: { value: 0 }, uCloudRes: { value: new THREE.Vector2(1, 1) }, uCheap: { value: 0 },
  };
}

export const WX_GLSL = `
uniform sampler2D uWxA, uWxB, uWxNoise; uniform vec2 uWxOff; uniform float uWxOn, uTide, uFloodSpill; uniform vec4 uWxFlash;
// the weather fields: a = (low, mid, high, storm towers), b = (rain, temperature, fog, ash); xz in km, map centred on 0
vec4 wxA(vec2 xz){ return texture2D(uWxA, xz/1000.0 + 0.5); }
vec4 wxB(vec2 xz){ return texture2D(uWxB, xz/1000.0 + 0.5); }
// cloud shapes ride the wind; finer octaves drop out where they'd be smaller than a pixel
float wxShape(vec2 xz, float scale, float seed, float px){
  vec2 q = (xz + uWxOff)/scale;
  // three scales that never line up, bent by a slow warp, so no pattern ever repeats across the map
  vec2 w = (texture2D(uWxNoise, q*0.067 + seed*0.31 + 0.27).rb - 0.5)*1.8;
  float n = texture2D(uWxNoise, q*0.31 + w*0.45 + seed).r*0.58 + texture2D(uWxNoise, q*0.83 + w + seed*1.3).b*0.42;
  float fine = smoothstep(scale*0.4, scale*0.1, px);
  n = mix(n, n*0.82 + texture2D(uWxNoise, q*2.9 + w*1.5 + seed*1.7).g*0.18, fine);
  return n;
}
// how much cloud of a layer there is at xz, from 0 (clear) to 1 (thick), with a soft edge
float wxCover(float cover, float n, float soft){ return smoothstep(1.0 - cover - soft, 1.0 - cover + soft, n*0.92 + 0.04); }
float wxLow(vec2 xz, float px){ return wxCover(wxA(xz).r, wxShape(xz, 30.0, 0.0, px), 0.1); }
float wxMid(vec2 xz, float px){ return wxCover(wxA(xz).g, wxShape(xz, 85.0, 0.37, px), 0.12); }
float wxTower(vec2 xz, float px){ float t = wxA(xz).a; return smoothstep(0.25, 0.6, t*(0.55 + 0.7*wxShape(xz, 14.0, 0.71, px))); }
// the clouds' shadow on the ground at world point p (y in world units), looking up towards the sun
float wxShadow(vec3 p, float unit){
  if (uWxOn < 0.5) return 1.0;
  float sy = max(uSunDir.y, 0.10);
  vec2 s = uSunDir.xz/sy;
  vec2 q1 = p.xz + s*(1700.0*unit - p.y), q2 = p.xz + s*(4800.0*unit - p.y), q3 = p.xz + s*(6000.0*unit - p.y);
  float px = 2.0;
  float sh = wxLow(q1, px)*0.62 + wxMid(q2, px)*0.28 + wxTower(q3, px)*0.75;
  return 1.0 - clamp(sh, 0.0, 0.82)*smoothstep(0.0, 0.12, uSunDir.y);
}
`;
