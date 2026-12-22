/* The leviathans in the physical world: real 3D bodies at true size, in their true places (Hunter, 2026-12-15).
   They roam the uncharted world, so they're found by going to them: from the globe you see the signs of one
   (Fork's storm, Haven's drift of petals), and zooming down on the sign takes you to it on the open sea.
   Span walks the edge of the known seas and stands on the far western horizon of the known lands; it never comes
   closer, as the sailors say [[09 > Leviathans]]. Each body is a painted 3D model (made from concept art in the
   Arcane-and-Seven-Deadly-Sins look), lit by the same sun, moons, and haze as the land. The models live in
   map/beasts/<file>.js as base64 GLB and load only when needed. Where each one is follows from world time, so
   in the Stillness they hold their places; their bodies still breathe and sway like the sea does. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SKY_GLSL, WATER_GLSL } from './land.js';
import { BODY, makeMind, makeDriver, makeParticles, makeBolts } from './life.js';

/* lat/lon: where it is in the Stillness, in degrees (the known lands lie at 40° N, 0° E). wander: how far (degrees)
   and how often (days) it roams from there. mapX/mapY: a place given in map coordinates instead (0..1 is the known
   lands). size: its greatest length in km. y: the height of its middle above the sea, km. front: which end of the
   model's long axis is its head (+1 or −1). flex: which end bends (the tail). blurb: the line shown with it. */
export const BEASTS = [
  { name: 'Haven', file: 'haven', lat: -14, lon: 36, wander: [3, 5, 140, 90], size: 2.0, y: 0.17, axis: [0, 0, 1], front: 1, flex: -1, motion: 'swim',
    sign: 'petals', slick: 'petals', sea: true, blurb: 'Merci\'s companion, two kilometres long — a drifting grove on the warm seas of the uncharted south.' },
  { name: 'Fork', file: 'fork', lat: 17, lon: -58, wander: [9, 14, 40, 53], size: 9.0, y: 6.5, axis: [0, 0, 1], front: 1, flex: -1, motion: 'coil',
    sign: 'storm', sea: true, storm: true, puffs: 'storm', wakeK: 0, blurb: 'Arc\'s companion, a storm serpent miles long, riding a storm over the uncharted ocean.' },
  { name: 'Brand', file: 'brand', lat: -33, lon: 72, wander: [2, 3, 200, 170], size: 3.0, y: -0.15, axis: [0, 0, 1], front: 1, flex: -1, motion: 'swim', speed: 0.5, amp: 0.06,
    width: 0.4, sign: 'steam', slick: 'boil', puffs: 'steam', glow: 1, wakeK: 0.3, sea: true,
    blurb: 'Kiln\'s companion, a whale of slag that never cools, risen over a rift in the uncharted south. The sea boils on its back.' },
  { name: 'Clutch', file: 'clutch', lat: 6, lon: 112, wander: [3, 4, 120, 95], size: 1.4, y: -0.05, axis: [0, 0, 1], front: 1, flex: -1, motion: 'swim', speed: 0.6, amp: 0.06,
    width: 0.6, sign: 'reef', slick: 'reef', wakeK: 0.4, sea: true,
    blurb: 'Brood\'s companion, crusted with its own young, drifting over a reef in the warm shallows of the uncharted east.' },
  { name: 'Drowse', file: 'drowse', lat: -1, lon: -24, wander: [0.6, 1, 300, 260], size: 2.6, y: 0.07, axis: [0, 0, 1], front: 1, flex: -1, motion: 'swim', speed: 0.2, amp: 0.025,
    width: 0.32, sign: 'mist', puffs: 'mist', wakeK: 0, calm: 0.35, sea: true,
    blurb: 'Lull\'s companion, asleep since the Creation on the still water near the equator. Dreams rise off it as mist.' },
  { name: 'Fester', file: 'fester', lat: 29, lon: 141, wander: [5, 7, 90, 70], size: 1.6, y: 0.04, axis: [0, 0, 1], front: 1, flex: -1, motion: 'swim', speed: 0.3, amp: 0.03,
    width: 0.42, sign: 'grey', slick: 'grey', wakeK: 0.2, calm: 0.7, sea: true,
    blurb: 'Blight\'s companion, a living whale-fall of mould and spores. The water goes grey around it, and fish die in its wake.' },
  { name: 'Kith', file: 'kith', lat: -42, lon: -104, wander: [6, 9, 60, 75], size: 2.0, y: 0.06, axis: [0, 0, 1], front: 1, flex: -1, motion: 'swim', speed: 1.0, amp: 0.08,
    width: 0.45, sign: 'wake', signK: 1, wakeK: 1, sea: true,
    blurb: 'Kin\'s companion: a mother and her calves who have never parted, every ancestor\'s face in their hides.' },
  { name: 'Rush', file: 'rush', lat: 11, lon: 163, wander: [14, 28, 25, 33], size: 3.2, y: 0.2, axis: [0, 0, 1], front: 1, flex: -1, motion: 'swim', speed: 2.4, amp: 0.12,
    width: 0.3, sign: 'wake', signK: 4, wakeK: 3, calm: 1.3, sea: true,
    blurb: 'Surge\'s companion, which has never stopped swimming. Its wake runs for a thousand kilometres, and currents bend round where it has been.' },
  { name: 'Yore', file: 'yore', lat: -56, lon: 152, wander: [4, 6, 400, 350], size: 6.0, y: 0.19, axis: [0, 0, 1], front: 1, flex: -1, motion: 'swim', speed: 0.4, amp: 0.04,
    width: 0.62, sign: 'wake', signK: 0.6, wakeK: 0.5, sea: true, drift: true,
    blurb: 'Ebb\'s companion, a turtle the size of an island, carrying the ruins of things that sank long ago. Near it, clocks drift.' },
  { name: 'Span', file: 'span', mapX: -0.32, mapY: 0.52, size: 10.0, y: 5.0, axis: [0, 1, 0], front: 1, flex: 1, motion: 'wade',
    heading: 90, sign: null, sea: false, blurb: 'Reach\'s companion, wading the edge of the Western Deep with its head in the clouds.' },
];

const DEG = Math.PI / 180;
// where a leviathan is at a moment of world time (abs days); the Stillness is day 0 of its wandering
export function placeOf(def, abs, still) {
  if (def.mapX != null) return { mapX: def.mapX, mapY: def.mapY, heading: def.heading || 0 };
  const at = d => {
    const [la, lo, pa, po] = def.wander;
    return [def.lat + la * (Math.sin(2 * Math.PI * d / pa + 1.3) - Math.sin(1.3)), def.lon + lo * (Math.sin(2 * Math.PI * d / po + 0.4) - Math.sin(0.4))];
  };
  const d = abs - still, a = at(d), b = at(d + 0.01);
  const dn = (b[0] - a[0]), de = (b[1] - a[1]) * Math.cos(a[0] * DEG);
  return { lat: a[0], lon: a[1], heading: Math.atan2(de, dn) / DEG };
}

const beastVS = `
attribute vec4 aRigA, aRigB, aRigC;
uniform float uTime, uRig, uKind, uPhase, uSwim, uWaveK, uLimb, uLimbPhase, uHead, uHeadUp, uBreath, uShiver, uCoil, uLen;
uniform vec4 uLegs;
uniform float uStride, uKneel, uLegH;   // a titan's walk: stride (model units), how far it kneels, its leg length
varying float vJoint;
uniform float uMotion, uAmp, uFlex, uSpeed; uniform vec3 uAxis, uMid;     // the simple sway, for a body with no rig
varying vec2 vUv; varying vec3 vN; varying vec3 vW;
void main(){
  vec3 p = position;
  vJoint = 0.0;
  if (uRig > 0.5) {
    float t = aRigA.x, L = aRigA.y, lat = aRigA.z*2.0 - 1.0, s = aRigA.w;
    vec3 S = aRigB.xyz, U = aRigC.xyz;
    float tail = 1.0 - t;
    if (uKind < 2.5) {
      // a wave runs down the real spine, growing toward the tail: whales beat up and down, fish and serpents sweep sideways
      float env = uKind < 1.5 ? (0.10 + 0.90*tail*tail) : (0.40 + 0.60*tail);
      float w = sin(uPhase - t*uWaveK*6.2832);
      p += (uKind < 0.5 ? U : S)*(uSwim*env*w*uLen);
      p += U*(uCoil*sin(uPhase*0.5 - t*4.0)*uLen*0.25);
      // fins, flippers, tentacles and calves move on their own beat, most at their tips
      p += U*(uLimb*L*sin(uLimbPhase + t*2.5 + lat*0.8)*uLen*0.10);
    } else if (uKind > 4.5) {
      // a titan walking on four legs: each foot slides back along the ground while it bears the weight, then lifts and
      // swings forward (the legs a quarter-step apart, the way big beasts walk); kneeling folds the legs up under it
      float id = floor(aRigB.w*127.0 + 0.5);
      if (id > 0.5) {
        float ph = fract(id < 1.5 ? uLegs.x : id < 2.5 ? uLegs.y : id < 3.5 ? uLegs.z : uLegs.w);
        float sw = 0.32;
        float fz = ph < sw ? -1.0 + 2.0*smoothstep(0.0, 1.0, ph/sw) : 1.0 - 2.0*(ph - sw)/(1.0 - sw);
        float fy = ph < sw ? sin(ph/sw*3.1416) : 0.0;
        p.z += fz*s*uStride; p.y += fy*s*s*uStride*0.7;
        p.y += uKneel*s*uLegH*0.92;
        p.z += uKneel*s*uLegH*0.35*(mod(id, 2.0) < 0.5 ? -1.0 : 1.0);    // hind legs tuck forward, fore legs back
        vJoint = exp(-pow((s - 0.5)/0.1, 2.0));                         // the knees, where the bone shows
      }
    } else if (uKind < 3.5) {
      // standing: each leg lifts and swings forward in turn
      float id = floor(aRigB.w*127.0 + 0.5);
      float lift = id < 0.5 ? 0.0 : id < 1.5 ? uLegs.x : id < 2.5 ? uLegs.y : id < 3.5 ? uLegs.z : uLegs.w;
      p.y += lift*s*s*uLen*0.10;
      p.z += lift*s*uLen*0.06;
      p.x += sin(uTime*0.25 + id*1.7)*s*uLen*0.01;
    } else {
      // a turtle: the front flippers stroke against the back pair; the shell hardly moves
      float front = step(0.5, t);
      p += U*(uLimb*L*sin(uLimbPhase + front*3.1416)*uLen*0.12);
      p += S*(uLimb*L*cos(uLimbPhase + front*3.1416)*lat*uLen*0.04);
      p += U*(uSwim*sin(uPhase)*uLen*0.01);
    }
    float hw = smoothstep(0.75, 1.0, t);
    if (uKind > 2.5 && uKind < 3.5) p += vec3(uHead, uHeadUp, 0.0)*smoothstep(0.8, 1.0, t)*uLen*0.06;
    else p += (S*uHead + U*uHeadUp)*hw*hw*uLen*0.22;
    p += normal*(uBreath*(1.0 - L)*uLen*0.012);
    p += normal*(uShiver*sin(uTime*37.0 + t*80.0)*uLen*0.003);
  } else {
    float along = dot(p - uMid, uAxis);
    float t = clamp(along*uFlex, 0.0, 1.0);
    if (uMotion < 1.5) p.y += uAmp*t*t*sin(uTime*0.8*uSpeed - along*2.2);
    else if (uMotion < 2.5) p.x += uAmp*sin(uTime*0.6 + along*3.0)*(0.35 + 0.65*abs(along));
    else { float low = clamp(0.5 - along*0.5, 0.0, 1.0); p.x += uAmp*low*low*sin(uTime*0.3 + p.z*3.0); }
  }
  vUv = uv;
  vN = normalize(mat3(modelMatrix)*normal);
  vec4 w = modelMatrix*vec4(p, 1.0); vW = w.xyz;
  gl_Position = projectionMatrix*viewMatrix*w;
}`;
const beastFS = `
uniform sampler2D uMap; uniform float uFlash, uSea, uGlow, uGlowPulse, uJoint;
varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying float vJoint;
${SKY_GLSL}
void main(){
  if (uSea > 0.5 && vW.y < -0.004) discard;          // under the water line (the sea is drawn over it)
  vec3 alb = texture2D(uMap, vUv).rgb;
  alb = pow(alb, vec3(1.12));                         // the painted texture carries some light of its own; take a little out
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 c = paint(alb, n, 1.0, 1.0);
  vec3 v = normalize(cameraPosition - vW);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);     // a painted rim of sky light round the silhouette
  c += uFogCol*rim*0.32*(0.35 + 0.65*max(uSunDir.y, 0.0));
  c += alb*uFlash*1.6 + vec3(0.55, 0.42, 1.0)*uFlash*rim*1.2;   // lightning, from inside and around
  float hot = clamp(smoothstep(0.55, 0.9, alb.r - alb.b*0.6)*uGlow*(1.0 + 0.7*uGlowPulse), 0.0, 1.0);   // Brand's slag glows by its own heat, more when it stirs
  c = mix(c, alb*1.25 + vec3(0.25, 0.08, 0.0), hot);
  c += vec3(0.62, 0.36, 1.0)*vJoint*uJoint;           // a titan's joints glow faintly where the bone shows [[09 > Titans]]
  gl_FragColor = vec4(shoulder(haze(c, vW)), 1.0);
}`;

const cache = {}, rigs = {};
function rigScript(file) {
  if (!rigs[file]) rigs[file] = new Promise(res => {
    if (window.MARROW_RIGS && window.MARROW_RIGS[file]) return res(window.MARROW_RIGS[file]);
    const s = document.createElement('script'); s.src = 'map/beasts/' + file + '.rig.js';
    s.onload = () => res((window.MARROW_RIGS || {})[file] || null); s.onerror = () => res(null); document.head.appendChild(s);
  });
  return rigs[file];
}
function bytes(b64) { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
// the rig as three vertex attributes: along the spine, limb, side, leg param | the spine's side direction, leg | its up direction
function addRig(geo, rig) {
  if (!rig || geo.attributes.aRigA || geo.attributes.position.count !== rig.n) return !!geo.attributes.aRigA;
  const a = bytes(rig.a), b = bytes(rig.b), c = bytes(rig.c);
  geo.setAttribute('aRigA', new THREE.BufferAttribute(a, 4, true));
  geo.setAttribute('aRigB', new THREE.BufferAttribute(new Int8Array(b.buffer), 4, true));
  geo.setAttribute('aRigC', new THREE.BufferAttribute(new Int8Array(c.buffer), 4, true));
  return true;
}
function script(file) {
  return new Promise((res, rej) => {
    if (window.MARROW_BEASTS && window.MARROW_BEASTS[file]) return res();
    const s = document.createElement('script'); s.src = 'map/beasts/' + file + '.js';
    s.onload = () => res(); s.onerror = rej; document.head.appendChild(s);
  });
}
// a leviathan's body, at true size (1 world unit = 1 km), its middle at the group's origin and facing north (−z)
export function loadBeast(def, U) {
  if (!cache[def.file]) cache[def.file] = Promise.all([script(def.file).then(() => new Promise((res, rej) => {
    const bin = atob(window.MARROW_BEASTS[def.file]), buf = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    new GLTFLoader().parse(buf.buffer, '', res, rej);
  })), rigScript(def.file)]);
  return cache[def.file].then(([gltf, rig]) => {
    const B = BODY[def.name] || {};
    const src = gltf.scene.clone(true), mats = [];
    src.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(src), size = box.getSize(new THREE.Vector3()), centre = box.getCenter(new THREE.Vector3());
    const k = def.size / Math.max(size.x, size.y, size.z), axis = new THREE.Vector3(...def.axis).normalize();
    src.traverse(o => {
      if (!o.isMesh) return;
      const tex = o.material.emissiveMap || o.material.map;
      if (tex) { tex.colorSpace = THREE.NoColorSpace; tex.anisotropy = 4; tex.needsUpdate = true; }
      o.geometry.computeBoundingBox();
      const gb = o.geometry.boundingBox, gs = gb.getSize(new THREE.Vector3()), half = Math.abs(gs.dot(axis)) / 2 || 1;
      const rigged = addRig(o.geometry, rig);
      const m = new THREE.ShaderMaterial({ vertexShader: beastVS, fragmentShader: beastFS, side: THREE.DoubleSide,
        uniforms: Object.assign({ uMap: { value: tex }, uMotion: { value: def.motion === 'swim' ? 1 : def.motion === 'coil' ? 2 : 3 },
          uAmp: { value: (def.amp || (def.motion === 'swim' ? 0.10 : def.motion === 'coil' ? 0.05 : 0.015)) * half }, uFlex: { value: def.flex || 1 },
          uAxis: { value: axis.clone().divideScalar(half) }, uMid: { value: gb.getCenter(new THREE.Vector3()) },
          uFlash: { value: 0 }, uGlow: { value: def.glow || 0 }, uGlowPulse: { value: 0 }, uSpeed: { value: def.speed || 1 }, uSea: { value: def.y < def.size / 2 ? 1 : 0 },
          uRig: { value: rigged ? 1 : 0 }, uKind: { value: def.kind != null ? def.kind : (B.kind || 0) }, uWaveK: { value: B.waveK || 0.5 }, uLen: { value: Math.max(gs.x, gs.y, gs.z) / 2 },
          uPhase: { value: 0 }, uSwim: { value: 0 }, uLimb: { value: 0 }, uLimbPhase: { value: 0 }, uHead: { value: 0 }, uHeadUp: { value: 0 },
          uBreath: { value: 0 }, uShiver: { value: 0 }, uCoil: { value: 0 }, uLegs: { value: new THREE.Vector4() },
          uStride: { value: 0 }, uKneel: { value: 0 }, uLegH: { value: 0 }, uJoint: { value: 0 } }, U) });
      o.material = m; mats.push(m); o.frustumCulled = false;
    });
    src.position.sub(centre);
    const holder = new THREE.Group(); holder.add(src); holder.scale.setScalar(k);
    // the head points the way it's going: turn the model so its front faces north, then the group turns to its heading
    if (def.axis[2]) holder.rotation.y = def.front > 0 ? Math.PI : 0;
    // group: where it is and which way it's headed · pose: what it's doing (rolling, diving, turning) · holder: the model
    const pose = new THREE.Group(); pose.add(holder);
    const group = new THREE.Group(); group.add(pose);
    const hbox = new THREE.Box3().setFromObject(holder);    // its extent, for where spray and steam come from
    group.userData = { def, mats, pose, box: hbox };
    return group;
  });
}
export function face(group, heading) { group.rotation.y = -heading * DEG; }

/* ---------------------------------------------------------------- the open sea round a leviathan */
const seaVS = `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`;
const seaFS = `
uniform vec4 uWake;      // the beast's x, z, and the way it faces (x, z)
uniform vec3 uBody;      // its length, its width at the water, and whether its body is in the water at all
uniform float uSlick, uStorm, uWakeK, uCalm;   // slick: 1 petals, 2 grey rot, 3 reef, 4 boiling
varying vec3 vW;
${SKY_GLSL}
${WATER_GLSL}
void main(){
  float calm = (1.0 + uStorm*1.6)*uCalm;
  vec3 c = vec3(0.022, 0.085, 0.16);
  float fd = length(cameraPosition - vW);
  vec3 n = normalize(waterNormal(vW.xz*0.06, calm) + (waterNormal(vW.xz*0.8, calm) - vec3(0.0, 1.0, 0.0))*0.9*smoothstep(40.0, 4.0, fd));   // fine waves fade out with distance, so they don't glitter
  vec3 v = normalize(cameraPosition - vW);
  vec3 amb = mix(uAmbGround, uAmbSky, 0.85);
  vec2 r = vW.xz - uWake.xy, f = uWake.zw, s = vec2(-f.y, f.x);
  float al = dot(r, f), sd = dot(r, s), L = uBody.x, Wd = uBody.y;
  float e = length(vec2(al/(L*0.5), sd/(Wd*0.5)));
  float behind = -al - L*0.42, bh = max(behind, 0.0);
  float nz = texture2D(uNoise, vW.xz*1.7 + vec2(uTime*0.05, 0.0)).b;
  // what the beast does to the water near it, under the surface colour
  if (uSlick > 2.5 && uSlick < 3.5) {   // Clutch: the shallows of its reef, turquoise over pale sand and coral
    float reef = smoothstep(4.5, 1.2, e)*smoothstep(0.35, 0.6, texture2D(uNoise, vW.xz*0.45).g*0.8 + texture2D(uNoise, vW.xz*2.1).r*0.4);
    c = mix(c, mix(vec3(0.10, 0.42, 0.44), vec3(0.42, 0.30, 0.34), smoothstep(0.62, 0.8, texture2D(uNoise, vW.xz*1.3).b)), reef*0.8);
  }
  if (uSlick > 1.5 && uSlick < 2.5) {   // Fester: the water goes grey round it, and stays grey along its drift
    float g = max(exp(-max(e - 1.0, 0.0)*0.45), smoothstep(-0.1, 0.3, behind)*exp(-bh/(L*9.0))*exp(-pow(sd/(Wd*(1.2 + bh/L*0.9)), 2.0)));
    c = mix(c, vec3(0.16, 0.17, 0.14), clamp(g, 0.0, 1.0)*0.85);
  }
  vec3 col = c*(amb*0.9 + uSunCol*max(uSunDir.y, 0.0)*0.75);
  float fr = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  col = mix(col, uFogCol*0.95, fr*0.6);
  vec3 nl = waterNormal(vW.xz*0.06, calm);
  col += uSunCol*pow(max(dot(reflect(-uSunDir, nl), v), 0.0), 90.0)*0.55;
  col += uMoonCol*pow(max(dot(reflect(-uMoonDir, nl), v), 0.0), 40.0)*1.6;
  vec3 foamCol = (amb + uSunCol*max(uSunDir.y, 0.0))*0.82;
  float caps = smoothstep(0.62, 0.8, texture2D(uNoise, vW.xz*0.35 + vec2(uTime*0.02, 0.0)).b) * uStorm;   // whitecaps in a storm
  col = mix(col, foamCol, caps*0.5);
  if (uBody.z > 0.5) {
    // the beast's body breaks the water: surf round it, and its wake behind
    float surf = smoothstep(0.7, 0.98, e)*smoothstep(1.5, 1.02, e)*smoothstep(0.25, 0.65, nz + 0.3*sin(uTime*1.1 + e*9.0))*min(1.0, 0.35 + uWakeK);
    float trail = smoothstep(-0.05, 0.25, behind)*exp(-bh/(L*2.5*uWakeK + 1e-3))*exp(-pow(sd/(Wd*(0.45 + bh/L*0.4)), 2.0));
    float kel = abs(abs(sd) - bh*0.36);                                    // the V of the wake, about 19.5° each side
    float vee = smoothstep(Wd*0.12, 0.0, kel)*smoothstep(-0.05, 0.2, behind)*exp(-bh/(L*5.0*uWakeK + 1e-3));
    float foam = clamp(surf + (trail*smoothstep(0.3, 0.7, nz)*0.9 + vee*smoothstep(0.2, 0.6, nz)*0.7)*step(0.01, uWakeK), 0.0, 1.0);
    col = mix(col, foamCol, foam*0.85);
    if (uSlick > 0.5 && uSlick < 1.5) {   // Haven's petals: blossom shed from its back drifts out on the water in pale pink slicks
      float pd = exp(-max(e - 1.0, 0.0)*1.1);
      float tr = smoothstep(-0.1, 0.3, behind)*exp(-bh/(L*7.0))*exp(-pow(sd/(Wd*(0.8 + bh/L*0.7)), 2.0));
      vec2 q = vec2(al*0.9, sd*3.0);
      float streak = smoothstep(0.45, 0.75, texture2D(uNoise, q*0.35 + vec2(uTime*0.004, 0.0)).g*0.7 + texture2D(uNoise, vW.xz*2.4).r*0.5);
      float pa = clamp(max(pd*0.8, tr)*streak, 0.0, 1.0)*smoothstep(0.95, 1.08, e);
      col = mix(col, paint(vec3(0.96, 0.74, 0.82), vec3(0.0, 1.0, 0.0), 1.0, 1.0), pa*0.75);
    }
    if (uSlick > 1.5 && uSlick < 2.5) {   // scum and spores floating on the grey water
      float scum = smoothstep(0.55, 0.8, texture2D(uNoise, vec2(al*0.6, sd*1.8)*0.5 + vec2(uTime*0.003, 0.0)).g + texture2D(uNoise, vW.xz*3.0).r*0.3)*exp(-max(e - 1.0, 0.0)*0.6);
      col = mix(col, paint(vec3(0.46, 0.48, 0.36), vec3(0.0, 1.0, 0.0), 1.0, 1.0), scum*0.6);
    }
    if (uSlick > 3.5) {                    // Brand: the sea boils where it lies, lit orange from the slag under the water
      float boil = smoothstep(2.2, 0.9, e)*smoothstep(0.35, 0.7, texture2D(uNoise, vW.xz*0.35 + vec2(0.0, uTime*0.05)).g + texture2D(uNoise, vW.xz*0.8 - vec2(uTime*0.07, 0.0)).r*0.45 - 0.1);
      col = mix(col, foamCol*1.05, boil*0.8);
      col += vec3(1.0, 0.38, 0.08)*smoothstep(1.9, 0.8, e)*(0.25 + 0.75*uNight)*(0.55 + 0.45*sin(uTime*0.7 + e*4.0))*0.55;
    }
  }
  gl_FragColor = vec4(shoulder(haze(col, vW)), 1.0);
}`;

function blobTex(seed, dark) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 160; const g = c.getContext('2d');
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 34; i++) {
    const x = 256 * (0.15 + r() * 0.7), y = 160 * (0.3 + r() * 0.42), rad = 18 + r() * 46;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, `rgba(255,255,255,${dark ? 0.7 : 0.55})`); gr.addColorStop(0.6, `rgba(255,255,255,${dark ? 0.32 : 0.2})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 160);
  }
  g.globalCompositeOperation = 'destination-in';   // fade to nothing before the edges, so no puff shows a square side
  g.setTransform(1, 0, 0, 160 / 256, 0, 0);
  const m = g.createRadialGradient(128, 128, 20, 128, 128, 126); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(0.7, 'rgba(0,0,0,0.85)'); m.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = m; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; return t;
}
const SLICK = { petals: 1, grey: 2, reef: 3, boil: 4 };

// the scene for one leviathan on the open sea: sky, endless water, its body, and whatever weather it brings
export function makeSea(U, noise, skyMesh) {
  const scene = new THREE.Scene();
  const sky = new THREE.Mesh(skyMesh.geometry, skyMesh.material); sky.renderOrder = -1; sky.frustumCulled = false; scene.add(sky);
  const su = Object.assign({ uNoise: { value: noise }, uWake: { value: new THREE.Vector4(0, 0, 0, -1) }, uBody: { value: new THREE.Vector3(1, 0.3, 0) },
    uSlick: { value: 0 }, uStorm: { value: 0 }, uWakeK: { value: 1 }, uCalm: { value: 1 } }, U);
  const R = 60000;
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(R * 2, R * 2).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ vertexShader: seaVS, fragmentShader: seaFS, uniforms: su }));
  sea.frustumCulled = false; scene.add(sea);
  // its weather: Fork's storm wall, Drowse's dream-mist, Brand's steam — the same cloud puffs, set up differently
  const puffs = new THREE.Group(); scene.add(puffs);
  const texs = [blobTex(7, true), blobTex(19, true), blobTex(41, true)];
  for (let i = 0; i < 70; i++) {
    const m = new THREE.SpriteMaterial({ map: texs[i % 3], transparent: true, depthWrite: false, opacity: 0.7, fog: false });
    const sp = new THREE.Sprite(m); sp.userData = {}; puffs.add(sp);
  }
  let beast = null, def = null, flash = 0, next = 2, kind = null, mind = null, drv = null, petalT = 0;
  const parts = makeParticles(scene, U), bolts = makeBolts(scene);
  const tmpV = new THREE.Vector3();
  // where on the body something happens, in the sea's coordinates
  function spot(where) {
    const b = beast.userData.box, pose = beast.userData.pose, L = b.max.z - b.min.z, W = b.max.x - b.min.x;
    const r = Math.random;
    const at = where === 'head' ? [0, b.max.y * 0.5, b.min.z * 0.85] : where === 'blowhole' ? [0, b.max.y * 0.9, b.min.z * 0.5]
      : where === 'tail' ? [0, 0, b.max.z * 0.9] : where === 'back' ? [(r() - 0.5) * W * 0.4, b.max.y * 0.8, b.min.z + L * (0.2 + 0.6 * r())]
      : where === 'side' ? [(r() < 0.5 ? -1 : 1) * W * 0.45, 0, b.min.z + L * (0.3 + 0.4 * r())] : [0, 0, 0];
    beast.updateMatrixWorld(true);
    return pose.localToWorld(tmpV.set(...at)).clone();
  }
  function setPuffs() {
    let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const L = def.size;
    puffs.children.forEach((sp, i) => {
      const u = sp.userData;
      if (kind === 'storm') {      // a wall of cloud turning round the serpent
        const sc = 4 + r() * 9; sp.scale.set(sc, sc * 0.55, 1);
        Object.assign(u, { a: r() * Math.PI * 2, d: 7 + r() * 26, h: 1.5 + r() * 9.5, w: 0.012 + r() * 0.02, base: 0.45 + r() * 0.4 });
      } else if (kind === 'mist') { // dreams rising off its back as mist, and a low bank of it on the still water all round
        const rising = i < 30;
        u.rise = rising; u.age = r(); u.x = (r() - 0.5) * L * 0.7; u.z = (r() - 0.5) * L * 0.25; u.a = r() * Math.PI * 2; u.d = L * (0.6 + r() * 2.5);
        u.base = rising ? 0.22 + r() * 0.2 : 0.16 + r() * 0.16; u.sc = rising ? L * (0.07 + r() * 0.12) : L * (0.35 + r() * 0.6);
      } else if (kind === 'steam') { // steam pouring up off the boiling sea above the slag
        u.age = r(); u.x = (r() - 0.5) * L * 0.8; u.z = (r() - 0.5) * L * 0.3; u.base = 0.22 + r() * 0.22; u.sc = L * (0.07 + r() * 0.12);
      }
    });
  }
  const st = { scene, sky, sea, puffs, uniforms: su,
    get beast() { return beast; }, get def() { return def; }, get flash() { return flash; },
    set(group) {
      if (beast) scene.remove(beast);
      beast = group; def = group.userData.def; scene.add(group);
      group.position.set(0, def.y, 0);
      const inWater = def.y < def.size / 2;
      su.uBody.value.set(def.size * 0.92, def.size * (def.width || 0.34), inWater ? 1 : 0);
      const fw = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), group.rotation.y);
      su.uWake.value.set(0, 0, fw.x, fw.z);
      su.uSlick.value = SLICK[def.slick] || 0; su.uStorm.value = def.storm ? 1 : 0;
      su.uWakeK.value = def.wakeK == null ? 1 : def.wakeK; su.uCalm.value = def.calm == null ? 1 : def.calm;
      kind = def.puffs || null; puffs.visible = !!kind;
      if (kind) setPuffs();
      mind = makeMind(def); drv = makeDriver(group, def);
    },
    update(dt, t, camera, pxHigh) {
      sky.position.copy(camera.position);
      if (!def) return;
      if (def.storm) {
        next -= dt;
        if (next <= 0) { flash = 0.7 + Math.random() * 0.5; next = 0.6 + Math.random() * 3.5; }
        flash *= Math.exp(-dt * 9);
      } else flash = 0;
      const glow = flash > 0.05 ? flash : 0, day = 0.18 + 0.5 * Math.max(0, U.uSunDir.value.y), lit = 0.25 + 0.75 * Math.max(0, Math.min(1, U.uSunDir.value.y * 3 + 0.3));
      if (kind) puffs.children.forEach(c => {
        const u = c.userData, cd = camera.position.distanceTo(c.position);
        if (kind === 'storm') {
          u.a += u.w * dt;
          c.position.set(Math.cos(u.a) * u.d, u.h, Math.sin(u.a) * u.d);
          c.material.color.setRGB(day * 0.82 + glow * 0.28, day * 0.84 + glow * 0.24, day * 0.92 + glow * 0.4);
          c.material.opacity = u.base * Math.min(1, Math.max(0, cd - 2) / 8);
        } else if (kind === 'mist') {
          if (u.rise) {
            u.age = (u.age + dt / 40) % 1;
            const p = new THREE.Vector3(u.x, def.size * 0.12 + u.age * def.size * 0.9, u.z).applyAxisAngle(new THREE.Vector3(0, 1, 0), beast.rotation.y);
            c.position.copy(p); const sc = u.sc * (0.6 + u.age * 1.6); c.scale.set(sc, sc * 0.7, 1);
            c.material.opacity = u.base * Math.sin(Math.PI * u.age) * Math.min(1, cd / (def.size * 0.3));
          } else {
            u.a += dt * 0.004;
            c.position.set(Math.cos(u.a) * u.d, def.size * 0.04, Math.sin(u.a) * u.d); c.scale.set(u.sc, u.sc * 0.3, 1);
            c.material.opacity = u.base * Math.min(1, cd / (def.size * 0.5));
          }
          c.material.color.setRGB(0.86 * lit + 0.05, 0.82 * lit + 0.06, 0.95 * lit + 0.08);
        } else if (kind === 'steam') {
          u.age = (u.age + dt / 14) % 1;
          const p = new THREE.Vector3(u.x, 0.05 + u.age * def.size * 1.1, u.z + u.age * def.size * 0.4).applyAxisAngle(new THREE.Vector3(0, 1, 0), beast.rotation.y);
          c.position.copy(p); const sc = u.sc * (0.5 + u.age * 1.7); c.scale.set(sc, sc * 0.8, 1);
          c.material.opacity = u.base * Math.sin(Math.PI * Math.min(1, u.age * 1.4)) * Math.min(1, cd / (def.size * 0.3));
          const low = 1 - u.age;   // lit orange from below by the slag, more so at night
          c.material.color.setRGB(0.92 * lit + low * 0.35 * (0.3 + U.uNight.value), 0.92 * lit + low * 0.12 * (0.3 + U.uNight.value), 0.94 * lit);
        }
      });
      // its mind chooses, its body follows
      if (mind) {
        drv.begin(); mind.update(dt, { night: U.uNight.value > 0.5, storm: !!def.storm }, drv.P); drv.end(dt, t);
        const sc = def.size / 2;
        while (mind.events.length) {
          const ev = mind.events.shift(), p = spot(ev.where);
          if (ev.type === 'bolt') {
            const down = Math.random() < 0.6, d = def.size * (0.3 + Math.random() * 0.5), a = Math.random() * 6.283;
            bolts.strike(p, down ? new THREE.Vector3(p.x + Math.cos(a) * d, 0, p.z + Math.sin(a) * d) : new THREE.Vector3(p.x + Math.cos(a) * d * 0.5, p.y + 3 + Math.random() * 3, p.z + Math.sin(a) * d * 0.5));
            flash = Math.max(flash, 1.1); next = 1 + Math.random() * 2;
          } else {
            if (ev.type === 'splash') p.y = 0;
            parts.emit(ev.type, p, sc);
          }
        }
        // Haven sheds blossom all the time, a little at a time
        if (def.sign === 'petals') { petalT += dt; if (petalT > 1.5) { petalT = 0; parts.emit('petals', spot('back'), sc * 0.5); } }
        const fw = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), beast.rotation.y + beast.userData.pose.rotation.y);
        su.uWake.value.set(0, 0, fw.x, fw.z);
      }
      parts.update(dt, pxHigh || 800); bolts.update(dt);
      beast.userData.mats.forEach(m => { m.uniforms.uFlash.value = flash * 0.5; m.uniforms.uGlow.value = def.glow || 0; });
    },
    get mind() { return mind; },
    dispose() { sea.geometry.dispose(); sea.material.dispose(); texs.forEach(t => t.dispose()); puffs.children.forEach(c => c.material.dispose()); parts.dispose(); bolts.dispose(); },
  };
  return st;
}
