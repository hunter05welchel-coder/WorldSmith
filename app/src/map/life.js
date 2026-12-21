/* The leviathans' lives: how each body moves, and a mind that chooses what to do next.
   Nothing is scripted (Hunter, 2026-12-15: nothing in this world is limited): each leviathan weighs everything it
   could do — from its own nature in canon and its temper in 08 > Named Beasts (Bold, Kind, Rash) — against what it
   has just done and the hour and weather, and picks, the way game creatures are given minds (utility AI). Whatever
   it picks blends in and out of its swimming, so nothing jumps.
   The bodies are rigged by tools/rig_beasts.py: every vertex knows where it sits along the spine and how far out it is,
   so a real swimming wave runs down a curved body, fins and flippers beat on their own, and legs step. */
import * as THREE from 'three';

// how each body swims: kind 0 whale (beats up and down), 1 fish (sweeps side to side), 2 serpent (the whole body),
// 3 stander (steps), 4 turtle (strokes with its flippers). freq: beats a second at ease. waveK: waves along the body.
export const BODY = {
  Haven: { kind: 0, waveK: 0.55, freq: 0.10, swim: 0.05, limb: 0.35, limbFreq: 0.08 },
  Fork: { kind: 2, waveK: 1.3, freq: 0.12, swim: 0.05, limb: 0.2, limbFreq: 0.3, coil: 0.25 },
  Brand: { kind: 0, waveK: 0.5, freq: 0.07, swim: 0.04, limb: 0.25, limbFreq: 0.06 },
  Clutch: { kind: 0, waveK: 0.5, freq: 0.08, swim: 0.02, limb: 0.9, limbFreq: 0.18 },
  Drowse: { kind: 0, waveK: 0.4, freq: 0.035, swim: 0.012, limb: 0.1, limbFreq: 0.04, breath: 1.0 },
  Fester: { kind: 0, waveK: 0.4, freq: 0.05, swim: 0.015, limb: 0.05, limbFreq: 0.05 },
  Kith: { kind: 0, waveK: 0.6, freq: 0.14, swim: 0.06, limb: 0.5, limbFreq: 0.16 },
  Rush: { kind: 1, waveK: 0.9, freq: 0.45, swim: 0.07, limb: 0.2, limbFreq: 0.45 },
  Yore: { kind: 4, waveK: 0, freq: 0.05, swim: 0.5, limb: 0.6, limbFreq: 0.06 },
  Span: { kind: 3, waveK: 0, freq: 0.02, swim: 0, limb: 0, limbFreq: 0 },
};
// temper from 08 > Named Beasts (Loyal is 10 for all of them, to their being)
const TEMPER = {
  Haven: [4, 10, 2], Fork: [9, 2, 9], Brand: [7, 4, 5], Clutch: [6, 5, 6], Drowse: [2, 6, 1],
  Fester: [5, 2, 4], Kith: [7, 5, 6], Rush: [8, 3, 10], Yore: [3, 6, 1], Span: [5, 4, 1],
};

const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hold = k => ss(0, 0.18, k) * ss(1, 0.82, k);          // in, hold, out
const bell = k => Math.sin(Math.PI * Math.min(1, Math.max(0, k)));

/* Everything a leviathan might do. w(T, c): how much it wants to, from temper T = {bold, kind, rash} (0..1) and context
   c = {night, storm}. dur: seconds. cd: seconds before it wants the same again. apply(k, s, P): what it does to the
   body at progress k (0..1). fx: events it sets off. */
const ACTS = {
  cruise: { dur: [18, 40], cd: 0, w: () => 1.0, apply: () => {} },
  rest: { dur: [20, 45], cd: 30, w: (T, c) => (1.1 - T.rash) * (c.night ? 1.6 : 1), apply: (k, s, P) => { const e = hold(k); P.speed *= 1 - 0.6 * e; P.swim *= 1 - 0.5 * e; } },
  turn: { dur: [10, 18], cd: 25, w: T => 0.25 + 0.6 * T.rash, on: (s, r) => { s.a = (r() < 0.5 ? -1 : 1) * (0.25 + 0.6 * r()); },
    apply: (k, s, P) => { P.yawTo += s.a * ss(0, 1, k) * 0.02; P.speed *= 1 + 0.3 * bell(k); P.head += s.a * 0.6 * bell(k); } },
  look: { dur: [6, 12], cd: 20, w: () => 0.5, on: (s, r) => { s.a = r() < 0.5 ? -1 : 1; s.u = r() * 0.6 - 0.1; },
    apply: (k, s, P) => { const e = bell(k); P.head += s.a * 0.9 * e; P.headUp += s.u * e; } },
  roll: { dur: [10, 16], cd: 40, w: T => 0.15 + 0.5 * T.kind, on: (s, r) => { s.a = r() < 0.5 ? -1 : 1; },
    apply: (k, s, P) => { P.roll += s.a * 1.15 * bell(k); P.limb *= 1 + bell(k); }, fx: [[0.5, 'splash', 'side']] },
  spout: { dur: [5, 8], cd: 22, w: () => 0.55, apply: (k, s, P) => { P.headUp += 0.15 * bell(k); }, fx: [[0.25, 'spout', 'blowhole']] },
  dive: { dur: [28, 50], cd: 70, w: T => 0.2 + 0.4 * (1 - T.bold),
    apply: (k, s, P) => { const e = hold(k); P.dy -= 0.42 * e; P.pitch -= 0.18 * (bell(k * 2) - bell(k * 2 - 1)); P.speed *= 1 + 0.3 * e; }, fx: [[0.06, 'splash', 'tail'], [0.95, 'spout', 'blowhole']] },
  tailslap: { dur: [6, 9], cd: 45, w: T => 0.1 + 0.5 * T.bold, apply: (k, s, P) => { P.pitch -= 0.28 * bell(k); P.dy -= 0.05 * bell(k); }, fx: [[0.55, 'splash', 'tail']] },
  breach: { dur: [7, 10], cd: 120, w: T => 0.05 + 0.5 * T.bold * (0.3 + T.rash),
    apply: (k, s, P) => { const up = k < 0.45 ? ss(0, 0.45, k) : 1 - ss(0.45, 0.9, k); P.dy += 0.55 * up; P.pitch += 0.6 * (bell(k * 1.6) - 0.6 * bell((k - 0.55) * 2.2)); P.roll += 0.4 * bell(k); P.speed *= 1.8; },
    fx: [[0.05, 'splash', 'body'], [0.88, 'splash', 'body'], [0.92, 'splash', 'body']] },
  shed: { dur: [8, 14], cd: 35, w: T => 0.2 + 0.4 * T.kind, apply: () => {}, fx: [[0.2, 'petals', 'back'], [0.5, 'petals', 'back'], [0.8, 'petals', 'back']] },
  // Fork
  coil: { dur: [12, 22], cd: 25, w: T => 0.3 + 0.5 * T.rash, apply: (k, s, P) => { const e = hold(k); P.coil *= 1 + 2.2 * e; P.swim *= 1 + 0.8 * e; P.speed *= 1 + 0.7 * e; } },
  strike: { dur: [4, 8], cd: 8, w: (T, c) => (0.2 + 0.8 * T.bold * T.rash) * (c.storm ? 1.6 : 0.4), apply: (k, s, P) => { P.headUp += 0.35 * bell(k); P.shiver += bell(k); }, fx: [[0.3, 'bolt', 'head'], [0.55, 'bolt', 'body'], [0.75, 'bolt', 'head']] },
  rise: { dur: [20, 35], cd: 60, w: T => 0.15 + 0.4 * T.bold, apply: (k, s, P) => { P.dy += 1.8 * hold(k); P.pitch += 0.2 * (bell(k * 2) - bell(k * 2 - 1)); P.speed *= 1.4; } },
  plunge: { dur: [20, 35], cd: 60, w: T => 0.1 + 0.3 * T.rash, apply: (k, s, P) => { P.dy -= 2.2 * hold(k); P.pitch -= 0.25 * (bell(k * 2) - bell(k * 2 - 1)); } },
  lash: { dur: [5, 9], cd: 18, w: T => 0.2 + 0.6 * T.rash, apply: (k, s, P) => { P.swim *= 1 + 2.0 * bell(k); P.speed *= 1 + 2.5 * bell(k); }, fx: [[0.5, 'bolt', 'tail']] },
  // Brand
  steam: { dur: [9, 15], cd: 30, w: T => 0.3 + 0.4 * T.bold, apply: (k, s, P) => { P.glow += hold(k); P.shiver += 0.4 * hold(k); }, fx: [[0.1, 'steam', 'back'], [0.3, 'steam', 'back'], [0.5, 'steam', 'back'], [0.7, 'steam', 'back']] },
  sink: { dur: [25, 45], cd: 80, w: T => 0.15 + 0.3 * (1 - T.bold), apply: (k, s, P) => { P.dy -= 0.5 * hold(k); }, fx: [[0.1, 'steam', 'back'], [0.9, 'steam', 'back']] },
  surge: { dur: [8, 14], cd: 40, w: T => 0.15 + 0.4 * T.rash, apply: (k, s, P) => { P.speed *= 1 + 1.6 * hold(k); P.swim *= 1 + 0.8 * hold(k); }, fx: [[0.3, 'steam', 'head'], [0.6, 'splash', 'head']] },
  rumble: { dur: [5, 9], cd: 25, w: () => 0.35, apply: (k, s, P) => { P.shiver += 1.5 * bell(k); P.glow += 0.6 * bell(k); }, fx: [[0.5, 'steam', 'back']] },
  // Clutch
  tentacles: { dur: [10, 18], cd: 20, w: () => 0.6, apply: (k, s, P) => { P.limb *= 1 + 1.6 * hold(k); } },
  spawn: { dur: [8, 12], cd: 45, w: T => 0.2 + 0.3 * T.rash, apply: (k, s, P) => { P.shiver += 0.5 * bell(k); }, fx: [[0.3, 'splash', 'back'], [0.6, 'splash', 'side']] },
  // Drowse
  breathe: { dur: [10, 16], cd: 25, w: () => 0.7, apply: (k, s, P) => { P.breath += 3.5 * bell(k); P.headUp += 0.05 * bell(k); }, fx: [[0.45, 'mist', 'blowhole']] },
  dream: { dur: [12, 20], cd: 30, w: () => 0.6, apply: () => {}, fx: [[0.1, 'mist', 'back'], [0.35, 'mist', 'back'], [0.6, 'mist', 'back'], [0.85, 'mist', 'back']] },
  stir: { dur: [12, 18], cd: 60, w: () => 0.25, on: (s, r) => { s.a = r() < 0.5 ? -1 : 1; }, apply: (k, s, P) => { P.roll += s.a * 0.25 * bell(k); P.limb *= 1 + 2 * bell(k); } },
  // Fester
  gasburst: { dur: [6, 10], cd: 25, w: () => 0.55, apply: (k, s, P) => { P.breath += 1.5 * bell(k * 2); P.shiver += 0.6 * bell(k); }, fx: [[0.25, 'spores', 'back'], [0.4, 'spores', 'back'], [0.6, 'spores', 'side']] },
  list: { dur: [18, 30], cd: 50, w: () => 0.35, on: (s, r) => { s.a = r() < 0.5 ? -1 : 1; }, apply: (k, s, P) => { P.roll += s.a * 0.22 * hold(k); P.dy -= 0.03 * hold(k); } },
  // Kith
  calves: { dur: [12, 20], cd: 25, w: T => 0.4 + 0.3 * T.kind, apply: (k, s, P) => { P.limb *= 1 + 1.5 * hold(k); P.speed *= 0.8; } },
  // Rush
  burst: { dur: [8, 14], cd: 15, w: T => 0.4 + 0.6 * T.rash, apply: (k, s, P) => { const e = hold(k); P.speed *= 1 + 1.8 * e; P.swim *= 1 + 0.5 * e; }, fx: [[0.2, 'splash', 'head'], [0.5, 'splash', 'head']] },
  // Yore
  stroke: { dur: [14, 24], cd: 20, w: () => 0.6, apply: (k, s, P) => { P.limb *= 1 + 0.9 * hold(k); P.speed *= 1 + 0.8 * hold(k); } },
  backward: { dur: [16, 26], cd: 90, w: () => 0.3, apply: (k, s, P) => { P.speed *= 1 - 2.0 * hold(k); P.reverse = hold(k); } },
  // Span
  wade: { dur: [30, 60], cd: 0, w: () => 1.0, apply: (k, s, P) => { P.step = 1; } },
  pause: { dur: [15, 40], cd: 30, w: () => 0.5, apply: (k, s, P) => { P.step = 1 - hold(k); } },
  lean: { dur: [12, 20], cd: 40, w: () => 0.3, on: (s, r) => { s.a = r() * 2 - 1; }, apply: (k, s, P) => { P.head += s.a * 0.6 * hold(k); P.pitch += 0.03 * hold(k); } },
};
const REPERTOIRE = {
  Haven: ['cruise', 'rest', 'turn', 'look', 'roll', 'spout', 'dive', 'tailslap', 'breach', 'shed'],
  Fork: ['cruise', 'turn', 'look', 'coil', 'strike', 'rise', 'plunge', 'lash'],
  Brand: ['cruise', 'rest', 'turn', 'look', 'steam', 'sink', 'surge', 'rumble', 'spout'],
  Clutch: ['cruise', 'rest', 'turn', 'look', 'tentacles', 'spawn', 'roll'],
  Drowse: ['rest', 'breathe', 'dream', 'stir'],
  Fester: ['cruise', 'rest', 'gasburst', 'list', 'turn', 'rumble'],
  Kith: ['cruise', 'rest', 'turn', 'look', 'calves', 'spout', 'dive', 'tailslap', 'breach', 'roll'],
  Rush: ['cruise', 'turn', 'burst', 'breach', 'look'],
  Yore: ['cruise', 'rest', 'look', 'stroke', 'backward', 'spout'],
  Span: ['wade', 'pause', 'lean', 'look'],
};

function seeded(seed) { let s = seed >>> 0 || 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const hash = str => [...str].reduce((a, ch) => (a * 131 + ch.charCodeAt(0)) >>> 0, 7);

export function makeMind(def) {
  const T0 = TEMPER[def.name] || [5, 5, 5], T = { bold: T0[0] / 10, kind: T0[1] / 10, rash: T0[2] / 10 };
  const reps = REPERTOIRE[def.name] || ['cruise'];
  const r = seeded(hash(def.name) ^ (Date.now() & 0xffff));
  const last = {}; let cur = null, clock = 0;
  const events = [];
  const mind = { name: def.name, events, T, now: () => cur && cur.name, force: null };
  mind.act = n => { if (ACTS[n]) start(n); };            // for testing: do this now
  function choose(ctx) {
    if (mind.force && ACTS[mind.force]) { const n = mind.force; mind.force = null; return start(n); }
    let total = 0; const opts = [];
    for (const n of reps) {
      const a = ACTS[n]; if (!a) continue;
      if (last[n] != null && clock - last[n] < a.cd) continue;
      let w = a.w(T, ctx) * (0.6 + 0.8 * r());           // a mood that varies moment to moment
      if (cur && cur.name === n) w *= 0.3;                // rarely the same thing twice running
      if (w > 0) { opts.push([n, w]); total += w; }
    }
    let x = r() * total, pick = 'cruise';
    for (const [n, w] of opts) { if ((x -= w) <= 0) { pick = n; break; } }
    return start(pick);
  }
  function start(n) {
    const a = ACTS[n], s = {};
    const d = a.dur[0] + (a.dur[1] - a.dur[0]) * r();
    if (a.on) a.on(s, r);
    cur = { name: n, a, s, t: 0, dur: d * (1.15 - 0.3 * T.rash), fired: new Set() };
    last[n] = clock;
    return cur;
  }
  mind.update = (dt, ctx, P) => {
    clock += dt;
    if (!cur || cur.t >= cur.dur) choose(ctx);
    cur.t += dt;
    const k = Math.min(1, cur.t / cur.dur);
    cur.a.apply(k, cur.s, P);
    (cur.a.fx || []).forEach(([at, type, where], i) => { if (k >= at && !cur.fired.has(i)) { cur.fired.add(i); events.push({ type, where }); } });
  };
  return mind;
}

/* ---------------------------------------------------------------- driving a body */
export function makeDriver(group, def) {
  const B = BODY[def.name] || BODY.Haven;
  const st = { phase: 0, limbPhase: 0, stepPhase: 0, yaw: 0 };
  const pose = group.userData.pose;
  const P = {};
  function reset() { Object.assign(P, { speed: 1, swim: 1, limb: 1, coil: 1, head: 0, headUp: 0, breath: 0, shiver: 0, glow: 0, roll: 0, pitch: 0, yawTo: 0, dy: 0, step: 0, reverse: 0 }); }
  return {
    P, B, st,
    begin: reset,
    end(dt, t) {
      // phases advance with speed, so changing speed never jumps the body
      const dir = 1 - 2 * Math.min(1, P.reverse);
      st.phase += dt * 2 * Math.PI * B.freq * Math.max(0.05, Math.abs(P.speed)) * dir;
      st.limbPhase += dt * 2 * Math.PI * B.limbFreq * Math.max(0.2, Math.abs(P.speed));
      st.stepPhase += dt * 2 * Math.PI * 0.025 * P.step;
      st.yaw = (st.yaw + P.yawTo) * Math.exp(-dt / 90);    // a turn is held a while, then it drifts back to its course
      const legs = [0, 1, 2, 3].map(i => P.step * Math.max(0, Math.sin(st.stepPhase + i * Math.PI / 2)) ** 2);
      group.userData.mats.forEach(m => {
        const u = m.uniforms; if (!u.uPhase) return;
        u.uPhase.value = st.phase; u.uLimbPhase.value = st.limbPhase;
        u.uSwim.value = B.swim * P.swim; u.uLimb.value = B.limb * P.limb; u.uCoil.value = (B.coil || 0) * P.coil;
        u.uHead.value = P.head; u.uHeadUp.value = P.headUp; u.uBreath.value = (B.breath || 0.3) * (1 + P.breath) * Math.sin(t * 0.5) + P.breath * 0.5;
        u.uShiver.value = P.shiver; u.uLegs.value.set(...legs); u.uGlowPulse.value = P.glow;
      });
      if (pose) { pose.rotation.set(P.pitch, st.yaw, P.roll, 'YXZ'); pose.position.y = P.dy * def.size * 0.5; }
    },
  };
}

/* ---------------------------------------------------------------- spray, steam, spores, petals, mist */
const partVS = `
attribute float aSize, aAlpha, aSeed; attribute vec3 aCol;
uniform float uScale; varying float vA, vSeed; varying vec3 vC;
void main(){ vec4 mv = modelViewMatrix*vec4(position, 1.0); gl_PointSize = aSize*uScale/max(-mv.z, 0.01); gl_Position = projectionMatrix*mv; vA = aAlpha; vC = aCol; vSeed = aSeed; }`;
// each puff is a soft, torn wisp of noise rather than a disc, so steam and spray read as vapour, not balls
const partFS = `
uniform vec3 uSunCol, uAmbSky, uSunDir; uniform float uTime; varying float vA, vSeed; varying vec3 vC;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f);
  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return 0.5*n(p) + 0.25*n(p*2.03 + 1.7) + 0.125*n(p*4.01 + 3.1) + 0.0625*n(p*8.1 + 5.3); }
void main(){
  vec2 q = gl_PointCoord - 0.5; float d = length(q);
  float w = fbm(q*3.2 + vSeed*17.0 + vec2(0.0, uTime*0.15));
  float a = smoothstep(0.5, 0.05, d + (0.5 - w)*0.55)*vA;
  if (a < 0.01) discard;
  float shade = 0.75 + 0.35*(w - 0.5) + 0.25*(-q.y);          // lit from above, darker in the folds
  vec3 lit = vC*(uAmbSky*0.85 + uSunCol*(0.3 + 0.6*max(uSunDir.y, 0.0)))*shade;
  gl_FragColor = vec4(lit, a); }`;
const KINDS = {
  spout: { n: 220, col: [0.93, 0.95, 1.0], life: [2.5, 4.5], size: [0.04, 0.12], up: [0.22, 0.4], spread: 0.03, grav: 0.06, grow: 4.0, alpha: 0.45 },
  splash: { n: 180, col: [0.95, 0.97, 1.0], life: [1.2, 2.6], size: [0.008, 0.03], up: [0.04, 0.12], spread: 0.09, grav: 0.07, grow: 1.5, alpha: 0.75 },
  steam: { n: 110, col: [0.82, 0.82, 0.85], life: [7, 12], size: [0.05, 0.14], up: [0.05, 0.11], spread: 0.04, grav: -0.004, grow: 5.0, alpha: 0.32 },
  spores: { n: 160, col: [0.46, 0.50, 0.34], life: [8, 14], size: [0.05, 0.14], up: [0.02, 0.06], spread: 0.05, grav: -0.002, grow: 3.5, alpha: 0.45 },
  petals: { n: 90, col: [0.98, 0.72, 0.84], life: [9, 15], size: [0.006, 0.016], up: [0.01, 0.04], spread: 0.05, grav: 0.006, grow: 0.2, alpha: 0.95 },
  mist: { n: 80, col: [0.84, 0.80, 0.96], life: [9, 14], size: [0.06, 0.16], up: [0.02, 0.05], spread: 0.03, grav: -0.002, grow: 3.0, alpha: 0.28 },
};
export function makeParticles(scene, U) {
  const N = 2400, pos = new Float32Array(N * 3), vel = new Float32Array(N * 3), size = new Float32Array(N), alpha = new Float32Array(N), col = new Float32Array(N * 3);
  const life = new Float32Array(N), age = new Float32Array(N), s0 = new Float32Array(N), grow = new Float32Array(N), grav = new Float32Array(N), amax = new Float32Array(N), seed = new Float32Array(N);
  let head = 0;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  g.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1)); g.setAttribute('aCol', new THREE.BufferAttribute(col, 3)); g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  const m = new THREE.ShaderMaterial({ vertexShader: partVS, fragmentShader: partFS, transparent: true, depthWrite: false,
    uniforms: { uScale: { value: 800 }, uSunCol: U.uSunCol, uAmbSky: U.uAmbSky, uSunDir: U.uSunDir, uTime: U.uTime } });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; scene.add(pts);
  const rnd = (a, b) => a + (b - a) * Math.random();
  return {
    emit(type, p, scale = 1, dir) {
      const K = KINDS[type]; if (!K) return;
      for (let i = 0; i < K.n; i++) {
        const j = head; head = (head + 1) % N;
        const a = Math.random() * Math.PI * 2, sp = K.spread * scale * Math.sqrt(Math.random());
        pos[j * 3] = p.x + Math.cos(a) * sp * 0.3; pos[j * 3 + 1] = p.y; pos[j * 3 + 2] = p.z + Math.sin(a) * sp * 0.3;
        const up = rnd(K.up[0], K.up[1]) * scale;
        vel[j * 3] = Math.cos(a) * sp * (type === 'splash' ? 1.2 : 0.4) + (dir ? dir.x * 0.02 * scale : 0); vel[j * 3 + 1] = up; vel[j * 3 + 2] = Math.sin(a) * sp * (type === 'splash' ? 1.2 : 0.4) + (dir ? dir.z * 0.02 * scale : 0);
        life[j] = rnd(K.life[0], K.life[1]); age[j] = 0; s0[j] = rnd(K.size[0], K.size[1]) * scale; grow[j] = K.grow; grav[j] = K.grav * scale; amax[j] = K.alpha; seed[j] = Math.random();
        col[j * 3] = K.col[0]; col[j * 3 + 1] = K.col[1]; col[j * 3 + 2] = K.col[2];
      }
    },
    update(dt, pixelsHigh) {
      m.uniforms.uScale.value = pixelsHigh * 1.2;
      for (let j = 0; j < N; j++) {
        if (age[j] >= life[j]) { alpha[j] = 0; continue; }
        age[j] += dt; const k = age[j] / life[j];
        vel[j * 3 + 1] -= grav[j] * dt; vel[j * 3] *= 1 - dt * 0.4; vel[j * 3 + 2] *= 1 - dt * 0.4;
        pos[j * 3] += vel[j * 3] * dt; pos[j * 3 + 1] += vel[j * 3 + 1] * dt; pos[j * 3 + 2] += vel[j * 3 + 2] * dt;
        if (pos[j * 3 + 1] < 0 && grav[j] > 0) { pos[j * 3 + 1] = 0; vel[j * 3 + 1] = 0; }   // spray falls back onto the sea
        size[j] = s0[j] * (1 + grow[j] * k);
        alpha[j] = Math.sin(Math.PI * Math.min(1, k * 1.3)) * (1 - k) * amax[j];
      }
      g.attributes.position.needsUpdate = true; g.attributes.aSize.needsUpdate = true; g.attributes.aAlpha.needsUpdate = true; g.attributes.aCol.needsUpdate = true; g.attributes.aSeed.needsUpdate = true;
    },
    dispose() { g.dispose(); m.dispose(); scene.remove(pts); },
  };
}

/* ---------------------------------------------------------------- Fork's lightning */
export function makeBolts(scene) {
  const mat = new THREE.LineBasicMaterial({ color: 0xe2d4ff, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false });
  const bolts = [];
  return {
    strike(a, b) {
      const pts = [], n = 18;
      for (let i = 0; i <= n; i++) {
        const t = i / n, j = i === 0 || i === n ? 0 : 1, d = a.distanceTo(b);
        pts.push(new THREE.Vector3().lerpVectors(a, b, t).add(new THREE.Vector3((Math.random() - 0.5) * d * 0.12 * j, (Math.random() - 0.5) * d * 0.05 * j, (Math.random() - 0.5) * d * 0.12 * j)));
      }
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(g, mat.clone()); line.frustumCulled = false; scene.add(line);
      bolts.push({ line, t: 0 });
    },
    update(dt) {
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i]; b.t += dt;
        b.line.material.opacity = b.t < 0.25 ? (0.6 + 0.4 * Math.random()) : Math.max(0, 1 - (b.t - 0.25) / 0.2);
        if (b.t > 0.45) { scene.remove(b.line); b.line.geometry.dispose(); b.line.material.dispose(); bolts.splice(i, 1); }
      }
    },
    dispose() { bolts.forEach(b => { scene.remove(b.line); b.line.geometry.dispose(); b.line.material.dispose(); }); mat.dispose(); },
  };
}
