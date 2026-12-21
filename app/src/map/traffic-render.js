/* The travellers drawn on the map: small painted models built here in code (barges, ships, engine ships, wagons,
   coaches, riders, walkers, soldiers, husks, elk, greyhorn, rimewhales), lit by the same painted light as the land.
   Up close they are their real size; further out they keep a readable size on screen, so a caravan or a war-band
   can still be seen from high up, and past the whole-region view they fade away. Campfires burn where a party has
   stopped for the night, ships show lanterns after dark, and the Concord's engine ships trail smoke. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { SKY_GLSL, HEIGHT_GLSL, S } from './land.js';

/* ---------------------------------------------------------------- building the models (metres; +x is forward, +y up) */
const C = {
  tar: [0.22, 0.16, 0.12], wood: [0.50, 0.36, 0.22], plank: [0.62, 0.48, 0.32], sail: [0.92, 0.88, 0.78], canvas: [0.86, 0.80, 0.66],
  iron: [0.20, 0.21, 0.23], rust: [0.48, 0.20, 0.12], sack: [0.78, 0.66, 0.44], ox: [0.42, 0.30, 0.20], horse: [0.36, 0.24, 0.16],
  skin: [0.78, 0.58, 0.46], cloth: [0.55, 0.50, 0.44], steel: [0.62, 0.64, 0.68], elk: [0.46, 0.38, 0.30], antler: [0.80, 0.74, 0.62],
  horn: [0.62, 0.60, 0.56], greyhorn: [0.64, 0.62, 0.58], whale: [0.24, 0.30, 0.36], belly: [0.70, 0.72, 0.70], husk: [0.52, 0.56, 0.50], red: [0.62, 0.16, 0.12],
};
function shape(geo, col, tint = 0, at = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.scale(...scale); g.rotateX(rot[0]); g.rotateY(rot[1]); g.rotateZ(rot[2]); g.translate(...at);
  const n = g.attributes.position.count, cols = new Float32Array(n * 3), parts = new Float32Array(n);
  for (let i = 0; i < n; i++) { cols.set(col, i * 3); parts[i] = tint; }
  g.setAttribute('aCol', new THREE.BufferAttribute(cols, 3)); g.setAttribute('aPart', new THREE.BufferAttribute(parts, 1));
  ['uv', 'normal'].forEach(k => g.deleteAttribute(k));
  return g;
}
const box = (w, h, d, at, col, tint, rot) => shape(new THREE.BoxGeometry(w, h, d), col, tint, at, rot);
const cyl = (r0, r1, h, at, col, tint, rot, seg = 7) => shape(new THREE.CylinderGeometry(r0, r1, h, seg), col, tint, at, rot);
const ball = (r, at, col, tint, scale) => shape(new THREE.IcosahedronGeometry(r, 0), col, tint, at, [0, 0, 0], scale);
const cone = (r, h, at, col, tint, rot, seg = 6) => shape(new THREE.ConeGeometry(r, h, seg), col, tint, at, rot);
function merge(list) { const g = mergeGeometries(list); g.computeVertexNormals(); return g; }
function hull(len, beam, depth, col) {   // a boat hull: a long box with a pointed bow and a raised stern
  return [box(len * 0.78, depth, beam, [-len * 0.08, depth / 2, 0], col), cone(beam * 0.52, len * 0.3, [len * 0.45, depth / 2, 0], col, 0, [0, 0, -Math.PI / 2], 4),
    box(len * 0.16, depth * 0.7, beam * 0.92, [-len * 0.4, depth * 1.25, 0], col)];
}
function person(col, tint = 1, extra = []) {
  return [box(0.45, 0.9, 0.32, [0, 0.95, 0], col, tint), box(0.42, 0.75, 0.3, [0, 0.38, 0], C.cloth, 0), ball(0.16, [0, 1.58, 0], C.skin), ...extra];
}
function quadruped(len, high, col, head = [], legCol = col) {
  const b = len / 2;
  return [box(len, high * 0.42, high * 0.38, [0, high * 0.72, 0], col), box(len * 0.28, high * 0.26, high * 0.24, [b + len * 0.05, high * 0.98, 0], col, 0, [0, 0, 0.5]),
    ...[[b * 0.7, 1], [b * 0.7, -1], [-b * 0.7, 1], [-b * 0.7, -1]].map(([x, s]) => box(high * 0.1, high * 0.55, high * 0.1, [x, high * 0.28, s * high * 0.12], legCol)), ...head];
}
const MODELS = {
  barge: () => ({ len: 20, geo: merge([...hull(20, 4.6, 1.1, C.tar), box(9, 0.9, 3.6, [-0.5, 1.5, 0], C.sack), box(3, 1.6, 2.8, [-6.5, 1.9, 0], C.plank), box(0.15, 5, 0.15, [3.5, 3, 0], C.wood), box(0.1, 2.8, 2.6, [3.6, 3.4, 0], C.sail, 1)]) }),
  boat: () => ({ len: 9, geo: merge([...hull(9, 2.4, 0.8, C.wood), box(0.12, 5, 0.12, [0.8, 2.8, 0], C.wood), shape(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0.9, 0.9, 0, 0.9, 5.2, 0, -2.6, 1.0, 0, 0.9, 0.9, 0.02, -2.6, 1.0, 0.02, 0.9, 5.2, 0.02], 3)), C.sail, 1)]) }),
  sail: () => ({ len: 28, geo: merge([...hull(28, 7, 2.6, C.wood), box(20, 0.3, 6.2, [-1, 2.7, 0], C.plank), ...[[5, 15], [-5, 13]].map(([x, h]) => box(0.4, h, 0.4, [x, 2.6 + h / 2, 0], C.wood)),
    box(0.3, 7, 9, [5.3, 11, 0], C.sail, 1), box(0.3, 6, 8, [-4.7, 9.5, 0], C.sail, 1), box(0.2, 3, 4, [13, 4, 0], C.sail, 1, [0, 0, 0.6])]) }),
  warship: () => ({ len: 36, geo: merge([...hull(36, 9, 3.4, C.tar), box(26, 0.4, 8, [-1.5, 3.5, 0], C.plank), ...[[8, 20], [-2, 22], [-11, 16]].map(([x, h]) => box(0.5, h, 0.5, [x, 3.4 + h / 2, 0], C.wood)),
    box(0.3, 9, 11, [8.3, 15, 0], C.sail), box(0.3, 10, 12, [-1.7, 16, 0], C.sail), box(0.3, 7, 9, [-10.7, 12, 0], C.sail), box(0.1, 2.2, 3.4, [-2, 26.5, 1.8], C.red, 1), box(24, 0.8, 0.2, [-1, 2.4, 4.55], C.iron)]) }),
  engine: () => ({ len: 34, geo: merge([...hull(34, 8, 3.2, C.iron), box(24, 0.4, 7, [-2, 3.3, 0], C.plank), box(9, 3.2, 5.6, [-4, 5, 0], C.tar), cyl(1.1, 1.3, 7, [-1, 9.5, 0], C.rust, 1), box(0.35, 12, 0.35, [8, 9, 0], C.wood),
    cyl(2.2, 2.2, 0.6, [-6, 3, 4.1], C.wood, 0, [Math.PI / 2, 0, 0], 10), cyl(2.2, 2.2, 0.6, [-6, 3, -4.1], C.wood, 0, [Math.PI / 2, 0, 0], 10)]), funnel: [-1, 13.2, 0] }),
  wagon: () => ({ len: 10, geo: merge([box(4, 0.9, 1.9, [0, 1.2, 0], C.wood), shape(new THREE.CylinderGeometry(1.0, 1.0, 3.8, 8, 1, false, 0, Math.PI), C.canvas, 1, [0, 1.65, 0], [0, 0, Math.PI / 2]),
    ...[[1.4, 1], [1.4, -1], [-1.4, 1], [-1.4, -1]].map(([x, s]) => cyl(0.6, 0.6, 0.18, [x, 0.6, s * 1.0], C.tar, 0, [Math.PI / 2, 0, 0], 8)),
    ...quadruped(2.2, 1.5, C.ox).map(g => g.translate(4.3, 0, 0.55)), ...quadruped(2.2, 1.5, C.ox).map(g => g.translate(4.3, 0, -0.55))]) }),
  coach: () => ({ len: 12, geo: merge([box(3.4, 1.9, 1.8, [0, 1.9, 0], C.red, 1), box(3.6, 0.2, 2, [0, 2.95, 0], C.tar), ...[[1.2, 1], [1.2, -1], [-1.2, 1], [-1.2, -1]].map(([x, s]) => cyl(0.7, 0.7, 0.16, [x, 0.7, s * 0.95], C.tar, 0, [Math.PI / 2, 0, 0], 8)),
    ...[[4.4, 0.5], [4.4, -0.5], [7, 0.5], [7, -0.5]].flatMap(([x, z]) => quadruped(2.2, 1.6, C.horse).map(g => g.translate(x, 0, z)))]) }),
  rider: () => ({ len: 2.6, geo: merge([...quadruped(2.3, 1.6, C.horse), ...person(C.cloth).map(g => g.translate(-0.1, 1.1, 0))]) }),
  walker: () => ({ len: 0.6, geo: merge([...person(C.cloth), box(0.06, 1.7, 0.06, [0.25, 0.85, 0.2], C.wood)]) }),
  soldier: () => ({ len: 0.6, geo: merge([...person(C.steel, 1), box(0.05, 2.4, 0.05, [0.2, 1.2, 0.25], C.wood), box(0.12, 0.25, 0.05, [0.2, 2.45, 0.25], C.steel), box(0.08, 0.7, 0.5, [0.05, 1.0, -0.3], C.wood, 1)]) }),
  husk: () => ({ len: 0.6, geo: merge(person(C.husk, 0).map(g => g.rotateZ(-0.25))) }),
  elk: () => ({ len: 2.4, geo: merge(quadruped(2.4, 1.8, C.elk, [box(0.08, 0.6, 0.08, [1.45, 1.6, 0.18], C.antler, 0, [0.5, 0, 0]), box(0.08, 0.6, 0.08, [1.45, 1.6, -0.18], C.antler, 0, [-0.5, 0, 0]), box(0.5, 0.06, 0.06, [1.35, 1.85, 0.32], C.antler), box(0.5, 0.06, 0.06, [1.35, 1.85, -0.32], C.antler)])) }),
  greyhorn: () => ({ len: 1.3, geo: merge(quadruped(1.3, 0.9, C.greyhorn, [cone(0.05, 0.35, [0.72, 1.12, 0.07], C.horn, 0, [0, 0, -0.9]), cone(0.05, 0.35, [0.72, 1.12, -0.07], C.horn, 0, [0, 0, -0.9])])) }),
  whale: () => ({ len: 18, geo: merge([ball(1, [0, 0.2, 0], C.whale, 0, [9, 1.5, 2.4]), ball(1, [0, -0.6, 0], C.belly, 0, [7, 0.8, 1.8]), box(0.3, 0.12, 4.5, [-8.4, 0.3, 0], C.whale), box(1.6, 0.9, 0.2, [-1, 1.4, 0], C.whale, 0, [0, 0, -0.5])]) }),
};
const KIND = { wagons: 'wagon', coach: 'coach', riders: 'rider', walkers: 'walker', soldiers: 'soldier', husks: 'husk', barge: 'barge', sail: 'sail', engine: 'engine', boat: 'boat', warship: 'warship', elk: 'elk', greyhorn: 'greyhorn', whales: 'whale' };
const SPACING = { wagon: 13, coach: 12, rider: 4.5, walker: 1.6, soldier: 1.5, husk: 2, barge: 26, sail: 40, engine: 40, boat: 12, warship: 48, elk: 3.4, greyhorn: 2.2, whale: 26 };
const REL = { walker: 2.0, soldier: 2.0, husk: 2.0, rider: 1.5, elk: 2.0, greyhorn: 2.6, whale: 1.2 };   // people and animals stand out like pieces on a board
const WATER = new Set(['barge', 'sail', 'engine', 'boat', 'warship', 'whale']);
const BANNERS = { varrow: [0.30, 0.42, 0.70], concord: [0.70, 0.18, 0.12], wardens: [0.72, 0.86, 0.96], clans: [0.62, 0.48, 0.20], pale: [0.86, 0.88, 0.92] };
const CLOTHES = [[0.55, 0.48, 0.40], [0.42, 0.40, 0.36], [0.62, 0.56, 0.46], [0.40, 0.34, 0.28], [0.50, 0.30, 0.24], [0.36, 0.42, 0.40], [0.70, 0.66, 0.58]];

const modelVS = `
attribute vec3 aCol; attribute float aPart; attribute float aGround;
uniform sampler2D uH, uM1, uM2, uM3, uNoise; uniform float uUnit, uS, uKmPx;
varying vec3 vCol; varying vec3 vN; varying vec3 vW;
${HEIGHT_GLSL}
// the ground exactly as the land draws it here, fine tiles and fine relief included, so herds and patrols stand on it
float groundHere(vec2 xz){
  vec2 uv = xz/uS + 0.5; float wf; float hf = Hf(uv, wf); float h = mix(Hc(uv), hf, wf);
  if (h > 0.0) { float rough = roughAt(textureLod(uM1, uv, 0.0), textureLod(uM2, uv, 0.0), textureLod(uM3, uv, 0.0)); h += Hd(uv, uKmPx, rough*smoothstep(0.0, 8.0, h)); }
  return max(h, 0.0)*uUnit;
}
void main(){
  vec3 c = aCol;
#ifdef USE_INSTANCING_COLOR
  c = mix(c, instanceColor, aPart);
#endif
  mat4 m = modelMatrix*instanceMatrix;
  vec4 w = m*vec4(position, 1.0);
  if (aGround > 0.5) w.y += groundHere(vec2(instanceMatrix[3][0], instanceMatrix[3][2]));
  vN = normalize(mat3(m)*normal); vW = w.xyz; vCol = c;
  gl_Position = projectionMatrix*viewMatrix*w;
}`;
const modelFS = `
${SKY_GLSL}
uniform float uFade;
varying vec3 vCol; varying vec3 vN; varying vec3 vW;
void main(){
  vec3 n = normalize(vN);
  vec3 c = paint(vCol*1.08, n, 1.0, 1.0);
  c += vCol*0.06*(1.0 - uNight);                                  // painted models never go muddy
  gl_FragColor = vec4(haze(shoulder(c), vW), uFade);
}`;
const glowVS = `attribute float aSize; attribute vec3 aGlow; varying vec3 vG; uniform float uPx;
void main(){ vec4 mv = modelViewMatrix*vec4(position, 1.0); vG = aGlow; gl_PointSize = aSize*uPx/max(-mv.z, 0.001); gl_Position = projectionMatrix*mv; }`;
const glowFS = `varying vec3 vG; uniform float uFade; void main(){ float d = length(gl_PointCoord - 0.5)*2.0; float a = smoothstep(1.0, 0.0, d); gl_FragColor = vec4(vG*a*a*uFade, a*uFade); }`;
const smokeFS = `varying vec3 vG; uniform float uFade; void main(){ float d = length(gl_PointCoord - 0.5)*2.0; float a = smoothstep(1.0, 0.2, d)*0.55*uFade; gl_FragColor = vec4(vG, a); }`;

export function makeTrafficRender({ scene, U, groundAt, toWorld, landU = {}, lowPower = false }) {
  const kmPx = { value: 0.05 };
  const LU = {}; ['uH', 'uM1', 'uM2', 'uM3', 'uNoise', 'uUnit', 'uS', 'uPages', 'uPageTab', 'uTileInfo', 'uFineOn', 'uFullN'].forEach(k => { LU[k] = landU[k] || { value: k === 'uS' ? S : k === 'uUnit' ? 0.0026 : 0 }; });
  const group = new THREE.Group(); scene.add(group);
  const meshes = {}, MAXI = { wagon: 700, coach: 60, rider: 300, walker: 1600, soldier: 600, husk: 80, barge: 120, sail: 80, engine: 30, boat: 60, warship: 12, elk: 340, greyhorn: 320, whale: 40 };
  const fade = { value: 1 };
  Object.entries(MODELS).forEach(([k, make]) => {
    const md = make(), mat = new THREE.ShaderMaterial({ vertexShader: modelVS, fragmentShader: modelFS, uniforms: Object.assign({ uFade: fade, uKmPx: kmPx }, U, LU), transparent: false });
    const m = new THREE.InstancedMesh(md.geo, mat, Math.round(MAXI[k] * (lowPower ? 0.6 : 1)));
    m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(m.count * 3).fill(1), 3);
    md.geo.setAttribute('aGround', new THREE.InstancedBufferAttribute(new Float32Array(m.count), 1));
    m.frustumCulled = false; m.count = 0; m.userData = { len: md.len, funnel: md.funnel, cap: m.instanceMatrix.count };
    group.add(m); meshes[k] = m;
  });
  // campfires and lanterns, and the engine ships' smoke
  const NG = 600, gPos = new Float32Array(NG * 3), gSize = new Float32Array(NG), gCol = new Float32Array(NG * 3);
  const gGeo = new THREE.BufferGeometry(); gGeo.setAttribute('position', new THREE.BufferAttribute(gPos, 3)); gGeo.setAttribute('aSize', new THREE.BufferAttribute(gSize, 1)); gGeo.setAttribute('aGlow', new THREE.BufferAttribute(gCol, 3));
  const px = { value: 800 };
  const glows = new THREE.Points(gGeo, new THREE.ShaderMaterial({ vertexShader: glowVS, fragmentShader: glowFS, uniforms: { uPx: px, uFade: fade }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  glows.frustumCulled = false; group.add(glows);
  const NS = 240, sPos = new Float32Array(NS * 3), sSize = new Float32Array(NS), sCol = new Float32Array(NS * 3);
  const sGeo = new THREE.BufferGeometry(); sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3)); sGeo.setAttribute('aSize', new THREE.BufferAttribute(sSize, 1)); sGeo.setAttribute('aGlow', new THREE.BufferAttribute(sCol, 3));
  const smoke = new THREE.Points(sGeo, new THREE.ShaderMaterial({ vertexShader: glowVS, fragmentShader: smokeFS, uniforms: { uPx: px, uFade: fade }, transparent: true, depthWrite: false }));
  smoke.frustumCulled = false; group.add(smoke);

  // the routes as the map draws them, so travellers sit on the drawn road
  let paths = {};
  function setPaths(drawn, rivers, routes = []) {
    paths = {};
    // each drawn point also learns how far along the route's own line (as the world file gives it) it lies, so a
    // traveller the logic puts a third of the way to Lastlight is drawn a third of the way along the drawn road
    const project = (route, x, y) => {
      const q = route.pts; let tot = 0; const seg = []; for (let i = 1; i < q.length; i++) { const l = Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]); seg.push(l); tot += l; }
      let best = 0, bd = 1e9, acc = 0;
      for (let i = 1; i < q.length; i++) {
        const ax = q[i - 1][0], ay = q[i - 1][1], bx = q[i][0] - ax, by = q[i][1] - ay, l2 = bx * bx + by * by || 1;
        const t = Math.min(1, Math.max(0, ((x - ax) * bx + (y - ay) * by) / l2)), d = Math.hypot(ax + bx * t - x, ay + by * t - y);
        if (d < bd) { bd = d; best = (acc + seg[i - 1] * t) / (tot || 1); }
        acc += seg[i - 1];
      }
      return best;
    };
    const mk = (pts, route) => {
      const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
      const L = cum[cum.length - 1] || 1;
      let fr = cum.map(c => c / L);
      if (route) { let run = 0; fr = pts.map(p => (run = Math.max(run, project(route, p.x / S + 0.5, p.z / S + 0.5)))); const a = fr[0], b = fr[fr.length - 1] || 1; fr = fr.map(v => (v - a) / ((b - a) || 1)); }
      return { pts, cum, L, fr };
    };
    const byName = {}; routes.forEach(r => { byName[r.name] = r; });
    Object.entries(drawn).forEach(([name, pts]) => { if (pts.length > 1) paths[name] = mk(pts, byName[name]); });
    // barges keep to the Vell itself between Greyhallow and Vellmouth
    const vb = drawn['The Vell Barges'], vell = rivers && Object.keys(rivers).find(n => /vell/i.test(n));
    if (vb && vell) {
      const rv = rivers[vell], a = vb[0], b = vb[vb.length - 1];
      const near = p => rv.reduce((best, q, i) => (q.distanceTo(p) < rv[best].distanceTo(p) ? i : best), 0);
      let i0 = near(a), i1 = near(b); const seg = i0 <= i1 ? rv.slice(i0, i1 + 1) : rv.slice(i1, i0 + 1).reverse();
      if (seg.length > 3) paths['The Vell Barges'] = mk(seg.map(p => p.clone()), byName['The Vell Barges']);
    }
  }
  function distOf(path, f) {   // distance along a drawn path for a fraction of the route's own line
    const { fr, cum } = path; f = Math.min(1, Math.max(0, f));
    let lo = 0, hi = fr.length - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (fr[mid] < f) lo = mid; else hi = mid; }
    const t = (f - fr[lo]) / ((fr[hi] - fr[lo]) || 1); return cum[lo] + (cum[hi] - cum[lo]) * t;
  }
  function along(path, d) {   // a point and direction at distance d along a drawn path
    const { pts, cum, L } = path; d = Math.min(L, Math.max(0, d));
    let lo = 0, hi = cum.length - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (cum[mid] < d) lo = mid; else hi = mid; }
    const t = (d - cum[lo]) / ((cum[hi] - cum[lo]) || 1), a = pts[lo], b = pts[hi];
    return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, dx: b.x - a.x, dz: b.z - a.z };
  }

  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), SC = new THREE.Vector3(), E = new THREE.Euler(), COL = new THREE.Color();
  const placed = [];   // each party's centre this frame, for taps and following
  const hashF = (s, k) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h = Math.imul(h ^ k, 2246822519); return ((h >>> 0) % 10000) / 10000; };

  let quality = 0;
  function update(list, camera, target, opts) {
    const dist = camera.position.distanceTo(target), H = opts.pxHigh || 800, wpp = dist * 2 * Math.tan(camera.fov * Math.PI / 360) / H;
    fade.value = Math.min(1, Math.max(0, (130 - dist) / 40));   // from high up the travellers are too small to see, so they go
    group.visible = opts.on && fade.value > 0.01;
    Object.values(meshes).forEach(m => { m.count = 0; });
    placed.length = 0;
    if (!group.visible) { gGeo.setDrawRange(0, 0); sGeo.setDrawRange(0, 0); return placed; }
    px.value = H * 0.6; kmPx.value = Math.max(0.002, wpp * 3);
    // readable up close, never more than 8x true size, so they shrink as you climb
    const k = Math.min(8, Math.max(1, (lowPower ? 22 : 26) * wpp / 0.010)), time = opts.time || 0, abs = opts.abs || 0, night = U.uNight.value;
    let ng = 0, ns = 0;
    const put = (kind, x, y, z, yaw, tint, roll = 0, pitch = 0, ground = 0) => {
      const m = meshes[kind]; if (!m || m.count >= m.userData.cap) return;
      E.set(roll, yaw, pitch, 'YXZ'); Q.setFromEuler(E); SC.setScalar(k * (REL[kind] || 1) / 1000); V.set(x, y, z);
      M4.compose(V, Q, SC); m.setMatrixAt(m.count, M4); COL.setRGB(tint[0], tint[1], tint[2]); m.setColorAt(m.count, COL);
      m.geometry.attributes.aGround.array[m.count] = ground; m.count++;
    };
    const glow = (x, y, z, size, c) => { if (ng >= NG) return; gPos.set([x, y, z], ng * 3); gSize[ng] = size; gCol.set(c, ng * 3); ng++; };
    for (const t of list) {
      const kind = KIND[t.kind]; if (!kind) continue;
      const water = WATER.has(kind), sp = SPACING[kind] * k * (REL[kind] || 1) / 1000, n = Math.max(1, Math.ceil(Math.min(t.n || 1, kind === 'walker' ? 40 : 30) * (quality >= 3 && t.n > 6 ? 0.5 : 1)));   // lightest setting: big bands draw half their people
      const seedTint = t.banner ? BANNERS[t.banner] : t.cold ? [0.72, 0.86, 0.96] : null;
      const bob = t.moving ? Math.abs(Math.sin(abs * 26 * 60 * 1.7 + hashF(t.id, 1) * 6)) * 0.12 * k / 1000 : 0;
      let cx, cz, dx, dz, path = t.route && paths[t.route];
      const d0 = path ? distOf(path, t.f) : 0;
      if (path) { const a = along(path, d0); cx = a.x; cz = a.z; dx = a.dx * (t.dir || 1); dz = a.dz * (t.dir || 1); }
      else { const w = toWorld(t.x, t.y, 0); cx = w.x; cz = w.z; dx = Math.cos(t.hdg || 0); dz = Math.sin(t.hdg || 0); }
      const yaw = -Math.atan2(dz, dx), fl = Math.hypot(dx, dz) || 1, fx = dx / fl, fz = dz / fl, lx = -fz, lz = fx;
      if (t.side) { const o = t.side * (0.06 + 0.12 * t.f + 0.03 + 0.012 * k); cx += lx * o; cz += lz * o; }   // on the bank: the Vell widens from 300 yards at Greyhallow toward the sea
      const river = t.route === 'The Vell Barges';   // barges ride the river, which runs above sea level inland
      const lift = river ? 0.04 : path ? 0.05 : 0;   // the map paints its roads and rivers a little above the ground; travellers ride on them
      const onGround = !water && (!path || t.side) ? 1 : 0;   // off the roads (and on the riverbank) they stand on the land as it's drawn, worked out on the GPU
      const gy = (x, z) => onGround ? 0.002 : water && !river ? 0.0 : groundAt(x / S + 0.5, z / S + 0.5) + lift;
      const herd = kind === 'elk' || kind === 'greyhorn' || kind === 'whale';
      const formation = !path && !herd && n > 1;
      for (let i = 0; i < n; i++) {
        let x = cx, z = cz, yw = yaw;
        if (herd) {   // a loose herd round its centre, every animal facing roughly the way the herd is going
          const a = hashF(t.id, i) * 6.283, r = Math.sqrt(hashF(t.id, i + 50)) * Math.sqrt(n) * sp * 1.4;
          x += Math.cos(a) * r; z += Math.sin(a) * r; yw += (hashF(t.id, i + 90) - 0.5) * (t.moving ? 0.8 : 3);
        } else if (formation) {   // a war-band or crew standing in ranks
          const row = Math.floor(i / 4), col = i % 4 - 1.5; x += -fx * row * sp * 1.3 + lx * col * sp; z += -fz * row * sp * 1.3 + lz * col * sp;
        } else if (path && n > 1) {   // a column strung out behind its leader along the road
          const wide = kind === 'walker' || kind === 'soldier' ? 2 : 1, back = Math.floor(i / wide) * sp, a = along(path, d0 - (t.dir || 1) * back);
          x = a.x + lx * ((i % wide) - (wide - 1) / 2) * sp * 0.9; z = a.z + lz * ((i % wide) - (wide - 1) / 2) * sp * 0.9;
        }
        const tint = seedTint || (kind === 'walker' || kind === 'soldier' ? CLOTHES[Math.floor(hashF(t.id, i + 7) * CLOTHES.length)] : kind === 'barge' || kind === 'boat' || kind === 'sail' ? [0.9, 0.86, 0.76] : [0.6, 0.6, 0.6]);
        const y = gy(x, z);
        if (water) {   // boats ride the swell, even in the Stillness the sea keeps breathing
          const ph = hashF(t.id, 3) * 6.283, sw = (kind === 'whale' ? 0 : 0.35) * k / 1000;
          put(kind, x, y + Math.sin(time * 0.9 + ph) * sw - (kind === 'whale' ? 0.9 * k / 1000 : 0), z, yw, tint, Math.sin(time * 0.7 + ph) * 0.05, Math.sin(time * 0.53 + ph) * 0.03);
        } else put(kind, x, y + (i % 3 === 0 ? bob : bob * 0.6), z, yw, tint, 0, 0, onGround);
        if (herd && t.herders && i < t.herders) put('walker', x + lx * sp * 3, y, z + lz * sp * 3, yaw, CLOTHES[3], 0, 0, onGround);
      }
      // a fire where a party camps; a lantern on a boat at night
      if (t.camp && night > 0.3 && ng < NG) glow(cx + lx * sp * 1.2, groundAt(cx / S + 0.5, cz / S + 0.5) + (path ? 0.05 : 0.01) + 1.2 * k / 1000, cz + lz * sp * 1.2, 26 * k / 1000 + 0.03, [1.0, 0.55, 0.18]);
      if (water && kind !== 'whale' && night > 0.35) glow(cx, (river ? groundAt(cx / S + 0.5, cz / S + 0.5) + 0.04 : 0) + 6 * k / 1000, cz, 10 * k / 1000 + 0.012, [1.0, 0.78, 0.4]);
      if (kind === 'engine' && !lowPower) for (let j = 0; j < 6 && ns < NS; j++) {   // smoke streaming back off the funnel
        const age = ((time * 0.35 + j / 6 + hashF(t.id, 11)) % 1), f = meshes.engine.userData.funnel;
        const bx = cx + fx * f[0] * k / 1000 - fx * age * 26 * k / 1000, bz = cz + fz * f[0] * k / 1000 - fz * age * 26 * k / 1000;
        sPos.set([bx, (f[1] + age * 12) * k / 1000, bz], ns * 3); sSize[ns] = (4 + age * 10) * k / 1000; sCol.set([0.25 + age * 0.3, 0.24 + age * 0.3, 0.23 + age * 0.3], ns * 3); ns++;
      }
      placed.push({ t, x: cx, y: (onGround ? groundAt(cx / S + 0.5, cz / S + 0.5) : gy(cx, cz)) + 2 * k / 1000, z: cz });
    }
    Object.values(meshes).forEach(m => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; m.geometry.attributes.aGround.needsUpdate = true; });
    gGeo.attributes.position.needsUpdate = gGeo.attributes.aSize.needsUpdate = gGeo.attributes.aGlow.needsUpdate = true; gGeo.setDrawRange(0, ng);
    sGeo.attributes.position.needsUpdate = sGeo.attributes.aSize.needsUpdate = sGeo.attributes.aGlow.needsUpdate = true; sGeo.setDrawRange(0, ns);
    return placed;
  }
  function dispose() { scene.remove(group); Object.values(meshes).forEach(m => { m.geometry.dispose(); m.material.dispose(); }); gGeo.dispose(); sGeo.dispose(); glows.material.dispose(); smoke.material.dispose(); }
  // where a traveller is drawn (for the camera to look at it)
  function worldOf(t) { const path = t.route && paths[t.route]; if (!path) { const w = toWorld(t.x, t.y, 0); return [w.x, w.z]; } const a = along(path, distOf(path, t.f)); return [a.x, a.z]; }
  return { update, setPaths, dispose, group, placed, worldOf, setQuality(q) { quality = q; } };
}
