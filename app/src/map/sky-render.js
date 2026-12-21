/* Drawing Marrow's sky (the model is in sky.js). The day sky is real light scattered by real air: blue overhead,
   white near the horizon, red and gold at the ends of the day, darkening to black space as you climb above the
   atmosphere. The night sky is the stars of the catalogue wheeling round the pole, the galaxy's long band, the
   Widow and the Ember in their phases, Marrowshine on their dark sides, and eclipses where the geometry puts them.
   The same stars and galaxy are drawn behind the globe, turned the same way, so climbing to orbit is seamless. */
import * as THREE from 'three';
import { makeStars, constellationStars, GALAXY, starColour, SKY } from './sky.js';

/* ---------------------------------------------------------------- the light of the sky (single scattering) */
const RP = 69911, HA = 90, HR = 7.6, HM = 1.2;              // km: Marrow's radius, the top of the air, the scale heights
const BR = [5.8e-3, 13.5e-3, 33.1e-3], BM = 12e-3, G = 0.8;   // per km: scattering by air and by haze (clean, pre-industrial air)
export const LUT_W = 32, LUT_H = 48;
const elevOf = v => -0.3 + (Math.PI / 2 + 0.3) * v * v;       // rows crowd toward the horizon, where the colour changes fastest
function hit(oy, dy, r) {   // a ray from (0, oy, 0) along a unit direction with vertical part dy, against a sphere at the origin
  const b = oy * dy, c = oy * oy - r * r, d = b * b - c;
  if (d < 0) return null; const s = Math.sqrt(d); return [-b - s, -b + s];
}
// the sky's radiance in every direction (as a table by height above the horizon and angle round from the light),
// for a light at elevation `lightElev`, seen from `altKm` above sea level. Values are linear, for a light of 1.
export function skyTable(lightElev, altKm, out = new Float32Array(LUT_W * LUT_H * 3)) {
  const oy = RP + Math.max(0.002, altKm), sy = Math.sin(lightElev), sx = Math.cos(lightElev);
  const NV = 12, NL = 5;
  for (let r = 0; r < LUT_H; r++) {
    const e = elevOf(r / (LUT_H - 1)), ce = Math.cos(e), se = Math.sin(e);
    for (let c = 0; c < LUT_W; c++) {
      const phi = Math.PI * c / (LUT_W - 1), vx = ce * Math.cos(phi), vz = ce * Math.sin(phi), vy = se;
      const mu = vx * sx + vy * sy, pr = 3 / (16 * Math.PI) * (1 + mu * mu);
      const pm = 3 / (8 * Math.PI) * ((1 - G * G) * (1 + mu * mu)) / ((2 + G * G) * Math.pow(1 + G * G - 2 * G * mu, 1.5));
      let t0 = 0, t1;
      const air = hit(oy, vy, RP + HA);
      if (!air || air[1] <= 0) { out.set([0, 0, 0], (r * LUT_W + c) * 3); continue; }
      t0 = Math.max(0, air[0]); t1 = air[1];
      const gnd = hit(oy, vy, RP); if (gnd && gnd[0] > 0) t1 = Math.min(t1, gnd[0]);
      // steps crowd toward the eye (where most of the light comes from on long, grazing paths), and each step's light
      // is integrated exactly over the step, so a horizon path a thousand kilometres long through Marrow's air still
      // comes out the right pale colour rather than red from too-coarse steps
      let Lr = 0, Lg = 0, Lb = 0, Tr = 1, Tg = 1, Tb = 1, tPrev = t0;
      for (let i = 0; i < NV; i++) {
        const f1 = (i + 1) / NV, tEnd = t0 + (t1 - t0) * f1 * f1, ds = tEnd - tPrev, t = (tPrev + tEnd) / 2; tPrev = tEnd;
        const px = vx * t, py = oy + vy * t, pz = vz * t;
        const ply = Math.hypot(px, py, pz), h = ply - RP, rR = Math.exp(-h / HR), rM = Math.exp(-h / HM);
        const eR = BR[0] * rR + BM * 1.1 * rM, eG = BR[1] * rR + BM * 1.1 * rM, eB = BR[2] * rR + BM * 1.1 * rM;
        const aR = Math.exp(-eR * ds), aG = Math.exp(-eG * ds), aB = Math.exp(-eB * ds);
        // toward the light: is this point in Marrow's shadow? if not, how much air lies between it and the light?
        const sb = (px * sx + py * sy), scc = ply * ply - RP * RP, sd = sb * sb - scc;
        if (!(sd > 0 && -sb - Math.sqrt(sd) > 0)) {
          const sc2 = ply * ply - (RP + HA) * (RP + HA), sd2 = sb * sb - sc2, tl = -sb + Math.sqrt(Math.max(0, sd2)), dl = tl / NL;
          let lR = 0, lM = 0;
          for (let j = 0; j < NL; j++) { const tt = (j + 0.5) * dl, hh = Math.hypot(px + sx * tt, py + sy * tt, pz) - RP; lR += Math.exp(-hh / HR) * dl; lM += Math.exp(-hh / HM) * dl; }
          const sun = k => Math.exp(-(BR[k] * lR + BM * 1.1 * lM));
          const sM = BM * rM * pm;
          Lr += (BR[0] * rR * pr + sM) * sun(0) * Tr * (1 - aR) / eR;
          Lg += (BR[1] * rR * pr + sM) * sun(1) * Tg * (1 - aG) / eG;
          Lb += (BR[2] * rR * pr + sM) * sun(2) * Tb * (1 - aB) / eB;
        }
        Tr *= aR; Tg *= aG; Tb *= aB;
      }
      out.set([Lr, Lg, Lb], (r * LUT_W + c) * 3);
    }
  }
  return out;
}
const lum = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
// how bright the whole sky is (the zenith), for the eye to adapt to
export function zenithLum(table) { const i = ((LUT_H - 1) * LUT_W) * 3; return lum(table[i], table[i + 1], table[i + 2]); }
// the sky's average brightness above the horizon, which is what the eye adapts to (at sunset the zenith darkens
// long before the bright west does)
export function skyLum(table) {
  let s = 0, n = 0;
  for (let r = 0; r < LUT_H; r++) { const e = elevOf(r / (LUT_H - 1)); if (e < 0) continue; const w = Math.cos(e); for (let c = 0; c < LUT_W; c++) { const i = (r * LUT_W + c) * 3; s += lum(table[i], table[i + 1], table[i + 2]) * w; n += w; } }
  return n ? s / n : 0;
}

/* ---------------------------------------------------------------- the galaxy band, painted once into a texture */
function hash3(x, y, z) { let h = Math.imul(x * 374761393 + y * 668265263 + z * 2147483647, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function vnoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const L = (a, b, t) => a + (b - a) * t, h = (a, b, c) => hash3(xi + a, yi + b, zi + c);
  return L(L(L(h(0, 0, 0), h(1, 0, 0), u), L(h(0, 1, 0), h(1, 1, 0), u), v), L(L(h(0, 0, 1), h(1, 0, 1), u), L(h(0, 1, 1), h(1, 1, 1), u), v), w);
}
function fbm(x, y, z, o = 5) { let a = 0.5, s = 0, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f, z * f); f *= 2.03; a *= 0.5; } return s; }
export function galaxyTexture(W = 512, H = 256) {
  const data = new Uint8Array(W * H * 4), P = GALAXY.pole, C = GALAXY.centre;
  for (let j = 0; j < H; j++) {
    const dec = (j + 0.5) / H * Math.PI - Math.PI / 2;
    for (let i = 0; i < W; i++) {
      const ra = (i + 0.5) / W * Math.PI * 2, d = [Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)];
      const sb = d[0] * P[0] + d[1] * P[1] + d[2] * P[2], b = Math.asin(Math.max(-1, Math.min(1, sb)));
      const toC = d[0] * C[0] + d[1] * C[1] + d[2] * C[2];
      const core = Math.exp(-Math.pow(Math.acos(Math.max(-1, Math.min(1, toC))) / 0.55, 2)) * Math.exp(-Math.pow(b / 0.16, 2));
      const width = 0.14 + 0.08 * core;
      const n = fbm(d[0] * 5 + 7, d[1] * 5, d[2] * 5), n2 = fbm(d[0] * 14, d[1] * 14 + 3, d[2] * 14, 4);
      let band = Math.exp(-Math.pow(b / width, 2)) * (0.55 + 0.9 * n) + core * 1.4;
      const dust = Math.exp(-Math.pow((b - 0.012 * Math.sin(ra * 3)) / 0.035, 2)) * Math.max(0, n2 * 1.6 - 0.55);   // the dark rift down its middle
      band = Math.max(0, band * (1 - Math.min(0.85, dust)) - 0.08);
      const warm = Math.min(1, core * 1.5);
      const k = (j * W + i) * 4;
      data[k] = Math.min(255, band * (150 + 60 * warm)); data[k + 1] = Math.min(255, band * (150 + 25 * warm)); data[k + 2] = Math.min(255, band * (175 - 25 * warm)); data[k + 3] = 255;
    }
  }
  const t = new THREE.DataTexture(data, W, H, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; t.needsUpdate = true;
  return t;
}

/* ---------------------------------------------------------------- the stars as points */
const starVS = `
attribute float aMag; attribute vec3 aCol;
uniform mat3 uRot; uniform float uLimit, uPx, uExt, uTime, uDip, uDist; uniform vec4 uMoonA, uMoonB;
varying vec3 vC; varying float vA;
float h1(float n){ return fract(sin(n)*43758.5453); }
void main(){
  vec3 d = uRot*position;
  float alt = d.y + uDip;                                   // above the horizon (which dips below level when you're high up)
  float air = 1.0/max(alt + 0.06, 0.06);                    // more air near the horizon: dimmer and redder there
  float mag = aMag + uExt*0.22*(air - 1.0);
  float b = pow(10.0, -0.4*(mag - uLimit));
  float tw = 1.0 + uExt*0.35*min(air*0.25, 1.0)*(h1(position.x*913.0 + floor(uTime*9.0)) - 0.5);   // twinkling, strongest low down
  vA = clamp(b*tw, 0.0, 1.0)*smoothstep(-0.01, 0.02, alt);
  // a moon in front hides it, lit side or dark
  if (dot(d, uMoonA.xyz) > uMoonA.w || dot(d, uMoonB.xyz) > uMoonB.w) vA = 0.0;
  vC = mix(aCol, aCol*vec3(1.0, 0.8, 0.6), clamp(uExt*(air - 1.0)*0.08, 0.0, 0.6));
  gl_PointSize = clamp(1.0 + 1.1*log2(1.0 + b*2.0), 1.0, 4.6)*uPx;
  vec4 p = projectionMatrix*viewMatrix*vec4(cameraPosition + d*uDist, 1.0);
  gl_Position = p.xyww;
  if (vA < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`;
const starFS = `varying vec3 vC; varying float vA;
void main(){ vec2 q = gl_PointCoord - 0.5; float r = length(q)*2.0; float a = smoothstep(1.0, 0.2, r)*vA; if (a < 0.003) discard; gl_FragColor = vec4(vC*a, 1.0); }`;
function starGeometry() {
  const stars = makeStars(), cons = constellationStars();
  cons.forEach(c => c.pts.forEach(p => stars.push({ d: p.d, mag: p.mag, bv: 0.2 + ((p.d[0] * 977) % 1 + 1) % 1 * 1.1 })));
  const pos = new Float32Array(stars.length * 3), mag = new Float32Array(stars.length), col = new Float32Array(stars.length * 3);
  stars.forEach((s, i) => { pos.set(s.d, i * 3); mag[i] = s.mag; col.set(starColour(s.bv), i * 3); });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aMag', new THREE.BufferAttribute(mag, 1)); g.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
  return { g, cons };
}
export function makeStarLayer({ dist = 500 } = {}) {
  const { g, cons } = starGeometry();
  const u = { uRot: { value: new THREE.Matrix3() }, uLimit: { value: 6 }, uPx: { value: 1 }, uExt: { value: 1 }, uTime: { value: 0 }, uDip: { value: 0 }, uDist: { value: dist }, uMoonA: { value: new THREE.Vector4(0, 0, 0, 2) }, uMoonB: { value: new THREE.Vector4(0, 0, 0, 2) } };
  const points = new THREE.Points(g, new THREE.ShaderMaterial({ vertexShader: starVS, fragmentShader: starFS, uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  points.frustumCulled = false; points.renderOrder = -0.5;
  // the star patterns' lines, shown when asked for
  const lp = []; cons.forEach(c => c.lines.forEach(([a, b]) => { lp.push(...c.pts[a].d, ...c.pts[b].d); }));
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
  const lu = { uRot: u.uRot, uDist: u.uDist, uA: { value: 0 }, uDip: u.uDip };
  const lines = new THREE.LineSegments(lg, new THREE.ShaderMaterial({
    vertexShader: `uniform mat3 uRot; uniform float uDist, uDip; varying float vUp; void main(){ vec3 d = uRot*position; vUp = d.y + uDip; vec4 p = projectionMatrix*viewMatrix*vec4(cameraPosition + d*uDist*0.999, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: `uniform float uA; varying float vUp; void main(){ gl_FragColor = vec4(vec3(0.85, 0.72, 0.45)*uA*0.55*smoothstep(-0.01, 0.03, vUp), 1.0); }`,
    uniforms: lu, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  lines.frustumCulled = false; lines.renderOrder = -0.4;
  const centres = cons.map(c => { const s = [0, 0, 0]; c.pts.forEach(p => { s[0] += p.d[0]; s[1] += p.d[1]; s[2] += p.d[2]; }); const l = Math.hypot(...s); return { c, d: new THREE.Vector3(s[0] / l, s[1] / l, s[2] / l) }; });
  return { points, lines, u, lu, centres, setRot(cols) { u.uRot.value.set(cols[0][0], cols[1][0], cols[2][0], cols[0][1], cols[1][1], cols[2][1], cols[0][2], cols[1][2], cols[2][2]); } };
}

/* ---------------------------------------------------------------- the sky dome over the 3D map */
const domeVS = `varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position, 1.0); gl_Position = p.xyww; }`;
const domeFS = `
uniform sampler2D uLutS, uLutM, uGal;
uniform mat3 uStarRot;
uniform vec3 uSunDir, uLightM, uWidow, uEmber, uTop, uHorizon, uSunCol;
uniform float uSunR, uWidowR, uEmberR, uSunVis, uMarrowW, uMarrowE, uGalVis, uSkyMix, uMoonOn, uExposure, uDay, uDip, uSpace, uWidowVis, uEmberVis;
uniform vec2 uWidowGeo, uEmberGeo;            // each moon's distance and radius, in Marrow radii
uniform float uStop;                          // how far the eye stops down for the sun filling the view
varying vec3 vD;
const float PI = 3.14159265;
vec3 tone(vec3 x){ return vec3(1.0) - exp(-x); }
vec2 lutUV(vec3 d, vec3 l){
  float e = asin(clamp(d.y, -1.0, 1.0));
  float v = sqrt(clamp((e + 0.3)/(PI*0.5 + 0.3), 0.0, 1.0));
  vec2 a = d.xz, b = l.xz; float la = length(a), lb = length(b);
  float phi = (la < 1e-4 || lb < 1e-4) ? 0.0 : acos(clamp(dot(a, b)/(la*lb), -1.0, 1.0));
  return vec2((phi/PI)*(31.0/32.0) + 0.5/32.0, v*(47.0/48.0) + 0.5/48.0);
}
float h3(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(h3(i), h3(i+vec3(1,0,0)), f.x), mix(h3(i+vec3(0,1,0)), h3(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i+vec3(0,0,1)), h3(i+vec3(1,0,1)), f.x), mix(h3(i+vec3(0,1,1)), h3(i+vec3(1,1,1)), f.x), f.y), f.z); }
// Marrow's shadow at a point in space (in Marrow radii, from the eye; Marrow's centre lies one radius straight down):
// 0 in full sun, 1 in the umbra, where only the light bent red through Marrow's air still reaches
float marrowShadow(vec3 p){
  vec3 q = p + vec3(0.0, 1.0, 0.0);
  float s = dot(q, -uSunDir);
  if (s <= 0.0) return 0.0;
  float h = length(q + uSunDir*s), um = 1.0 - s*uSunR, pen = 1.0 + s*uSunR;
  return 1.0 - smoothstep(um, pen, h);
}
// a moon: a lit sphere seen as a disc. The sun lights one side (the phase); Marrowshine lights the dark side faintly;
// where Marrow's shadow falls on it, it goes the dull red of light bent through Marrow's air (the shadow's curved
// edge creeps across the face as it would)
vec3 moon(vec3 d, vec3 back, vec3 m, float rad, vec2 geo, vec3 albedo, float shine, float vis, float seed, inout float cover){
  float dm = dot(d, m);
  if (vis <= 0.0 || dm < cos(rad*1.03)) return back;
  vec3 ax = normalize(cross(m, vec3(0.0, 1.0, 0.0001))), ay = cross(ax, m);
  vec2 q = vec2(dot(d, ax), dot(d, ay))/sin(rad);
  float r = length(q);
  vec3 n = normalize(-m*sqrt(max(1.0 - r*r, 0.0)) + ax*q.x + ay*q.y);
  vec3 tex = albedo*(0.78 + 0.22*n3(n*5.0 + seed) - 0.18*smoothstep(0.55, 0.7, n3(n*2.2 + seed*3.0)) + 0.08*n3(n*19.0 + seed));
  float lit = smoothstep(-0.03, 0.12, dot(n, uSunDir));
  float sh = marrowShadow(m*geo.x + n*geo.y);
  vec3 face = tex*lit*mix(vec3(1.0), vec3(0.62, 0.2, 0.08)*0.42, sh)*mix(0.95, 0.55, uDay) + tex*shine;
  float edge = smoothstep(1.0, 0.96, r)*vis;
  cover = max(cover, edge);
  return mix(back, face, edge);             // it hides what lies behind it: the sun, the galaxy, the stars
}
void main(){
  vec3 d = normalize(vD);
  vec3 sky = texture2D(uLutS, lutUV(d, uSunDir)).rgb*uSunVis;
  if (uMoonOn > 0.0) sky += texture2D(uLutM, lutUV(d, uLightM)).rgb;
  // the galaxy, behind the air
  vec3 q = d*uStarRot;                        // local to equatorial (the matrix's transpose)
  vec2 gu = vec2(atan(q.y, q.x)/(2.0*PI) + 0.5, asin(clamp(q.z, -1.0, 1.0))/PI + 0.5);
  vec3 gal = texture2D(uGal, gu).rgb*uGalVis*smoothstep(-0.02, 0.05, d.y + uDip);
  vec3 airglow = vec3(0.012, 0.016, 0.012)*(1.0 - uSpace)*exp(-max(d.y + uDip, 0.0)*6.0)*(1.0 - uDay);
  // what lies beyond the air: the galaxy and the sun's disc (darker at its edge); a moon can cover these
  float sd = dot(d, uSunDir), rs = acos(clamp(sd, -1.0, 1.0))/uSunR, up = smoothstep(-0.02, 0.01, uSunDir.y + uDip);
  float cover = 0.0;
  vec3 back = gal*0.12*(1.0 - uStop) + uSunCol*smoothstep(1.0, 0.92, rs)*(0.75 + 0.25*sqrt(max(0.0, 1.0 - rs*rs)))*mix(4.0, 0.9, uStop)*up;
  // the two moons: the Widow far and huge, the Ember nearer, so it passes in front of the Widow and the sun
  float mv = 1.0 - uSkyMix;
  back = moon(d, back, uWidow, uWidowR, uWidowGeo, vec3(0.86, 0.86, 0.84), uMarrowW, uWidowVis*mv, 1.0, cover);
  back = moon(d, back, uEmber, uEmberR, uEmberGeo, vec3(0.82, 0.40, 0.27), uMarrowE, uEmberVis*mv, 7.0, cover);
  // the air in front: its scattered light (pre-exposed in the tables), the glare round the sun, its own faint glow;
  // when a moon covers the sun whole, the corona shows round the dark disc
  vec3 col = back + (sky + airglow + uSunCol*(exp(-rs*0.35)*0.3 + exp(-rs*0.04)*0.05*(1.0 - uSpace))*uSunVis*up)*mix(1.0, 0.035, uStop);
  col += vec3(0.85, 0.9, 1.0)*(1.0 - smoothstep(0.0, 0.12, uSunVis))*exp(-max(rs - 1.0, 0.0)*0.7)*0.7*step(1.0, rs)*up;
  // overcast and fog: the clouds' own sky takes over
  col = mix(col, uTop, uSkyMix);
  // below the horizon (past the edge of the map) the sky meets the haze the land fades into: the world's surface,
  // which from high up lies well below level (the horizon dips on a world this size)
  // (from high up, past the map's edge, that's the far world itself: dark seas and uncharted land under a thin
  // blue skin of air, with the bright limb of the atmosphere along the horizon)
  vec3 far = sky + vec3(0.035, 0.05, 0.065)*(0.04 + 1.1*max(uSunDir.y, 0.0))*uSunVis*mix(1.0, 0.035, uStop);
  col = mix(col, mix(uHorizon, far, uSpace), smoothstep(0.0, -mix(0.06, 0.012, uSpace), d.y + uDip));
  gl_FragColor = vec4(col, 1.0);
}`;

export function makeSkyDome(U) {
  const tS = new THREE.DataTexture(new Uint8Array(LUT_W * LUT_H * 4), LUT_W, LUT_H, THREE.RGBAFormat);
  const tM = new THREE.DataTexture(new Uint8Array(LUT_W * LUT_H * 4), LUT_W, LUT_H, THREE.RGBAFormat);
  [tS, tM].forEach(t => { t.magFilter = t.minFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; });
  const gal = { value: null };
  const u = {
    uLutS: { value: tS }, uLutM: { value: tM }, uGal: gal, uStarRot: { value: new THREE.Matrix3() },
    uSunDir: U.uSunDir, uLightM: { value: new THREE.Vector3(0, 1, 0) }, uWidow: { value: new THREE.Vector3() }, uEmber: { value: new THREE.Vector3() },
    uTop: { value: new THREE.Color() }, uHorizon: U.uFogCol, uSunCol: { value: new THREE.Color(1, 0.97, 0.92) },
    uSunR: { value: 0.0047 }, uWidowR: { value: 0.017 }, uEmberR: { value: 0.0046 }, uSunVis: { value: 1 }, uWidowShadow: { value: 0 }, uEmberShadow: { value: 0 },
    uMarrowW: { value: 0 }, uMarrowE: { value: 0 }, uGalVis: { value: 0 }, uSkyMix: { value: 0 }, uMoonOn: { value: 0 }, uExposure: { value: 1 }, uDay: { value: 1 },
    uDip: { value: 0 }, uSpace: { value: 0 }, uWidowVis: { value: 1 }, uEmberVis: { value: 1 },
    uStop: { value: 0 }, uWidowGeo: { value: new THREE.Vector2(30.8, 0.537) }, uEmberGeo: { value: new THREE.Vector2(13.7, 0.0598) },
  };
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1000, 48, 24), new THREE.ShaderMaterial({ vertexShader: domeVS, fragmentShader: domeFS, uniforms: u, side: THREE.BackSide, depthWrite: false }));
  mesh.renderOrder = -1; mesh.frustumCulled = false;
  const stars = makeStarLayer();
  // the sky tables, recomputed only when the light has moved enough to show
  const fS = new Float32Array(LUT_W * LUT_H * 3), fM = new Float32Array(LUT_W * LUT_H * 3);
  const last = { se: 9, alt: -1, me: 9, mi: -1, t: 0 };
  const refT = skyTable(60 * Math.PI / 180, 0), REF = zenithLum(refT), REFAVG = skyLum(refT);
  const pack = (f, t, k) => { const a = t.image.data; for (let i = 0, j = 0; i < f.length; i += 3, j += 4) { a[j] = Math.min(255, (1 - Math.exp(-f[i] * k)) * 255); a[j + 1] = Math.min(255, (1 - Math.exp(-f[i + 1] * k)) * 255); a[j + 2] = Math.min(255, (1 - Math.exp(-f[i + 2] * k)) * 255); a[j + 3] = 255; } t.needsUpdate = true; };
  let galDone = false;
  /* st: skyAt() result; altKm: the eye's height; moon: { dir, illum } for the brightest moon (or null) */
  function update(st, altKm, opts = {}) {
    const se = Math.asin(Math.max(-1, Math.min(1, st.sun[1]))), now = performance.now();
    const throttle = last.alt < 0 ? 0 : opts.busy ? 220 : 120;   // a table costs a few milliseconds: at most a few a second, even while zooming
    // the eye adapts: daylight, twilight, moonlight and starlight are all shown readable but true to each other
    const moonIllum = opts.moonIllum || 0;
    if ((Math.abs(se - last.se) > 0.004 || Math.abs(altKm - last.alt) > Math.max(0.5, last.alt * 0.08)) && now - last.t > throttle) {
      skyTable(se, altKm, fS); last.se = se; last.alt = altKm; last.t = now; last.dirty = true;
    }
    if (last.dirty) last.avg = skyLum(fS);
    const rel = Math.max(0, (last.avg || 0) / REFAVG) * st.sunVisible + moonIllum * 0.55;
    const exposure = 1 / Math.pow(rel + 1 / 3000, 0.82);
    const k = 1.0 / REF;                                     // noon's zenith sits about at the display's mid blue
    if (last.dirty || Math.abs(exposure - (last.ex || 0)) > last.ex * 0.03) { pack(fS, u.uLutS.value, k * exposure * st.sunVisible); last.dirty = false; last.ex = exposure; }
    if (opts.moonDir && moonIllum > 0) {
      const me = Math.asin(Math.max(-1, Math.min(1, opts.moonDir[1])));
      if ((Math.abs(me - last.me) > 0.01 || Math.abs(moonIllum - last.mi) > last.mi * 0.05 || Math.abs(altKm - last.alt2) > Math.max(0.5, (last.alt2 || 0) * 0.1)) && now - (last.tm || 0) > throttle) {
        skyTable(me, altKm, fM); pack(fM, u.uLutM.value, k * exposure * moonIllum); last.me = me; last.mi = moonIllum; last.tm = now; last.alt2 = altKm;
      }
      u.uMoonOn.value = 1; u.uLightM.value.set(opts.moonDir[0], opts.moonDir[1], opts.moonDir[2]);
    } else u.uMoonOn.value = 0;
    u.uExposure.value = k * exposure;
    // zoomed in on the sun, the eye (like a lens) stops down for it: its disc, a moon's bite out of it, sunspots of
    // shadow, all readable, and the sky round it goes dark
    if (opts.view) {
      const { fwd, fov, aspect } = opts.view, half = Math.atan(Math.tan(fov / 2) * Math.min(1, aspect));
      const off = Math.acos(Math.max(-1, Math.min(1, fwd[0] * st.sun[0] + fwd[1] * st.sun[1] + fwd[2] * st.sun[2])));
      const frac = st.sunRadius / half, inView = 1 - Math.min(1, Math.max(0, (off - half) / (half * 0.6 + st.sunRadius)));
      u.uStop.value = Math.min(1, Math.max(0, (frac - 0.03) / 0.12)) * inView * (st.sun[1] + u.uDip.value > -0.01 ? 1 : 0);
    } else u.uStop.value = 0;
    u.uSunVis.value = st.sunVisible;
    u.uWidow.value.set(...st.widow); u.uEmber.value.set(...st.ember);
    u.uWidowR.value = st.widowRadius; u.uEmberR.value = st.emberRadius; u.uSunR.value = st.sunRadius;
    u.uWidowGeo.value.set(st.widowDist, SKY.widow.radius); u.uEmberGeo.value.set(st.emberDist, SKY.ember.radius);
    stars.u.uMoonA.value.set(...st.widow, st.widow[1] + u.uDip.value > -0.01 ? Math.cos(st.widowRadius) : 2);
    stars.u.uMoonB.value.set(...st.ember, st.ember[1] + u.uDip.value > -0.01 ? Math.cos(st.emberRadius) : 2);
    // Marrowshine: the dark side of each moon lit by Marrow's day side, brightest when the moon is new
    u.uMarrowW.value = 0.0009 * (1 + Math.cos(2 * Math.PI * st.widowPhase)) / 2; u.uMarrowE.value = 0.0025 * (1 + Math.cos(2 * Math.PI * st.emberPhase)) / 2;
    u.uWidowVis.value = Math.min(1, Math.max(0, (st.widow[1] + u.uDip.value + 0.02) / 0.03)); u.uEmberVis.value = Math.min(1, Math.max(0, (st.ember[1] + u.uDip.value + 0.02) / 0.03));
    // the air thins as you climb: by a hundred kilometres up the sky is black, the stars show in daylight, and the horizon has dropped below level
    const space = Math.min(1, Math.max(0, (altKm - 30) / 90));
    u.uSpace.value = space; u.uDay.value = Math.min(1, rel);
    u.uDip.value = Math.acos(Math.min(1, RP / (RP + Math.max(0, altKm))));
    // the sky's own brightness drowns the stars: by day all of them, under a full Widow all but the brightest few
    // hundred, and on a moonless night none (from space, none ever)
    const wash = Math.log10(1 + rel * (1 - space) / 2.5e-6);
    u.uGalVis.value = Math.max(space, Math.max(0, 1 - wash / 1.1));
    if (!galDone && u.uGalVis.value > 0) { gal.value = galaxyTexture(); galDone = true; }
    stars.setRot(st.starRot); u.uStarRot.value.copy(stars.u.uRot.value);
    stars.u.uLimit.value = 6.2 - 2.5 * wash;
    stars.u.uExt.value = 1 - space; stars.u.uDip.value = u.uDip.value; stars.u.uTime.value = opts.time || 0;
    stars.lu.uA.value = opts.patterns ? Math.max(0, Math.min(1, (stars.u.uLimit.value - 1) / 3)) : 0;
    return { exposure: k * exposure, rel, space };
  }
  return { mesh, stars, u, update };
}
