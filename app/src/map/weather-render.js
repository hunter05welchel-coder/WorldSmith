/* Drawing the weather on the map: painted cloud decks at their true heights (low, mid, high, and storm towers up to
   11.5 km), fog lying in the Sink like milk in a bowl, rain and snow and ash falling around you when you fly low, fog
   and whiteouts you can fly into, and lightning. The weather itself comes from weather.js. */
import * as THREE from 'three';
import { SKY_GLSL, UNIT, S } from './land.js';
import { WX_GLSL, CLOUD_M, makeWxNoise, makeWxTex } from './weather-glsl.js';
import { WX_N } from './weather.js';

const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* ---------------------------------------------------------------- cloud decks */
const shellVS = `
uniform float uH; varying vec3 vW; varying vec2 vQ;
void main(){ vec4 w = modelMatrix*vec4(position, 1.0); w.y = uH; vW = w.xyz; vQ = position.xz*2.0; gl_Position = projectionMatrix*viewMatrix*w; }`;
const shellFS = `
uniform float uLayer, uFrac, uAlpha, uDeck;
varying vec3 vW; varying vec2 vQ;
${SKY_GLSL}
${WX_GLSL}
uniform sampler2D uSceneDepth; uniform float uUseDepth, uCheap; uniform vec2 uCloudRes;
// drawn at low resolution, the clouds test themselves against the land's depth, so mountains still stand in front of them
bool hidden(){ return uUseDepth > 0.5 && gl_FragCoord.z > texture2D(uSceneDepth, gl_FragCoord.xy/uCloudRes).r; }
void main(){
  if (hidden()) discard;
  vec2 xz = vW.xz; vec4 a = wxA(xz), b = wxB(xz);
  vec2 shear = normalize(uWxOff + vec2(0.001))*uFrac*(uLayer > 2.5 ? 7.0 : 2.2);   // higher up, the cloud leans downwind
  // nothing of this layer here: stop before the costly part (most of the sky, most of the time)
  if (uLayer > 2.5 ? a.a < 0.08 : uLayer > 1.5 ? a.b < 0.03 : uLayer > 0.5 ? a.g < 0.03 : (a.r < 0.03 && b.b < 0.5)) discard;
  float px = length(fwidth(xz));
  float n, d, lit;
  vec3 tint = vec3(1.0);
  if (uLayer < 0.5) {                     // low: cumulus and stratocumulus, flat bases and heaped tops
    n = wxShape(xz - shear, 30.0, 0.0, px);
    float c = a.r;
    d = n*0.92 + 0.04 - (1.0 - c)*0.95 - 0.05 - uFrac*uFrac*0.34;   // even under full cover the tops heap and break
    lit = mix(0.42, 1.0, uFrac);
    tint = mix(vec3(1.0), vec3(0.62, 0.58, 0.55), b.a*0.9);           // ash-grey over the Ashward in the ash season
  } else if (uLayer < 1.5) {              // mid: altostratus sheets
    n = wxShape(xz, 85.0, 0.37, px);
    d = (n*0.92 + 0.04 - (1.0 - a.g) - uFrac*0.05)*smoothstep(0.03, 0.2, a.g);   // thins to nothing at its edge, no seam
    lit = 0.8;
  } else if (uLayer < 2.5) {              // high: cirrus, combed out by the wind
    vec2 wd = normalize(uWxOff + vec2(0.001));                      // combed out along the wind
    vec2 q = (xz + uWxOff*1.6)/38.0; q = vec2(dot(q, wd), dot(q, vec2(-wd.y, wd.x)));
    n = texture2D(uWxNoise, q*vec2(0.16, 1.0) + 0.13).a*0.6 + texture2D(uWxNoise, q*vec2(0.45, 2.8)).r*0.4;   // fine streaks, not a milky sheet
    d = (n - (1.0 - a.b*0.8))*smoothstep(0.03, 0.22, a.b);
    lit = 1.0;
  } else {                                // storm towers: a narrowing column, then the anvil spreading at the top
    float t = a.a; n = wxShape(xz - shear, 14.0, 0.71, px);
    float width = mix(1.0, 0.62, smoothstep(0.0, 0.8, uFrac)) + 0.75*smoothstep(0.78, 1.0, uFrac);
    d = pow(t, 0.6)*width*(0.6 + 0.6*n) - 0.40;
    lit = mix(0.38, 1.0, uFrac);
  }
  float al = smoothstep(0.0, uLayer > 2.5 ? 0.18 : 0.14, d)*uAlpha*uDeck*(uLayer > 1.5 && uLayer < 2.5 ? 0.7 : 1.0);   // cirrus stays a veil
  if (al < 0.004) discard;
  // painted light: a warm lit side towards the sun, cool blue-violet in the folds and underneath, a silver rim
  float e = uCheap > 0.5 ? n - 0.05 : wxShape(xz - uSunDir.xz*4.0, uLayer > 2.5 ? 14.0 : 30.0, uLayer > 2.5 ? 0.71 : 0.0, px);   // weak phones skip the second look toward the sun
  float sunSide = clamp((n - e)*7.0 + 0.5, 0.0, 1.0);
  float day = smoothstep(-0.1, 0.25, uSunDir.y);
  float body = smoothstep(-0.02, 0.22, d);                            // deep in a cloud is bright; thin edges and folds are in shade
  float L = clamp(lit*(0.35 + 0.65*body)*(0.55 + 0.6*sunSide), 0.0, 1.15);
  vec3 shade = uAmbSky*vec3(0.62, 0.64, 0.92)*0.9 + uAmbGround*0.18;
  vec3 light = uSunCol*1.08 + uAmbSky*0.45;
  vec3 col = mix(shade, light, smoothstep(0.15, 0.95, L)*day) + uMoonCol*0.7*L;
  col = mix(col, col*vec3(1.04, 0.98, 0.92), 0.5*day);                 // warm the lit tops, like paint
  float rimL = smoothstep(0.06, 0.0, d)*sunSide*day;
  col += uSunCol*rimL*0.4;
  // seen from underneath, a cloud is its own shadow: the thicker and wetter, the darker the base
  if (cameraPosition.y < vW.y) {
    float under = clamp((0.30 + 0.30*(1.0 - body))*(1.0 - 0.5*a.a)*(1.0 - 0.35*b.r), 0.0, 1.0);
    col = mix(shade*0.9, light*0.8, under*day) + uMoonCol*0.3;
  }
  col *= tint*mix(1.0, 0.5, b.r*(1.0 - uFrac)*step(uLayer, 0.5)*(1.0 - b.b));    // rain clouds are dark underneath
  // blowing snow and fog in the low deck read white, not grey: a whiteout is ground and sky one white
  col = mix(col, vec3(0.86, 0.89, 0.95)*(0.35 + 0.75*max(day, 0.15))*(0.8 + 0.2*n), smoothstep(0.5, 0.95, b.b)*step(uLayer, 0.5)*0.85);
  col *= mix(1.0, 0.55, smoothstep(0.3, 0.9, a.a)*(1.0 - uFrac)*step(2.5, uLayer));
  // lightning lights the cloud from inside
  col += vec3(0.75, 0.8, 1.0)*uWxFlash.w*smoothstep(uWxFlash.z, 0.0, distance(xz, uWxFlash.xy))*(1.0 - 0.5*uFrac);
  // fly through a deck and it opens round you instead of going blank
  float dc = distance(vW, cameraPosition);
  // only the cloud right round you opens up: under or over a deck you still see it overhead or below, it just
  // thins where you're flying through it
  float dv = abs(cameraPosition.y - vW.y);
  al *= max(smoothstep(0.03, 0.3, dv), smoothstep(0.4, 2.6, dc))*smoothstep(1.0, 0.75, max(abs(vQ.x), abs(vQ.y)));   // and the deck never shows an edge
  gl_FragColor = vec4(haze(col, vW), al);
}`;

/* ---------------------------------------------------------------- fog lying in a basin, and sea fog */
const fogFS = `
uniform float uAlpha, uFloor, uTop; varying vec3 vW; varying vec2 vQ;
${SKY_GLSL}
${WX_GLSL}
uniform sampler2D uSceneDepth; uniform float uUseDepth, uCheap; uniform vec2 uCloudRes;
// drawn at low resolution, the clouds test themselves against the land's depth, so mountains still stand in front of them
bool hidden(){ return uUseDepth > 0.5 && gl_FragCoord.z > texture2D(uSceneDepth, gl_FragCoord.xy/uCloudRes).r; }
void main(){
  if (hidden()) discard;
  vec2 xz = vW.xz; float f = wxB(xz).b;
  float n = wxShape(xz*1.6 + vec2(uTime*0.05, 0.0), 12.0, 0.53, length(fwidth(xz)));
  float al = smoothstep(0.25, 0.6, f*(0.65 + 0.55*n))*uAlpha;
  if (al < 0.004) discard;
  float day = smoothstep(-0.1, 0.25, uSunDir.y);
  vec3 col = mix(uAmbSky*0.9 + uAmbGround*0.2, uSunCol*0.85 + uAmbSky*0.6, (0.55 + 0.45*n)*day) + uMoonCol*0.5;
  float dc = distance(vW, cameraPosition);
  float dv = abs(cameraPosition.y - vW.y);
  al *= max(smoothstep(0.02, 0.15, dv), smoothstep(0.15, 1.6, dc))*smoothstep(1.0, 0.75, max(abs(vQ.x), abs(vQ.y)));
  gl_FragColor = vec4(haze(col, vW), al);
}`;

/* ---------------------------------------------------------------- rain, snow and ash round the camera */
const precipVS = `
attribute vec3 aBase; attribute float aEnd;
uniform vec3 uCam; uniform float uTime, uBox, uFall, uLen, uSize, uKind; uniform vec2 uWind;
varying float vEnd, vFade;
void main(){
  float t = uTime;
  vec3 drift = vec3(uWind.x, -uFall, uWind.y)*t;
  vec3 wob = uKind > 0.5 ? vec3(sin(t*1.3 + aBase.x*40.0), 0.0, cos(t*1.1 + aBase.z*40.0))*0.06*uBox : vec3(0.0);
  vec3 p = mod(aBase*uBox + drift + wob - uCam + uBox*0.5, vec3(uBox)) - uBox*0.5;
  vec3 dir = normalize(vec3(uWind.x, -uFall, uWind.y));
  p += dir*aEnd*uLen;
  vec4 mv = viewMatrix*vec4(p + uCam, 1.0);
  vEnd = aEnd; vFade = smoothstep(uBox*0.5, uBox*0.15, length(p));
  gl_Position = projectionMatrix*mv;
  gl_PointSize = uSize/max(-mv.z, 0.001);
}`;
const rainFS = `uniform vec3 uCol; uniform float uAlpha; varying float vEnd, vFade;
void main(){ gl_FragColor = vec4(uCol, uAlpha*vFade*mix(0.15, 1.0, vEnd)); }`;
const snowFS = `uniform vec3 uCol; uniform float uAlpha; varying float vEnd, vFade;
void main(){ vec2 q = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.1, length(q))*uAlpha*vFade; if (a < 0.01) discard; gl_FragColor = vec4(uCol, a); }`;

export function makeSkyWeather(scene, U, { lowPower = false, groundAt } = {}) {
  const noise = makeWxNoise(), tA = makeWxTex(WX_N), tB = makeWxTex(WX_N);
  U.uWxA.value = tA; U.uWxB.value = tB; U.uWxNoise.value = noise;
  const group = new THREE.Group(); scene.add(group);
  const quad = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const shells = [], deck = { value: 1 };
  function shell(layer, metres, frac, alpha) {
    const m = new THREE.ShaderMaterial({ vertexShader: shellVS, fragmentShader: shellFS, transparent: true, depthWrite: false, side: THREE.DoubleSide,   // seen from underneath too
      uniforms: Object.assign({ uLayer: { value: layer }, uFrac: { value: frac }, uAlpha: { value: alpha }, uH: { value: metres * UNIT }, uDeck: deck }, U) });
    const mesh = new THREE.Mesh(quad, m); mesh.frustumCulled = false; mesh.layers.set(1); mesh.userData = { layer, h: metres * UNIT, alpha, frac }; group.add(mesh); shells.push(mesh);
  }
  const nLow = lowPower ? 3 : 6, nTower = lowPower ? 5 : 14;
  for (let i = 0; i < nLow; i++) { const f = i / (nLow - 1); shell(0, CLOUD_M.lowBase + f * (CLOUD_M.lowTop - CLOUD_M.lowBase), f, (lowPower ? 0.62 : 0.45)); }
  shell(1, CLOUD_M.mid, 0, 0.42); if (!lowPower) shell(1, CLOUD_M.mid + 600, 1, 0.3);
  shell(2, CLOUD_M.high, 0, 0.3);
  for (let i = 0; i < nTower; i++) { const f = i / (nTower - 1); shell(3, CLOUD_M.towerBase + f * (CLOUD_M.towerTop - CLOUD_M.towerBase), f, lowPower ? 0.8 : 0.6); }

  // fog sheets: the Sink's floor fog sits a few hundred metres deep; sea and valley fog lies low everywhere else
  const fogs = [];
  function fogSheet(metres, alpha) {
    const m = new THREE.ShaderMaterial({ vertexShader: shellVS, fragmentShader: fogFS, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: Object.assign({ uAlpha: { value: alpha }, uFloor: { value: 0 }, uTop: { value: 0 }, uH: { value: metres * UNIT } }, U) });
    const mesh = new THREE.Mesh(quad, m); mesh.frustumCulled = false; mesh.layers.set(1); group.add(mesh); fogs.push(mesh); return mesh;
  }
  const seaFog = fogSheet(90, 0.75);
  let sinkFog = null;

  // precipitation: streaks for rain, soft flakes for snow and ash
  const NR = lowPower ? 1400 : 3200, NS = lowPower ? 1200 : 2600;
  const rg = new THREE.BufferGeometry(), rb = new Float32Array(NR * 2 * 3), re = new Float32Array(NR * 2);
  for (let i = 0; i < NR; i++) { const x = Math.random(), y = Math.random(), z = Math.random(); for (let k = 0; k < 2; k++) { rb.set([x, y, z], (i * 2 + k) * 3); re[i * 2 + k] = k; } }
  rg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NR * 2 * 3), 3)); rg.setAttribute('aBase', new THREE.BufferAttribute(rb, 3)); rg.setAttribute('aEnd', new THREE.BufferAttribute(re, 1));
  const pu = () => ({ uCam: { value: new THREE.Vector3() }, uTime: { value: 0 }, uBox: { value: 1 }, uFall: { value: 1 }, uLen: { value: 0.02 }, uSize: { value: 1 }, uKind: { value: 0 }, uWind: { value: new THREE.Vector2() }, uCol: { value: new THREE.Color(0.75, 0.8, 0.88) }, uAlpha: { value: 0.5 } });
  const rain = new THREE.LineSegments(rg, new THREE.ShaderMaterial({ vertexShader: precipVS, fragmentShader: rainFS, transparent: true, depthWrite: false, uniforms: pu() }));
  rain.frustumCulled = false; group.add(rain);
  const sg = new THREE.BufferGeometry(), sb = new Float32Array(NS * 3);
  for (let i = 0; i < NS * 3; i++) sb[i] = Math.random();
  sg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NS * 3), 3)); sg.setAttribute('aBase', new THREE.BufferAttribute(sb, 3)); sg.setAttribute('aEnd', new THREE.BufferAttribute(new Float32Array(NS), 1));
  const snow = new THREE.Points(sg, new THREE.ShaderMaterial({ vertexShader: precipVS, fragmentShader: snowFS, transparent: true, depthWrite: false, uniforms: Object.assign(pu(), { uKind: { value: 1 } }) }));
  snow.frustumCulled = false; group.add(snow);

  // the quality governor: on a struggling phone draw half the low decks and a third of the tower slices, each a little
  // denser so the clouds look the same, and less rain and snow
  let quality = 0;
  function setQuality(q) {
    quality = q; const light = q >= 2; U.uCheap.value = q >= 2 ? 1 : 0;
    const keep = (list, n) => { const out = new Set(); for (let i = 0; i < n; i++) out.add(Math.round(i * (list.length - 1) / (n - 1))); return out; };
    [[0, 3, 0.62], [3, 5, 0.8]].forEach(([layer, n, a]) => {
      const list = shells.filter(s => s.userData.layer === layer), k = keep(list, Math.min(n, list.length));
      list.forEach((s, i) => { s.visible = !light || k.has(i); s.material.uniforms.uAlpha.value = light && list.length > n ? a : s.userData.alpha; });
    });
    shells.filter(s => s.userData.layer === 1).forEach((s, i) => { s.visible = !light || i === 0; });
    rain.geometry.setDrawRange(0, (light ? Math.min(NR, 1400) : NR) * 2); snow.geometry.setDrawRange(0, light ? Math.min(NS, 1200) : NS);
  }

  // lightning: a jagged bolt from the cloud base to the ground, gone in a third of a second
  const bolts = [], boltMat = new THREE.LineBasicMaterial({ color: 0xe8e4ff, transparent: true, depthWrite: false });
  function strike(x, z, onThunder) {
    const gy = groundAt ? groundAt(x / S + 0.5, z / S + 0.5) : 0, top = CLOUD_M.lowBase * UNIT * 1.1;
    const pts = []; let px = x, pz = z;
    for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push(new THREE.Vector3(px, top + (gy - top) * t, pz)); px += (Math.random() - 0.5) * 0.5; pz += (Math.random() - 0.5) * 0.5; }
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), boltMat.clone()); line.frustumCulled = false; group.add(line);
    bolts.push({ line, t: 0 }); U.uWxFlash.value.set(x, z, 9, 1.4);
    if (onThunder) onThunder(x, z);
  }

  let st = null, flash = 0;
  const api = {
    group,
    /* new weather: fill the textures from a weather state */
    _parts: () => ({ shells, fogs, group }),
    setQuality, get quality() { return quality; },
    set(state) {
      st = state;
      tA.image.data.set(state.A); tA.needsUpdate = true; tB.image.data.set(state.B); tB.needsUpdate = true;
      U.uWxOff.value.set(state.off[0] % 100000, state.off[1] % 100000);
      U.uTide.value = state.tide;
    },
    /* every frame: keep the decks over the camera, sort them, rain round the camera, fog you fly into, lightning */
    update(dt, camera, target, opts) {
      const on = opts.on && !!st; group.visible = on; U.uWxOn.value = on ? 1 : 0;
      if (!on) return null;
      const cam = camera.position, dist = cam.distanceTo(target);
      const size = Math.min(3200, Math.max(300, dist * 8 + 400));
      shells.concat(fogs).forEach(m => { m.position.set(Math.round(target.x), 0, Math.round(target.z)); m.scale.set(size, 1, size); });
      shells.forEach(m => { m.renderOrder = 10 + Math.round(1000 - Math.abs(cam.y - m.userData.h) * 20); });
      deck.value = 1 - 0.3 * ss(500, 1100, dist);                     // over the whole map the decks thin a little, so the land still reads
      // the Sink's fog fills the basin up to a few hundred metres over its floor
      if (opts.sink && !sinkFog) { sinkFog = fogSheet(opts.sink.floor + 320, 0.92); }
      if (sinkFog) sinkFog.renderOrder = 5;
      seaFog.renderOrder = 4;
      // the weather where the camera is
      const here = opts.weather.at(st, cam.x / S + 0.5, cam.z / S + 0.5);
      const altM = cam.y / UNIT, groundM = (opts.groundY || 0) / UNIT, aboveM = altM - groundM;
      const tempHere = here.tempC - 6.5 * altM / 1000;               // colder higher up
      const underCloud = ss(CLOUD_M.lowBase + 600, CLOUD_M.lowBase - 200, altM);
      const near = ss(3500, 600, aboveM);                            // rain shows only when you're down in it
      const wet = here.rain * Math.max(here.low, here.tower) * near * Math.max(underCloud, 0.35);
      const snowy = ss(1.5, -1.0, tempHere), ashy = here.ash > 0.35 && here.rain > 0.2 ? here.ash : 0;
      const wind = st.wind, ws = (st.windSpeed / 86400) * 1000 * 0.004;   // a gentle push, km/s at this scale
      const box = Math.max(0.4, Math.min(2.5, aboveM * UNIT * 1.4 + 0.4));
      const t = opts.time;
      [rain, snow].forEach(o => { const u = o.material.uniforms; u.uCam.value.copy(cam); u.uTime.value = t; u.uBox.value = box; u.uWind.value.set(wind[0] * ws, wind[1] * ws); });
      const rainAmt = wet * (1 - snowy) * (ashy ? 0.4 : 1), snowAmt = wet * snowy + (ashy * near) + opts.whiteout * near * 1.5;
      rain.visible = rainAmt > 0.02; rain.geometry.setDrawRange(0, Math.floor(NR * Math.min(1, rainAmt * 1.2)) * 2);
      const ru = rain.material.uniforms; ru.uFall.value = 0.55 * box; ru.uLen.value = 0.03 * box; ru.uAlpha.value = 0.4 + 0.4 * rainAmt;
      ru.uCol.value.copy(U.uAmbSky.value).multiplyScalar(0.9).add(new THREE.Color(0.25, 0.27, 0.3));
      snow.visible = snowAmt > 0.02; snow.geometry.setDrawRange(0, Math.floor(NS * Math.min(1, snowAmt * 1.1)));
      const su = snow.material.uniforms; su.uFall.value = (ashy ? 0.06 : 0.1) * box * (1 + opts.whiteout * 1.5); su.uSize.value = (lowPower ? 5 : 6.5) * box * 0.25 * (opts.pxHigh / 800);
      su.uWind.value.multiplyScalar(1 + opts.whiteout * 6); su.uAlpha.value = 0.75;
      su.uCol.value.copy(ashy ? new THREE.Color(0.42, 0.40, 0.38) : new THREE.Color(0.92, 0.94, 0.98)).multiply(new THREE.Color().copy(U.uAmbSky.value).multiplyScalar(0.6).addScalar(0.45));
      // lightning: storm towers in view strike now and then; Arc's storms strike often
      const rate = (st.arc.reduce((m, c) => m + c.s, 0) * 0.35 + here.tower * 0.6) * (dist < 900 ? 1 : 0.3);
      if (Math.random() < rate * dt) {
        // pick a spot under a storm: one of Arc's cells, or a strong tower near what you're looking at
        const c = st.arc.filter(a => a.s > 0.3);
        let x, z;
        if (c.length && Math.random() < 0.7) { const a = c[Math.floor(Math.random() * c.length)]; x = (a.x - 0.5) * S + (Math.random() - 0.5) * a.rad * S; z = (a.y - 0.5) * S + (Math.random() - 0.5) * a.rad * S; }
        else { for (let k = 0; k < 8; k++) { const rx = target.x + (Math.random() - 0.5) * Math.min(dist, 300), rz = target.z + (Math.random() - 0.5) * Math.min(dist, 300); if (opts.weather.at(st, rx / S + 0.5, rz / S + 0.5).tower > 0.45) { x = rx; z = rz; break; } } }
        if (x !== undefined) strike(x, z, opts.onThunder);
      }
      for (let i = bolts.length - 1; i >= 0; i--) { const b = bolts[i]; b.t += dt; b.line.material.opacity = b.t < 0.18 ? 0.6 + 0.4 * Math.random() : Math.max(0, 1 - (b.t - 0.18) / 0.2); if (b.t > 0.4) { group.remove(b.line); b.line.geometry.dispose(); b.line.material.dispose(); bolts.splice(i, 1); } }
      U.uWxFlash.value.w *= Math.exp(-dt * 9);
      flash = U.uWxFlash.value.w;
      // fog you fly into: the Sink's floor fog, valley and sea fog, whiteouts, and the inside of a cloud
      const inSink = opts.sink ? ss(opts.sink.floor + 360, opts.sink.floor + 220, altM) * ss(opts.sink.r * 1.1, opts.sink.r * 0.8, Math.hypot(cam.x / S + 0.5 - opts.sink.x, cam.z / S + 0.5 - opts.sink.y)) * here.fog : 0;
      const lowFog = ss(260, 60, aboveM) * here.fog * 0.8;
      const inCloud = ss(CLOUD_M.lowBase - 100, CLOUD_M.lowBase + 200, altM) * ss(CLOUD_M.lowTop + 300, CLOUD_M.lowTop - 100, altM) * ss(0.55, 0.9, here.low);
      const white = opts.whiteout * ss(2500, 800, aboveM);
      const fogIn = Math.min(1, Math.max(inSink, lowFog, inCloud, white));
      return { fogIn, white: fogIn > 0 ? white / fogIn : 0, flash, wet, snowy: snowAmt, rainAmt, here, overcast: Math.max(here.low, here.mid * 0.6) * underCloud, wind: st.windSpeed, tower: here.tower, aboveM };
    },
    dispose() {
      group.traverse(o => { if (o.geometry && o.geometry !== quad) o.geometry.dispose(); if (o.material) o.material.dispose(); });
      quad.dispose(); noise.dispose(); tA.dispose(); tB.dispose(); scene.remove(group);
    },
  };
  return api;
}

/* ---------------------------------------------------------------- the cloud pass
   Clouds and fog are the heaviest thing the map draws: a dozen layered sheets, each running the cloud shader across
   the screen. On a strong device they draw at full resolution straight over the scene. On a phone the scene draws
   into a texture with its depth, the clouds draw into a much smaller texture (testing against that depth, so peaks
   still rise through and stand in front of them), and the two are laid together on screen. */
const compVS = `varying vec2 vUv; void main(){ vUv = position.xy*0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const compFS = `uniform sampler2D tScene, tCloud; varying vec2 vUv;
void main(){ vec4 s = texture2D(tScene, vUv), c = texture2D(tCloud, vUv); gl_FragColor = vec4(s.rgb*(1.0 - c.a) + c.rgb, 1.0); }`;
export function makeCloudPass(renderer, U) {
  let mainRT = null, cloudRT = null;
  const size = new THREE.Vector2(), clear = new THREE.Color();
  const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const comp = new THREE.Mesh(tri, new THREE.ShaderMaterial({ vertexShader: compVS, fragmentShader: compFS, depthTest: false, depthWrite: false,
    uniforms: { tScene: { value: null }, tCloud: { value: null } } }));
  comp.frustumCulled = false;
  const compScene = new THREE.Scene(); compScene.add(comp); const compCam = new THREE.Camera();
  function targets(w, h, cw, ch) {
    if (!mainRT || mainRT.width !== w || mainRT.height !== h) {
      if (mainRT) { mainRT.depthTexture.dispose(); mainRT.dispose(); }
      mainRT = new THREE.WebGLRenderTarget(w, h, { depthBuffer: true, stencilBuffer: false });
      mainRT.depthTexture = new THREE.DepthTexture(w, h);
    }
    if (!cloudRT || cloudRT.width !== cw || cloudRT.height !== ch) {
      if (cloudRT) cloudRT.dispose();
      cloudRT = new THREE.WebGLRenderTarget(cw, ch, { depthBuffer: false, stencilBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    }
  }
  // scale: 1 draws the clouds at full resolution; less than 1 draws them at that fraction of it
  function render(scene, camera, scale = 1) {
    if (scale >= 1) {
      renderer.render(scene, camera);
      const auto = renderer.autoClear; renderer.autoClear = false; camera.layers.set(1); U.uUseDepth.value = 0;
      renderer.render(scene, camera);
      camera.layers.set(0); renderer.autoClear = auto;
      return;
    }
    renderer.getDrawingBufferSize(size);
    const w = Math.max(1, Math.floor(size.x)), h = Math.max(1, Math.floor(size.y)), cw = Math.max(1, Math.round(w * scale)), ch = Math.max(1, Math.round(h * scale));
    targets(w, h, cw, ch);
    renderer.setRenderTarget(mainRT); renderer.render(scene, camera);
    renderer.getClearColor(clear); const alpha = renderer.getClearAlpha();
    U.uSceneDepth.value = mainRT.depthTexture; U.uUseDepth.value = 1; U.uCloudRes.value.set(cw, ch);
    camera.layers.set(1); renderer.setClearColor(0x000000, 0);
    renderer.setRenderTarget(cloudRT); renderer.clear(); renderer.render(scene, camera);
    camera.layers.set(0); renderer.setClearColor(clear, alpha); U.uUseDepth.value = 0;
    renderer.setRenderTarget(null);
    comp.material.uniforms.tScene.value = mainRT.texture; comp.material.uniforms.tCloud.value = cloudRT.texture;
    renderer.render(compScene, compCam);
  }
  function dispose() { if (mainRT) { mainRT.depthTexture.dispose(); mainRT.dispose(); } if (cloudRT) cloudRT.dispose(); tri.dispose(); comp.material.dispose(); }
  return { render, dispose, _targets: () => ({ mainRT, cloudRT }) };
}
