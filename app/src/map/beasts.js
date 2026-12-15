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

/* lat/lon: where it is in the Stillness, in degrees (the known lands lie at 40° N, 0° E). wander: how far (degrees)
   and how often (days) it roams from there. mapX/mapY: a place given in map coordinates instead (0..1 is the known
   lands). size: its greatest length in km. y: the height of its middle above the sea, km. front: which end of the
   model's long axis is its head (+1 or −1). flex: which end bends (the tail). blurb: the line shown with it. */
export const BEASTS = [
  { name: 'Haven', file: 'haven', lat: -14, lon: 36, wander: [3, 5, 140, 90], size: 2.0, y: 0.17, axis: [0, 0, 1], front: 1, flex: -1, motion: 'swim',
    sign: 'petals', sea: true, blurb: 'Merci\'s companion, two kilometres long — a drifting grove on the warm seas of the uncharted south.' },
  { name: 'Fork', file: 'fork', lat: 17, lon: -58, wander: [9, 14, 40, 53], size: 9.0, y: 6.5, axis: [0, 0, 1], front: 1, flex: -1, motion: 'coil',
    sign: 'storm', sea: true, storm: true, blurb: 'Arc\'s companion, a storm serpent miles long, riding a storm over the uncharted ocean.' },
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
uniform float uTime, uMotion, uAmp, uFlex; uniform vec3 uAxis, uMid;
varying vec2 vUv; varying vec3 vN; varying vec3 vW;
void main(){
  vec3 p = position;
  float along = dot(p - uMid, uAxis);                 // -1..1 along the body
  float t = clamp(along*uFlex, 0.0, 1.0);             // 0 at the middle, 1 at the end that bends
  if (uMotion < 1.5) {                                 // swim: the tail beats slowly up and down
    p.y += uAmp*t*t*sin(uTime*0.8 - along*2.2);
  } else if (uMotion < 2.5) {                          // coil: the whole body sways and ripples
    p.x += uAmp*sin(uTime*0.6 + along*3.0)*(0.35 + 0.65*abs(along));
  } else {                                             // wade: the long legs give a little in the swell
    float low = clamp(0.5 - along*0.5, 0.0, 1.0);
    p.x += uAmp*low*low*sin(uTime*0.3 + p.z*3.0);
  }
  vUv = uv;
  vN = normalize(mat3(modelMatrix)*normal);
  vec4 w = modelMatrix*vec4(p, 1.0); vW = w.xyz;
  gl_Position = projectionMatrix*viewMatrix*w;
}`;
const beastFS = `
uniform sampler2D uMap; uniform float uFlash, uSea;
varying vec2 vUv; varying vec3 vN; varying vec3 vW;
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
  gl_FragColor = vec4(shoulder(haze(c, vW)), 1.0);
}`;

const cache = {};
function script(file) {
  return new Promise((res, rej) => {
    if (window.MARROW_BEASTS && window.MARROW_BEASTS[file]) return res();
    const s = document.createElement('script'); s.src = 'map/beasts/' + file + '.js';
    s.onload = () => res(); s.onerror = rej; document.head.appendChild(s);
  });
}
// a leviathan's body, at true size (1 world unit = 1 km), its middle at the group's origin and facing north (−z)
export function loadBeast(def, U) {
  if (!cache[def.file]) cache[def.file] = script(def.file).then(() => new Promise((res, rej) => {
    const bin = atob(window.MARROW_BEASTS[def.file]), buf = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    new GLTFLoader().parse(buf.buffer, '', res, rej);
  }));
  return cache[def.file].then(gltf => {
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
      const m = new THREE.ShaderMaterial({ vertexShader: beastVS, fragmentShader: beastFS, side: THREE.DoubleSide,
        uniforms: Object.assign({ uMap: { value: tex }, uMotion: { value: def.motion === 'swim' ? 1 : def.motion === 'coil' ? 2 : 3 },
          uAmp: { value: (def.motion === 'swim' ? 0.10 : def.motion === 'coil' ? 0.05 : 0.015) * half }, uFlex: { value: def.flex || 1 },
          uAxis: { value: axis.clone().divideScalar(half) }, uMid: { value: gb.getCenter(new THREE.Vector3()) },
          uFlash: { value: 0 }, uSea: { value: def.y < def.size / 2 ? 1 : 0 } }, U) });
      o.material = m; mats.push(m); o.frustumCulled = false;
    });
    src.position.sub(centre);
    const holder = new THREE.Group(); holder.add(src); holder.scale.setScalar(k);
    // the head points the way it's going: turn the model so its front faces north, then the group turns to its heading
    if (def.axis[2]) holder.rotation.y = def.front > 0 ? Math.PI : 0;
    const group = new THREE.Group(); group.add(holder);
    group.userData = { def, mats };
    return group;
  });
}
export function face(group, heading) { group.rotation.y = -heading * DEG; }

/* ---------------------------------------------------------------- the open sea round a leviathan */
const seaVS = `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`;
const seaFS = `
uniform vec4 uWake;      // the beast's x, z, and the way it faces (x, z)
uniform vec3 uBody;      // its length, its width at the water, and whether its body is in the water at all
uniform float uPetals, uStorm;
varying vec3 vW;
${SKY_GLSL}
${WATER_GLSL}
void main(){
  float calm = 1.0 + uStorm*1.6;
  vec3 c = vec3(0.022, 0.085, 0.16);
  float fd = length(cameraPosition - vW);
  vec3 n = normalize(waterNormal(vW.xz*0.06, calm) + (waterNormal(vW.xz*0.8, calm) - vec3(0.0, 1.0, 0.0))*0.9*smoothstep(40.0, 4.0, fd));   // fine waves fade out with distance, so they don't glitter
  vec3 v = normalize(cameraPosition - vW);
  vec3 amb = mix(uAmbGround, uAmbSky, 0.85);
  vec3 col = c*(amb*0.9 + uSunCol*max(uSunDir.y, 0.0)*0.75);
  float fr = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  col = mix(col, uFogCol*0.95, fr*0.6);
  col += uSunCol*pow(max(dot(reflect(-uSunDir, n), v), 0.0), 90.0)*0.55;
  col += uMoonCol*pow(max(dot(reflect(-uMoonDir, n), v), 0.0), 70.0)*2.2;
  vec3 foamCol = (amb + uSunCol*max(uSunDir.y, 0.0))*0.82;
  // whitecaps in a storm
  float caps = smoothstep(0.62, 0.8, texture2D(uNoise, vW.xz*0.35 + vec2(uTime*0.02, 0.0)).b) * uStorm;
  col = mix(col, foamCol, caps*0.5);
  if (uBody.z > 0.5) {
    // the beast's body breaks the water: surf round it, and its wake behind
    vec2 r = vW.xz - uWake.xy, f = uWake.zw, s = vec2(-f.y, f.x);
    float al = dot(r, f), sd = dot(r, s), L = uBody.x, Wd = uBody.y;
    float e = length(vec2(al/(L*0.5), sd/(Wd*0.5)));
    float nz = texture2D(uNoise, vW.xz*1.7 + vec2(uTime*0.05, 0.0)).b;
    float surf = smoothstep(0.7, 0.98, e)*smoothstep(1.5, 1.02, e)*smoothstep(0.25, 0.65, nz + 0.3*sin(uTime*1.1 + e*9.0));
    float behind = -al - L*0.42;
    float trail = smoothstep(-0.05, 0.25, behind)*exp(-max(behind, 0.0)/(L*2.5))*exp(-pow(sd/(Wd*(0.45 + max(behind, 0.0)/L*0.4)), 2.0));
    float kel = abs(abs(sd) - max(behind, 0.0)*0.36);                        // the V of the wake, about 19.5° each side
    float vee = smoothstep(Wd*0.12, 0.0, kel)*smoothstep(-0.05, 0.2, behind)*exp(-max(behind, 0.0)/(L*5.0));
    float foam = clamp(surf + trail*smoothstep(0.3, 0.7, nz)*0.9 + vee*smoothstep(0.2, 0.6, nz)*0.7, 0.0, 1.0);
    col = mix(col, foamCol, foam*0.85);
    // Haven's petals: blossom shed from its back drifts out on the water in pale pink slicks
    if (uPetals > 0.5) {
      float pd = exp(-max(e - 1.0, 0.0)*1.1);
      float tr = smoothstep(-0.1, 0.3, behind)*exp(-max(behind, 0.0)/(L*7.0))*exp(-pow(sd/(Wd*(0.8 + max(behind, 0.0)/L*0.7)), 2.0));
      vec2 q = vec2(al*0.9, sd*3.0);
      float streak = smoothstep(0.45, 0.75, texture2D(uNoise, q*0.35 + vec2(uTime*0.004, 0.0)).g*0.7 + texture2D(uNoise, vW.xz*2.4).r*0.5);
      float pa = clamp(max(pd*0.8, tr)*streak, 0.0, 1.0)*smoothstep(0.95, 1.08, e);
      col = mix(col, paint(vec3(0.96, 0.74, 0.82), vec3(0.0, 1.0, 0.0), 1.0, 1.0), pa*0.75);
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
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; return t;
}

// the scene for one leviathan on the open sea: sky, endless water, its body, and whatever weather it brings
export function makeSea(U, noise, skyMesh) {
  const scene = new THREE.Scene();
  const sky = new THREE.Mesh(skyMesh.geometry, skyMesh.material); sky.renderOrder = -1; sky.frustumCulled = false; scene.add(sky);
  const su = Object.assign({ uNoise: { value: noise }, uWake: { value: new THREE.Vector4(0, 0, 0, -1) }, uBody: { value: new THREE.Vector3(1, 0.3, 0) },
    uPetals: { value: 0 }, uStorm: { value: 0 } }, U);
  const R = 60000;
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(R * 2, R * 2).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ vertexShader: seaVS, fragmentShader: seaFS, uniforms: su }));
  sea.frustumCulled = false; scene.add(sea);
  const storm = new THREE.Group(); scene.add(storm);
  const texs = [blobTex(7, true), blobTex(19, true), blobTex(41, true)];
  let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 70; i++) {   // the storm's cloud wall, turning round the serpent
    const m = new THREE.SpriteMaterial({ map: texs[i % 3], transparent: true, depthWrite: false, opacity: 0.7, fog: false });
    const sp = new THREE.Sprite(m), sc = 4 + r() * 9;
    sp.scale.set(sc, sc * 0.55, 1);
    sp.userData = { a: r() * Math.PI * 2, d: 7 + r() * 26, h: 1.5 + r() * 9.5, w: 0.012 + r() * 0.02, base: 0.45 + r() * 0.4 };
    storm.add(sp);
  }
  let beast = null, def = null, flash = 0, next = 2;
  const st = { scene, sky, sea, storm, uniforms: su,
    get beast() { return beast; }, get def() { return def; }, get flash() { return flash; },
    set(group) {
      if (beast) scene.remove(beast);
      beast = group; def = group.userData.def; scene.add(group);
      group.position.set(0, def.y, 0);
      const inWater = def.y < def.size / 2;
      su.uBody.value.set(def.size * 0.92, def.size * 0.34, inWater ? 1 : 0);
      const f = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), group.rotation.y);
      su.uWake.value.set(0, 0, f.x, f.z);
      su.uPetals.value = def.sign === 'petals' ? 1 : 0; su.uStorm.value = def.storm ? 1 : 0;
      storm.visible = !!def.storm;
    },
    update(dt, t, camera) {
      sky.position.copy(camera.position);
      if (!def) return;
      if (def.storm) {
        next -= dt;
        if (next <= 0) { flash = 0.7 + Math.random() * 0.5; next = 0.6 + Math.random() * 3.5; }
        flash *= Math.exp(-dt * 9);
        const glow = flash > 0.05 ? flash : 0;
        storm.children.forEach(c => {
          const u = c.userData; u.a += u.w * dt;
          c.position.set(Math.cos(u.a) * u.d, u.h, Math.sin(u.a) * u.d);
          const day = 0.18 + 0.5 * Math.max(0, U.uSunDir.value.y);
          c.material.color.setRGB(day * 0.82 + glow * 0.28, day * 0.84 + glow * 0.24, day * 0.92 + glow * 0.4);
          c.material.opacity = u.base * Math.min(1, Math.max(0, camera.position.distanceTo(c.position) - 2) / 8);
        });
      } else flash = 0;
      beast.userData.mats.forEach(m => { m.uniforms.uFlash.value = flash * 0.5; });
    },
    dispose() { sea.geometry.dispose(); sea.material.dispose(); texs.forEach(t => t.dispose()); storm.children.forEach(c => c.material.dispose()); },
  };
  return st;
}
