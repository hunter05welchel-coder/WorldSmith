/* Worldsmith's 3D map of Marrow. Built into app/src/main/assets/map.bundle.js with `npm run map`.
   The land itself (heights, painted texture, glow) comes from map/terrain.js, made by tools/make_terrain.py.
   Map coordinates are 0..1 west→east (x) and north→south (y); entries store them ×100 as "Map pin: x, y". */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { makeGlobe, mapToDir, dirToMap, dirOf, latLonOf, wrapAng, W as GW, LAT0, LON0, ALT_HAND, ALT_MAX } from './globe.js';

const S = 1000;          // the map is S world units across
const HS = 95;           // a height of 1.0 is HS units tall (mountains are exaggerated, like a painted map)
const DAY_SECONDS = 240; // one Marrow day in live mode

const CSS = `
.wm{position:absolute;inset:0;overflow:hidden;background:#0a0908;touch-action:none;user-select:none;-webkit-user-select:none}
.wm canvas{display:block;width:100%;height:100%}
.wm-mk{position:absolute;left:0;top:0;pointer-events:none;will-change:transform}
.wm-mk .ic{pointer-events:auto;cursor:pointer;width:30px;height:30px;margin:-15px 0 0 -15px;display:grid;place-items:center;filter:drop-shadow(0 1px 2px rgba(0,0,0,.9))}
.wm-mk .ic svg{width:24px;height:24px}
.wm-mk .lb{position:absolute;left:16px;top:-10px;white-space:nowrap;font:600 12px/1.2 system-ui,sans-serif;color:#efe7da;text-shadow:0 1px 2px #000,0 0 6px #000;letter-spacing:.02em;transition:opacity .25s}
.wm-mk.sel .ic svg{transform:scale(1.25)}
.wm-mk.sel .lb{color:#ffd98a}
.wm-rg{position:absolute;left:0;top:0;pointer-events:none;transform-origin:0 0;font:400 20px/1 Georgia,serif;letter-spacing:.32em;text-transform:uppercase;color:rgba(240,232,220,.92);text-shadow:0 1px 3px #000,0 0 14px rgba(0,0,0,.8);white-space:nowrap;transition:opacity .4s}
.wm-rg.sea{font-style:italic;text-transform:none;letter-spacing:.12em;color:rgba(190,214,228,.8);font-size:16px}
.wm-rg.ft{font-size:13px;letter-spacing:.14em;text-transform:none;font-style:italic;color:rgba(235,225,205,.85)}
.wm-ui{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:7px;z-index:3}
.wm-ui button,.wm-btn{width:42px;height:42px;border-radius:12px;background:rgba(20,17,15,.86);border:1px solid #3a302a;color:#efe7da;font-size:19px;display:grid;place-items:center;padding:0}
.wm-ui button.on{border-color:#a3342b;color:#ffd98a}
.wm-compass{position:absolute;left:10px;top:10px;width:46px;height:46px;border-radius:23px;background:rgba(20,17,15,.86);border:1px solid #3a302a;z-index:3;display:grid;place-items:center}
.wm-compass svg{width:34px;height:34px;transition:none}
.wm-time{position:absolute;left:62px;top:16px;font:12px system-ui;color:#cfc3b3;background:rgba(20,17,15,.75);padding:5px 9px;border-radius:10px;border:1px solid #3a302a;z-index:3}
.wm-card{position:absolute;left:10px;right:10px;bottom:10px;z-index:4;background:rgba(24,20,18,.96);border:1px solid #3a302a;border-radius:14px;padding:10px;display:flex;gap:10px;align-items:center;max-width:560px;margin:0 auto}
.wm-card img{width:64px;height:84px;object-fit:cover;border-radius:8px;flex:none;background:#000}
.wm-card .t{font:400 18px Georgia,serif;color:#efe7da}.wm-card .s{font:12.5px system-ui;color:#9b8f82;margin-top:2px}
.wm-card .b{flex:1;min-width:0}.wm-card .wm-row{display:flex;gap:8px;margin-top:8px}
.wm-card button{background:#a3342b;color:#fff;border:0;border-radius:9px;padding:7px 12px;font:600 13px system-ui}
.wm-card button.g{background:#2a221e;color:#efe7da;border:1px solid #3a302a}
.wm-banner{position:absolute;left:10px;right:62px;top:66px;z-index:4;background:rgba(29,24,16,.95);border:1px solid #5a4a2c;color:#efe7da;border-radius:12px;padding:9px 12px;font:14px system-ui}
.wm-menu{position:absolute;right:60px;top:10px;z-index:5;background:rgba(24,20,18,.97);border:1px solid #3a302a;border-radius:12px;padding:6px;min-width:190px;max-height:70%;overflow:auto}
.wm-menu button{display:block;width:100%;text-align:left;background:none;border:0;color:#efe7da;font:14px system-ui;padding:9px 10px;border-radius:8px}
.wm-menu button:active{background:#2a221e}
.wm-menu .h{font:11px system-ui;letter-spacing:.08em;text-transform:uppercase;color:#9b8f82;padding:6px 10px 2px}
.wm-gl{position:absolute;left:0;top:0;width:26px;height:26px;margin:-13px 0 0 -13px;z-index:2;cursor:pointer;will-change:transform}
.wm-gl i{position:absolute;left:0;top:0;width:22px;height:22px;border-radius:50%;border:2px solid #ffd98a;box-shadow:0 0 12px rgba(255,217,138,.7);animation:wmpulse 2.4s ease-in-out infinite}
.wm-gl span{position:absolute;left:32px;top:4px;white-space:nowrap;font:600 13px system-ui;color:#ffe7b0;text-shadow:0 1px 3px #000,0 0 8px #000}
@keyframes wmpulse{50%{transform:scale(1.35);opacity:.55}}
.wm-cap{position:absolute;left:12px;bottom:12px;z-index:2;max-width:70%;font:12.5px/1.4 system-ui;color:#cfc3b3;background:rgba(20,17,15,.72);border:1px solid #3a302a;border-radius:10px;padding:7px 10px;pointer-events:none}
.wm-cap b{font:400 16px Georgia,serif;color:#efe7da}
.wm-flash{position:absolute;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .45s ease-out}
.wm-toast{position:absolute;left:50%;bottom:70px;transform:translateX(-50%);z-index:6;background:rgba(24,20,18,.95);border:1px solid #3a302a;color:#efe7da;font:13px system-ui;padding:8px 12px;border-radius:10px;pointer-events:none;transition:opacity .4s}
.wm-msg{position:absolute;inset:0;display:grid;place-items:center;color:#9b8f82;font:14px system-ui;text-align:center;padding:30px}
`;

const ICONS = {
  city: '<svg viewBox="0 0 24 24"><path d="M3 21V11l4-3 4 3V7l3-4 3 4v4l4 3v7z" fill="#e9dfcf" stroke="#1a1512" stroke-width="1.4"/><path d="M8 21v-4h2v4M14 12h2M14 15h2" stroke="#1a1512" stroke-width="1.3"/></svg>',
  fort: '<svg viewBox="0 0 24 24"><path d="M3 21V8h3v2h2V8h3v2h2V8h3v2h2V8h3v13z" fill="#cfd3d6" stroke="#1a1512" stroke-width="1.4"/><path d="M10 21v-5a2 2 0 0 1 4 0v5" fill="#1a1512"/></svg>',
  shrine: '<svg viewBox="0 0 24 24"><path d="M12 2c2 3 4 5 4 8a4 4 0 0 1-8 0c0-3 2-5 4-8z" fill="#f0c37a" stroke="#1a1512" stroke-width="1.3"/><path d="M5 21h14l-2-6H7z" fill="#d9cdb8" stroke="#1a1512" stroke-width="1.3"/></svg>',
  ruin: '<svg viewBox="0 0 24 24"><path d="M4 21V9h3v12M10 21V5h3v5l-1 2 1 2v7M16 21v-8h3v8M3 21h18" fill="#bdb3a3" stroke="#1a1512" stroke-width="1.4"/></svg>',
  cave: '<svg viewBox="0 0 24 24"><path d="M2 21c1-9 5-15 10-15s9 6 10 15z" fill="#a89a86" stroke="#1a1512" stroke-width="1.4"/><path d="M8 21c0-5 2-8 4-8s4 3 4 8z" fill="#1a1512"/></svg>',
  tavern: '<svg viewBox="0 0 24 24"><path d="M5 6h10v14H5z" fill="#d8b26a" stroke="#1a1512" stroke-width="1.4"/><path d="M15 9h2a3 3 0 0 1 0 6h-2" fill="none" stroke="#1a1512" stroke-width="1.6"/><path d="M5 9h10" stroke="#f6f1e6" stroke-width="2"/></svg>',
  relic: '<svg viewBox="0 0 24 24"><path d="M12 2l7 10-7 10-7-10z" fill="#ffd98a" stroke="#3a2608" stroke-width="1.4"/><path d="M12 6l4 6-4 6-4-6z" fill="#fff6d8"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 22s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12z" fill="#c4473c" stroke="#1a1512" stroke-width="1.4"/><circle cx="12" cy="10" r="2.6" fill="#f6eee2"/></svg>',
  feature: '<svg viewBox="0 0 24 24"><path d="M12 5l5 7-5 7-5-7z" fill="#cfc3b3" stroke="#1a1512" stroke-width="1.3"/></svg>',
};

function iconFor(pin) {
  if (pin.kind === 'relic') return 'relic';
  if (pin.kind !== 'place') return 'pin';
  const t = (pin.type || '').toLowerCase();
  if (/tavern|market|inn/.test(t)) return 'tavern';
  if (/fort|castle|keep|stronghold|house/.test(t)) return 'fort';
  if (/ruin|swallowed|lost/.test(t)) return 'ruin';
  if (/\b(cave|caves|reactor|dungeon|mine|pit|underground)\b/.test(t)) return 'cave';
  if (/shrine|grove|temple|sacred|crossroads|battlefield/.test(t)) return 'shrine';
  return 'city';
}

/* ---------------------------------------------------------------- terrain data */
function decode(T) {
  const n = T.n, bin = atob(T.heights), h = new Float32Array(n * n), k = (T.hi - T.lo) / 65535;
  for (let i = 0; i < n * n; i++) h[i] = T.lo + (bin.charCodeAt(2 * i) | (bin.charCodeAt(2 * i + 1) << 8)) * k;
  const at = (x, y) => {   // x, y in 0..1
    const fx = Math.min(Math.max(x, 0), 1) * (n - 1), fy = Math.min(Math.max(y, 0), 1) * (n - 1);
    const x0 = Math.floor(fx), y0 = Math.floor(fy), x1 = Math.min(x0 + 1, n - 1), y1 = Math.min(y0 + 1, n - 1), tx = fx - x0, ty = fy - y0;
    const a = h[y0 * n + x0], b = h[y0 * n + x1], c = h[y1 * n + x0], d = h[y1 * n + x1];
    return (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
  };
  return { n, h, at };
}
const toWorld = (x, y, hgt) => new THREE.Vector3((x - 0.5) * S, hgt * HS, (y - 0.5) * S);

function loadTex(src, repeat) {
  const img = new Image(); const t = new THREE.Texture(img);
  img.onload = () => { t.needsUpdate = true; };
  img.src = src;
  t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  return t;
}
function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function rnd(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

/* ---------------------------------------------------------------- shaders */
const FOG = `
uniform vec3 uFogCol; uniform float uFogDensity;
vec3 applyFog(vec3 c, vec3 wp){ float d = length(wp - cameraPosition); float f = 1.0 - exp(-uFogDensity*uFogDensity*d*d); return mix(c, uFogCol, clamp(f,0.0,1.0)); }`;
const LIGHT = `
uniform vec3 uSunDir, uSunCol, uAmbSky, uAmbGround, uMoonDir, uMoonCol;
vec3 lightAt(vec3 n){ vec3 hemi = mix(uAmbGround, uAmbSky, n.y*0.5+0.5); return hemi*0.62 + uSunCol*max(dot(n,uSunDir),0.0)*0.78 + uMoonCol*max(dot(n,uMoonDir),0.0); }`;

const terrainVS = `
varying vec2 vUv; varying vec3 vN; varying vec3 vW;
void main(){ vUv = uv; vN = normalize(mat3(modelMatrix)*normal); vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`;
const terrainFS = `
uniform sampler2D uMap, uGlow, uCloud; uniform vec2 uCloudOff; uniform float uCloudAmt, uLava, uSeam, uTime;
varying vec2 vUv; varying vec3 vN; varying vec3 vW;
${FOG}${LIGHT}
void main(){
  vec3 alb = texture2D(uMap, vUv).rgb;
  vec3 n = normalize(vN);
  vec3 c = alb * lightAt(n);
  float cs = texture2D(uCloud, vW.xz/900.0 + uCloudOff).r;
  c *= 1.0 - uCloudAmt*smoothstep(0.5, 0.8, cs)*max(uSunDir.y,0.0);
  vec3 g = texture2D(uGlow, vUv).rgb;
  float flick = 0.85 + 0.15*sin(uTime*7.0 + vW.x*0.3)*sin(uTime*3.1 + vW.z*0.2);
  c += vec3(1.0,0.36,0.07)*g.r*uLava*flick*1.5;
  c += vec3(1.0,0.86,0.52)*g.g*uSeam;
  c += vec3(0.95,0.42,0.08)*g.b*0.10;
  gl_FragColor = vec4(applyFog(c, vW), 1.0);
}`;

const waterVS = `varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`;
const waterFS = `
uniform sampler2D uDepth; uniform float uTime; uniform vec3 uSky, uShallow, uDeep; uniform vec2 uGullet;
varying vec3 vW;
${FOG}${LIGHT}
float wave(vec2 p){ return sin(p.x*0.11 + uTime*0.9)*0.5 + sin(p.y*0.13 - uTime*0.7)*0.5 + sin((p.x+p.y)*0.07 + uTime*0.5)*0.6 + sin(p.x*0.31 - p.y*0.27 + uTime*1.7)*0.25; }
void main(){
  vec2 uv = vW.xz/${S.toFixed(1)} + 0.5;
  float inside = step(0.0,uv.x)*step(uv.x,1.0)*step(0.0,uv.y)*step(uv.y,1.0);
  float depth = mix(1.0, texture2D(uDepth, uv).r, inside);
  float e = 0.6;
  vec3 n = normalize(vec3(wave(vW.xz+vec2(e,0.0))-wave(vW.xz-vec2(e,0.0)), 2.2, wave(vW.xz+vec2(0.0,e))-wave(vW.xz-vec2(0.0,e))));
  vec3 v = normalize(cameraPosition - vW);
  vec3 base = mix(uShallow, uDeep, smoothstep(0.0, 0.7, depth));
  vec3 c = base * lightAt(vec3(0.0,1.0,0.0));
  float fr = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  c = mix(c, uSky, fr*0.55);
  vec3 r = reflect(-uSunDir, n);
  c += uSunCol * pow(max(dot(r, v), 0.0), 90.0) * 0.8;
  c += uMoonCol * pow(max(dot(reflect(-uMoonDir, n), v), 0.0), 60.0) * 1.5;
  float foam = smoothstep(0.06, 0.0, depth) * (0.55 + 0.45*sin(uTime*1.6 + vW.x*0.25 + vW.z*0.2)) * inside;
  c = mix(c, vec3(0.86,0.88,0.86)*lightAt(vec3(0.0,1.0,0.0)), foam*0.45);
  vec2 gd = vW.xz - uGullet; float gr = length(gd);
  float swirl = sin(atan(gd.y, gd.x)*5.0 + gr*0.18 - uTime*1.4);
  c *= 1.0 - 0.28*smoothstep(55.0, 5.0, gr)*(0.5+0.5*swirl);
  c *= 1.0 - 0.5*smoothstep(14.0, 0.0, gr);
  gl_FragColor = vec4(applyFog(c, vW), 1.0);
}`;

const skyVS = `varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position = p.xyww; }`;
const skyFS = `
uniform vec3 uTop, uHorizon, uSunDir, uSunCol, uWidow, uEmber; uniform float uNight, uWidowVis, uEmberVis;
varying vec3 vD;
float hash(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
void main(){
  vec3 d = normalize(vD);
  float h = clamp(d.y, -0.2, 1.0);
  vec3 c = mix(uHorizon, uTop, pow(max(h,0.0), 0.55));
  c = mix(c, uHorizon*0.6, smoothstep(0.0,-0.2,d.y));
  float sd = max(dot(d, uSunDir), 0.0);
  c += uSunCol * (pow(sd, 900.0)*2.0 + pow(sd, 12.0)*0.25);
  vec3 cell = floor(d*240.0);
  float st = step(0.9965, hash(cell)) * uNight * smoothstep(0.0, 0.25, d.y);
  c += vec3(st)*(0.6+0.4*hash(cell+1.0));
  float w = dot(d, uWidow); float wd = smoothstep(0.9975, 0.9982, w);
  float crater = 0.85 + 0.15*hash(floor(d*900.0));
  c = mix(c, vec3(0.86,0.88,0.92)*crater, wd*uWidowVis);
  c += vec3(0.5,0.55,0.7)*pow(max(w,0.0), 300.0)*0.25*uWidowVis*uNight;
  float em = dot(d, uEmber); float ed = smoothstep(0.99935, 0.9996, em);
  c = mix(c, vec3(0.85,0.32,0.22), ed*uEmberVis);
  c += vec3(0.7,0.2,0.1)*pow(max(em,0.0), 900.0)*0.4*uEmberVis*uNight;
  gl_FragColor = vec4(c, 1.0);
}`;

const smokeVS = `attribute float aAge; attribute float aSize; uniform float uScale; varying float vA;
void main(){ vA = aAge; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = aSize*uScale/(-mv.z); gl_Position = projectionMatrix*mv; }`;
const smokeFS = `uniform vec3 uCol; uniform float uOpacity; varying float vA;
void main(){ vec2 p = gl_PointCoord*2.0-1.0; float r = dot(p,p); if(r>1.0) discard; float a = (1.0-r)*(1.0-r)*sin(vA*3.14159)*uOpacity; gl_FragColor = vec4(uCol, a); }`;

/* ---------------------------------------------------------------- the map */
export function mount(el, opts) {
  opts = opts || {};
  const T = window.MARROW_TERRAIN;
  if (!T) { el.innerHTML = '<div class="wm-msg">The map data didn\'t load.</div>'; return { unmount() {} }; }
  if (!document.getElementById('wm-css')) { const st = document.createElement('style'); st.id = 'wm-css'; st.textContent = CSS; document.head.appendChild(st); }
  const root = document.createElement('div'); root.className = 'wm'; el.appendChild(root);
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    root.innerHTML = '<div class="wm-msg">This device can\'t show the 3D map (no WebGL 2).</div>';
    return { unmount() { root.remove(); } };
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  root.appendChild(renderer.domElement);

  const D = decode(T);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 2, 9000);
  const U = {
    uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color() }, uAmbSky: { value: new THREE.Color() },
    uAmbGround: { value: new THREE.Color() }, uMoonDir: { value: new THREE.Vector3(0, 1, 0) }, uMoonCol: { value: new THREE.Color(0, 0, 0) },
    uFogCol: { value: new THREE.Color() }, uFogDensity: { value: 0.0008 }, uTime: { value: 0 },
  };

  // --- terrain
  const geo = new THREE.PlaneGeometry(S, S, D.n - 1, D.n - 1); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, D.h[i] * HS);
  geo.computeVertexNormals();
  const cloudShadow = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h); const r = rnd(7);
    for (let i = 0; i < 140; i++) { const x = r() * w, y = r() * h, rad = 8 + r() * 34;
      for (const [dx, dy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) { const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad); gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x + dx - rad, y + dy - rad, rad * 2, rad * 2); } }
  }, true);
  const terrainMat = new THREE.ShaderMaterial({
    vertexShader: terrainVS, fragmentShader: terrainFS,
    uniforms: Object.assign({ uMap: { value: loadTex(T.texture) }, uGlow: { value: loadTex(T.glow) }, uCloud: { value: cloudShadow },
      uCloudOff: { value: new THREE.Vector2() }, uCloudAmt: { value: 0.32 }, uLava: { value: 1 }, uSeam: { value: 0.8 } }, U),
  });
  const terrain = new THREE.Mesh(geo, terrainMat); scene.add(terrain);

  // --- water (depth from the height map)
  const dn = D.n, dd = new Uint8Array(dn * dn);
  for (let i = 0; i < dn * dn; i++) dd[i] = Math.max(0, Math.min(255, Math.round(-D.h[i] / 0.35 * 255)));
  const depthTex = new THREE.DataTexture(dd, dn, dn, THREE.RedFormat, THREE.UnsignedByteType);
  depthTex.magFilter = depthTex.minFilter = THREE.LinearFilter; depthTex.needsUpdate = true;
  const waterMat = new THREE.ShaderMaterial({
    vertexShader: waterVS, fragmentShader: waterFS,
    uniforms: Object.assign({ uDepth: { value: depthTex }, uSky: { value: new THREE.Color() },
      uShallow: { value: new THREE.Color(0.30, 0.40, 0.40) }, uDeep: { value: new THREE.Color(0.08, 0.13, 0.17) },
      uGullet: { value: new THREE.Vector2((T.gullet[0] - 0.5) * S, (T.gullet[1] - 0.5) * S) } }, U),
  });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(8000, 8000, 1, 1).rotateX(-Math.PI / 2), waterMat);
  scene.add(water);

  // --- sky with the sun and both moons
  const skyU = { uTop: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uSunDir: U.uSunDir, uSunCol: U.uSunCol,
    uWidow: { value: new THREE.Vector3() }, uEmber: { value: new THREE.Vector3() }, uNight: { value: 0 }, uWidowVis: { value: 1 }, uEmberVis: { value: 1 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(4000, 32, 16), new THREE.ShaderMaterial({ vertexShader: skyVS, fragmentShader: skyFS, uniforms: skyU, side: THREE.BackSide, depthWrite: false }));
  sky.renderOrder = -1; scene.add(sky);

  // --- clouds
  const cloudTex = [0, 1, 2].map(k => canvasTex(256, 128, (g, w, h) => {
    const r = rnd(31 + k);
    for (let i = 0; i < 26; i++) { const x = w * (0.18 + r() * 0.64), y = h * (0.35 + r() * 0.35), rad = 18 + r() * 40;
      const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(0.6, 'rgba(255,255,255,.22)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  }));
  const clouds = new THREE.Group(); scene.add(clouds);
  { const r = rnd(99);
    for (let i = 0; i < 34; i++) {
      const m = new THREE.SpriteMaterial({ map: cloudTex[i % 3], transparent: true, depthWrite: false, opacity: 0.5 });
      const sp = new THREE.Sprite(m); const sc = 90 + r() * 170;
      sp.scale.set(sc, sc * 0.45, 1); sp.position.set((r() - 0.5) * 1500, 120 + r() * 50, (r() - 0.5) * 1500);
      sp.userData.base = 0.28 + r() * 0.3; clouds.add(sp);
    } }

  // --- fog in the Sink and mist over the Drownlands
  const fogTex = canvasTex(256, 256, (g, w, h) => {
    const r = rnd(5);
    for (let i = 0; i < 60; i++) { const a = r() * Math.PI * 2, d = r() * w * 0.32, x = w / 2 + Math.cos(a) * d, y = h / 2 + Math.sin(a) * d, rad = 20 + r() * 50;
      const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, 'rgba(255,255,255,.28)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  });
  const mists = new THREE.Group(); scene.add(mists);
  const sinkC = toWorld(T.sink[0], T.sink[1], 0), sinkR = T.sink[2] * S;
  [[2.2, 1.2, 0.05], [4.2, 1.0, -0.035], [6.5, 0.85, 0.025]].forEach(([y, k, spin], i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(sinkR * 2.2 * k, sinkR * 2.2 * k).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: fogTex, transparent: true, depthWrite: false, opacity: 0.3, color: 0xc9ccd0 }));
    m.position.set(sinkC.x, y + D.at(T.sink[0], T.sink[1]) * HS, sinkC.z); m.userData.spin = spin; m.userData.base = 0.3; mists.add(m);
  });
  T.drownlands.forEach(([x, y], i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(110, 70).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: fogTex, transparent: true, depthWrite: false, opacity: 0.3, color: 0xdfe3dc }));
    const p = toWorld(x, y, 0); m.position.set(p.x, 3, p.z); m.userData.spin = 0.01 * (i % 2 ? 1 : -1); m.userData.base = 0.45; m.userData.drift = i; mists.add(m);
  });

  // --- volcano smoke and Hot Wells steam
  const plumes = [];
  function plume(x, y, count, col, size, rise, life) {
    const top = toWorld(x, y, D.at(x, y) + 0.01);
    const g = new THREE.BufferGeometry(), p = new Float32Array(count * 3), age = new Float32Array(count), sz = new Float32Array(count);
    const st = [];
    for (let i = 0; i < count; i++) { age[i] = i / count; st.push({ v: 0.6 + Math.random() * 0.8, dx: (Math.random() - 0.5) * 2, dz: (Math.random() - 0.5) * 2 }); sz[i] = size * (0.6 + Math.random() * 0.8); }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aAge', new THREE.BufferAttribute(age, 1)); g.setAttribute('aSize', new THREE.BufferAttribute(sz, 1));
    const m = new THREE.ShaderMaterial({ vertexShader: smokeVS, fragmentShader: smokeFS, transparent: true, depthWrite: false,
      uniforms: { uCol: { value: new THREE.Color(col) }, uOpacity: { value: 0.32 }, uScale: { value: 300 } } });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; scene.add(pts);
    plumes.push({ pts, top, st, life, rise });
  }
  T.volcanoes.forEach(([x, y, pk]) => plume(x, y, 46, 0x8a847e, 60 * pk + 20, 26, 14));
  plume(T.hotWells[0], T.hotWells[1], 26, 0xe8e6e0, 22, 10, 9);

  // --- roads, river routes, and sea lanes, laid over the land
  const routes = new THREE.Group(); scene.add(routes);
  (opts.routes || []).forEach(r => {
    const sea = /sea/.test(r.type), river = /river/.test(r.type), pts = [];
    for (let i = 0; i < r.pts.length - 1; i++) {
      const [x0, y0] = r.pts[i], [x1, y1] = r.pts[i + 1], n = Math.max(2, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 0.004));
      for (let k = 0; k < n; k++) { const t = k / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; pts.push(toWorld(x, y, sea || river ? 0.004 : Math.max(D.at(x, y), 0) + 0.03)); }
    }
    const [xe, ye] = r.pts[r.pts.length - 1]; pts.push(toWorld(xe, ye, sea || river ? 0.004 : Math.max(D.at(xe, ye), 0) + 0.03));
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({
      color: sea ? 0xdfe8ee : river ? 0xbfe0ee : 0xffe2a8, dashSize: sea ? 5 : 4, gapSize: sea ? 5 : 2, transparent: true, opacity: 0.95, depthWrite: false }));
    line.computeLineDistances(); line.renderOrder = 2; routes.add(line);
  });

  // --- markers and labels
  const overlay = document.createElement('div'); overlay.style.cssText = 'position:absolute;inset:0;pointer-events:none'; root.appendChild(overlay);
  const marks = [];
  const pins = (opts.pins || []).slice();
  (T.seas || []).forEach(([name, x, y]) => pins.push({ name, kind: 'sea', x, y }));
  (T.labels || []).forEach(([name, x, y]) => pins.push({ name, kind: 'feature', x, y }));
  pins.forEach(pin => {
    const ground = D.at(pin.x, pin.y);
    const w = toWorld(pin.x, pin.y, Math.max(ground, 0) + (pin.kind === 'region' ? 0.18 : 0.02));
    let elm;
    if (pin.kind === 'region' || pin.kind === 'sea' || (pin.kind === 'feature' && !pin.ref)) {
      elm = document.createElement('div'); elm.className = 'wm-rg' + (pin.kind === 'sea' ? ' sea' : pin.kind === 'feature' ? ' ft' : ''); elm.textContent = pin.name;
    } else {
      elm = document.createElement('div'); elm.className = 'wm-mk';
      elm.innerHTML = `<div class="ic">${ICONS[pin.kind === 'feature' ? 'feature' : iconFor(pin)]}</div><div class="lb"></div>`;
      elm.querySelector('.lb').textContent = pin.name;
      elm.querySelector('.ic').addEventListener('click', ev => { ev.stopPropagation(); select(m); flyTo(m.w, 170); });
    }
    overlay.appendChild(elm);
    const m = { pin, w, el: elm, label: elm.querySelector && elm.querySelector('.lb') };
    marks.push(m);
  });

  // --- camera
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.09; controls.screenSpacePanning = false;
  controls.minDistance = 28; controls.maxDistance = 1150; controls.maxPolarAngle = 1.32; controls.minPolarAngle = 0.08;
  controls.rotateSpeed = 0.55; controls.zoomSpeed = 1.1; controls.panSpeed = 0.9;
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
  controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
  const start = opts.view && opts.view.x != null ? opts.view : { x: 0.5, y: 0.47, dist: 820, az: 0, polar: 0.72 };
  controls.target.copy(toWorld(start.x, start.y, 0));
  camera.position.copy(controls.target).add(new THREE.Vector3().setFromSphericalCoords(start.dist, start.polar, start.az));
  controls.update();

  let fly = null;
  function flyTo(w, dist) {
    const from = controls.target.clone(), off = camera.position.clone().sub(controls.target);
    const d0 = off.length(), d1 = dist || Math.min(d0, 220);
    fly = { from, to: new THREE.Vector3(w.x, Math.max(0, w.y - 2), w.z), dir: off.normalize(), d0, d1, t: 0 };
  }

  // --- UI: compass, time, buttons, card, menu
  const compass = document.createElement('button'); compass.className = 'wm-compass'; compass.title = 'Face north';
  compass.innerHTML = '<svg viewBox="0 0 40 40"><path d="M20 4l6 16h-12z" fill="#c4473c"/><path d="M20 36l-6-16h12z" fill="#e9dfcf"/><text x="20" y="13" text-anchor="middle" font-size="7" fill="#fff" font-family="system-ui" font-weight="700">N</text></svg>';
  root.appendChild(compass);
  const timeEl = document.createElement('div'); timeEl.className = 'wm-time'; root.appendChild(timeEl);
  const ui = document.createElement('div'); ui.className = 'wm-ui';
  ui.innerHTML = '<button data-a="in" aria-label="Zoom in">+</button><button data-a="out" aria-label="Zoom out">−</button><button data-a="time" aria-label="Time of day">☀</button><button data-a="globe" aria-label="Globe">🌐</button><button data-a="list" aria-label="Places">☰</button><button data-a="layers" aria-label="Layers">◎</button>';
  root.appendChild(ui);
  const card = document.createElement('div'); card.className = 'wm-card'; card.style.display = 'none'; root.appendChild(card);
  let banner = null;
  if (opts.placing) { banner = document.createElement('div'); banner.className = 'wm-banner'; banner.textContent = 'Tap the map where ' + opts.placing + ' is.'; root.appendChild(banner); }
  let menu = null;
  const closeMenu = () => { if (menu) { menu.remove(); menu = null; } };
  const layers = { seams: true, clouds: true, labels: true, routes: true };
  const TIMES = [['live', '☀', 'Live'], ['day', '☀', 'Day'], ['dusk', '◐', 'Dusk'], ['night', '☾', 'Night']];
  let timeMode = 0, clock = 0.38, dayNo = 3;
  ui.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return; ev.stopPropagation();
    const a = b.dataset.a;
    if (a === 'in' || a === 'out') {
      if (mode === 'globe') globeZoom(a === 'in' ? 0.6 : 1.7);
      else if (a === 'out' && camera.position.distanceTo(controls.target) >= controls.maxDistance * 0.985) toGlobe(0.3);
      else zoomBy(a === 'in' ? 0.7 : 1.4);
    }
    if (a === 'globe') { if (mode === 'globe') flyDown(); else toGlobe(2.6); }
    if (a === 'time') { timeMode = (timeMode + 1) % TIMES.length; b.textContent = TIMES[timeMode][1]; b.classList.toggle('on', timeMode > 0); if (TIMES[timeMode][0] === 'day') clock = 0.42; if (TIMES[timeMode][0] === 'dusk') clock = 0.765; if (TIMES[timeMode][0] === 'night') clock = 0.02; }
    if (a === 'layers') {
      if (menu) return closeMenu();
      menu = document.createElement('div'); menu.className = 'wm-menu';
      const row = (k, t) => `<button data-l="${k}">${layers[k] ? '☑' : '☐'} ${t}</button>`;
      menu.innerHTML = '<div class="h">Show</div>' + row('seams', 'Glowing Seams') + row('clouds', 'Clouds and fog') + row('labels', 'Names') + row('routes', 'Roads and sea lanes');
      menu.addEventListener('click', e2 => { const l = e2.target.closest('[data-l]'); if (!l) return; layers[l.dataset.l] = !layers[l.dataset.l]; closeMenu(); });
      root.appendChild(menu);
    }
    if (a === 'list') {
      if (menu) return closeMenu();
      menu = document.createElement('div'); menu.className = 'wm-menu';
      const groups = [['place', 'Places'], ['relic', 'Relics'], ['region', 'Regions'], ['feature', 'Rivers and landmarks'], ['other', 'Others']];
      menu.innerHTML = groups.map(([k, t]) => { const ms = marks.filter(m => (m.pin.kind === k || (k === 'other' && !['place', 'relic', 'region', 'feature', 'sea'].includes(m.pin.kind))) && m.pin.ref);
        return ms.length ? `<div class="h">${t}</div>` + ms.sort((a, b) => a.pin.name.localeCompare(b.pin.name)).map(m => `<button data-i="${marks.indexOf(m)}">${m.pin.name.replace(/</g, '&lt;')}</button>`).join('') : ''; }).join('');
      menu.addEventListener('click', e2 => { const l = e2.target.closest('[data-i]'); if (!l) return; const m = marks[+l.dataset.i]; closeMenu(); if (mode === 'globe') toMap(m.pin.x, m.pin.y); select(m); flyTo(m.w, m.pin.kind === 'region' ? 420 : 170); });
      root.appendChild(menu);
    }
  });
  compass.addEventListener('click', ev => { ev.stopPropagation(); turnTo = 0; });
  let turnTo = null;

  let selected = null;
  function select(m) {
    if (selected && selected.el.classList) selected.el.classList.remove('sel');
    selected = m; closeMenu();
    if (!m) { card.style.display = 'none'; return; }
    if (m.el.classList) m.el.classList.add('sel');
    const ref = m.pin.ref;
    card.innerHTML = `<img alt="" style="display:none"><div class="b"><div class="t"></div><div class="s"></div><div class="wm-row">${ref && opts.onOpen ? '<button data-o>Open</button>' : ''}<button class="g" data-c>Close</button></div></div>`;
    card.querySelector('.t').textContent = m.pin.name;
    card.querySelector('.s').textContent = m.pin.sub || '';
    card.style.display = 'flex';
    const o = card.querySelector('[data-o]'); if (o) o.onclick = () => opts.onOpen(ref);
    card.querySelector('[data-c]').onclick = () => select(null);
    if (ref && opts.portrait) Promise.resolve(opts.portrait(ref)).then(u => { if (u && selected === m) { const im = card.querySelector('img'); im.src = u; im.style.display = 'block'; } });
  }

  // --- input: taps (select / place a pin), keys, wheel
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let down = null;
  renderer.domElement.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now(), n: (down && down.n ? down.n : 0) + 1 }; closeMenu(); fly = null; turnTo = null; });
  renderer.domElement.addEventListener('pointerup', e => {
    if (!down) return; const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), dt = performance.now() - down.t; const d = down; down = null;
    if (moved > 8 || dt > 600 || d.n > 1) return;
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObject(terrain, false)[0];
    if (opts.placing && hit && opts.onPlace) { opts.onPlace(+(hit.point.x / S + 0.5).toFixed(4), +(hit.point.z / S + 0.5).toFixed(4)); return; }
    select(null);
  });
  const keys = {};
  const kd = e => { if (/^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName)) return; keys[e.key.toLowerCase()] = true; if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(e.key.toLowerCase())) e.preventDefault(); };
  const ku = e => { keys[e.key.toLowerCase()] = false; };
  window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
  function zoomBy(f) { const off = camera.position.clone().sub(controls.target); const d = Math.min(controls.maxDistance, Math.max(controls.minDistance, off.length() * f)); camera.position.copy(controls.target).add(off.setLength(d)); }

  // --- sizing
  function resize() { const w = root.clientWidth || 1, h = root.clientHeight || 1; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); if (typeof globe !== 'undefined') globe.resize(w, h); }
  const ro = new ResizeObserver(resize); ro.observe(root);

  // --- the globe: zoom out past the map and Marrow turns into a planet the known lands are a speck on
  const globe = makeGlobe(renderer, { albedoSrc: T.texture, heightAt: D.at, depth: depthTex, glow: terrainMat.uniforms.uGlow.value }, pins);
  const G = globe.G;
  let mode = 'map', outAcc = 0, outT = 0;
  const glEl = document.createElement('div'); glEl.className = 'wm-gl'; glEl.innerHTML = '<i></i><span>The Known Lands</span>'; glEl.style.display = 'none'; root.appendChild(glEl);
  const cap = document.createElement('div'); cap.className = 'wm-cap'; cap.style.display = 'none';
  cap.innerHTML = '<b>Marrow</b><br>About as wide as Jupiter. Everything anyone knows is the marked corner — the rest is uncharted.'; root.appendChild(cap);
  const flash = document.createElement('div'); flash.className = 'wm-flash'; root.appendChild(flash);
  let toastEl = null;
  function toast(t) { if (toastEl) toastEl.remove(); toastEl = document.createElement('div'); toastEl.className = 'wm-toast'; toastEl.textContent = t; root.appendChild(toastEl); const me = toastEl; setTimeout(() => { me.style.opacity = 0; setTimeout(() => me.remove(), 450); }, 1800); }
  function doFlash() { flash.style.transition = 'none'; flash.style.background = skyU.uNight.value > 0.5 ? '#0b0e16' : '#8ea3b8'; flash.style.opacity = 1; flash.getBoundingClientRect(); flash.style.transition = ''; flash.style.opacity = 0; }
  function showGlobeUI(on) {
    overlay.style.display = on ? 'none' : ''; compass.style.display = on ? 'none' : ''; cap.style.display = on ? '' : 'none';
    glEl.style.display = on ? '' : 'none'; if (on) { select(null); closeMenu(); }
    controls.enabled = !on;
  }
  function toGlobe(alt) {
    if (opts.placing || mode === 'globe') return;
    const t = controls.target, ll = latLonOf(mapToDir(t.x / S + 0.5, t.z / S + 0.5));
    G.lat = ll.lat; G.lon = ll.lon; G.alt = ALT_HAND * 1.06; G.roll = -controls.getAzimuthalAngle(); G.anim = null;
    mode = 'globe'; outAcc = 0; showGlobeUI(true); doFlash();
    if (alt) G.anim = { from: { lat: G.lat, lon: G.lon, alt: G.alt }, to: { lat: G.lat, lon: G.lon, alt }, t: 0, dur: 1.6 };
  }
  function toMap(x, y) {
    if (mode === 'map') return;
    if (x == null) { const m = dirToMap(dirOf(G.lat, G.lon)); x = Math.min(0.9, Math.max(0.1, m.x)); y = Math.min(0.9, Math.max(0.1, m.y)); }
    mode = 'map'; G.anim = null; showGlobeUI(false); doFlash();
    controls.target.copy(toWorld(x, y, 0));
    camera.position.copy(controls.target).add(new THREE.Vector3().setFromSphericalCoords(controls.maxDistance * 0.96, 0.36, 0));
    controls.update();
  }
  function globeZoom(f) {
    if (G.anim) return;
    if (f < 1) {   // zooming in steers toward the known lands — nothing else is charted
      const k = Math.min(1, (1 - f) * 2.4 * sstep(1.0, 0.05, G.alt));
      G.lat += (LAT0 - G.lat) * k; G.lon += wrapAng(LON0 - G.lon) * k;
    }
    G.alt = Math.min(ALT_MAX, Math.max(ALT_HAND, G.alt * f));
    if (G.alt <= ALT_HAND * 1.001) {
      const ang = dirOf(G.lat, G.lon).angleTo(globe.C);
      if (ang < GW * 0.45) toMap(); else toast('Uncharted — nothing has been written here yet.');
    }
  }
  function flyDown() {
    if (mode !== 'globe') return;
    G.anim = { from: { lat: G.lat, lon: G.lon, alt: G.alt }, to: { lat: LAT0, lon: LON0, alt: ALT_HAND }, t: 0, dur: Math.min(3, 1.2 + Math.log(G.alt / ALT_HAND) * 0.3), done: () => toMap(0.5, 0.5) };
  }
  glEl.addEventListener('click', ev => { ev.stopPropagation(); if (dragged < 6) flyDown(); });
  // wheel: in the map, keep scrolling out past the farthest view to reach the globe; on the globe, zoom
  root.addEventListener('wheel', e => {
    if (e.target.closest && e.target.closest('.wm-menu,.wm-card')) return;
    if (mode === 'globe') { e.preventDefault(); e.stopImmediatePropagation(); globeZoom(Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0016))); return; }
    const dist = camera.position.distanceTo(controls.target);
    if (e.deltaY > 0 && dist >= controls.maxDistance * 0.985) { if (++outAcc >= 3) toGlobe(); } else outAcc = 0;
  }, { capture: true, passive: false });
  // touch and mouse on the globe: drag to turn it, pinch to zoom; pinching out past the map's farthest view reaches the globe
  const ptrs = new Map(); let pinch0 = 0, dragged = 0;
  const onUI = e => e.target.closest && e.target.closest('button,.wm-menu,.wm-card,.wm-banner');
  const pdist = () => { const a = [...ptrs.values()]; return a.length < 2 ? 0 : Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y); };
  root.addEventListener('pointerdown', e => { if (onUI(e)) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); pinch0 = pdist(); dragged = 0; if (mode === 'globe') G.anim = null; });
  root.addEventListener('pointermove', e => {
    const p = ptrs.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; dragged += Math.abs(dx) + Math.abs(dy);
    if (ptrs.size === 2) {
      const d = pdist();
      if (pinch0 && d) {
        if (mode === 'globe') globeZoom(pinch0 / d);
        else if (d < pinch0 * 0.985 && camera.position.distanceTo(controls.target) >= controls.maxDistance * 0.985) { outT += pinch0 / d - 1; if (outT > 0.12) { outT = 0; toGlobe(); } }
      }
      pinch0 = d; return;
    }
    if (mode === 'globe' && ptrs.size === 1) {
      const k = 0.85 * Math.min(G.alt, 1.6) / (root.clientHeight || 1);
      G.lat = Math.max(-1.45, Math.min(1.45, G.lat + dy * k)); G.lon -= dx * k / Math.max(0.2, Math.cos(G.lat));
    }
  });
  const pend = e => { ptrs.delete(e.pointerId); pinch0 = pdist(); };
  root.addEventListener('pointerup', pend); root.addEventListener('pointercancel', pend);
  resize();

  // --- time of day
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z).normalize();
  const cmix = (a, b, t) => new THREE.Color(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
  const sstep = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
  function setTime(t, day) {
    const th = Math.PI * 2 * (t - 0.25);
    const sun = v3(Math.cos(th) * 0.92, Math.sin(th), 0.38);
    const wTh = Math.PI * 2 * (t - 0.25 + 0.5 + day / 29.5), eTh = Math.PI * 2 * (t - 0.25 + 0.42 + day / 9);
    const widow = v3(Math.cos(wTh) * 0.9, Math.sin(wTh), 0.25), ember = v3(Math.cos(eTh) * 0.85, Math.sin(eTh), 0.5);
    const dayness = sstep(-0.12, 0.22, sun.y), dusk = sstep(0.35, 0.02, Math.abs(sun.y)) * sstep(-0.2, 0.05, sun.y);
    U.uSunDir.value.copy(sun);
    U.uSunCol.value.copy(cmix([1.0, 0.52, 0.28], [1.0, 0.95, 0.86], sstep(0.0, 0.4, sun.y)).multiplyScalar(dayness));
    U.uAmbSky.value.copy(cmix([0.10, 0.12, 0.2], [0.62, 0.66, 0.72], dayness));
    U.uAmbGround.value.copy(cmix([0.05, 0.05, 0.07], [0.42, 0.39, 0.33], dayness));
    const wv = sstep(-0.05, 0.1, widow.y), ev = sstep(-0.05, 0.1, ember.y), night = 1 - dayness;
    U.uMoonDir.value.copy(wv >= ev ? widow : ember);
    U.uMoonCol.value.setRGB(0.22 * wv * night + 0.20 * ev * night, 0.26 * wv * night + 0.06 * ev * night, 0.36 * wv * night + 0.04 * ev * night);
    const hor = cmix(cmix([0.05, 0.06, 0.1], [0.70, 0.73, 0.76], dayness).toArray(), [0.78, 0.52, 0.38], dusk * 0.8);
    U.uFogCol.value.copy(hor);
    skyU.uHorizon.value.copy(hor); skyU.uTop.value.copy(cmix([0.01, 0.015, 0.04], [0.33, 0.47, 0.64], dayness));
    skyU.uWidow.value.copy(widow); skyU.uEmber.value.copy(ember); skyU.uNight.value = night; skyU.uWidowVis.value = wv; skyU.uEmberVis.value = ev;
    waterMat.uniforms.uSky.value.copy(cmix(hor.toArray(), skyU.uTop.value.toArray(), 0.5));
    const cc = cmix([0.32, 0.33, 0.4], [1, 0.98, 0.95], dayness); const dc = cmix(cc.toArray(), [1.0, 0.7, 0.55], dusk * 0.7);
    clouds.children.forEach(c => c.material.color.copy(dc));
    terrainMat.uniforms.uLava.value = 0.7 + 0.5 * night;
    const hours = Math.floor(t * 26), mins = Math.floor((t * 26 - hours) * 60);
    timeEl.textContent = (TIMES[timeMode][0] === 'live' ? '' : TIMES[timeMode][2] + ' · ') + String(hours).padStart(2, '0') + ':' + String(mins).padStart(2, '0') + (wv > 0.5 && night > 0.5 ? ' · the Widow is up' : '') + (ev > 0.5 && night > 0.5 ? (wv > 0.5 ? ', the Ember too' : ' · the Ember is up') : '');
  }

  // --- the frame loop
  const tmp = new THREE.Vector3();
  let last = performance.now(), raf = 0, alive = true, timeTick = 0;
  function frame(now) {
    if (!alive) return;
    raf = requestAnimationFrame(frame);
    step(now);
  }
  function step(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    U.uTime.value += dt;
    if (TIMES[timeMode][0] === 'live') { clock += dt / DAY_SECONDS; if (clock >= 1) { clock -= 1; dayNo++; } }
    timeTick += dt; if (timeTick > 0.25) { setTime(clock, dayNo); timeTick = 0; }

    if (mode === 'globe') {
      const tk = dt * 1.1 * Math.min(G.alt, 1.4);
      if (keys.w || keys.arrowup) G.lat = Math.min(1.45, G.lat + tk); if (keys.s || keys.arrowdown) G.lat = Math.max(-1.45, G.lat - tk);
      if (keys.d || keys.arrowright) G.lon += tk / Math.cos(G.lat); if (keys.a || keys.arrowleft) G.lon -= tk / Math.cos(G.lat);
      if (keys['+'] || keys['='] || keys.r) globeZoom(1 - dt * 1.4); if (keys['-'] || keys.f) globeZoom(1 + dt * 1.4);
      globe.update(dt, clock, dayNo + clock, layers.clouds);
      const w = root.clientWidth, h = root.clientHeight, sp = G.alt > 0.045 ? globe.project(globe.C, w, h) : null;
      if (sp) { glEl.style.display = ''; glEl.style.transform = `translate(${sp.x}px,${sp.y}px)`; glEl.style.opacity = sstep(0.045, 0.12, G.alt); } else glEl.style.display = 'none';
      cap.style.opacity = sstep(0.12, 0.5, G.alt);
      return;
    }

    // keyboard: pan, turn, zoom
    const az = controls.getAzimuthalAngle(), sp = camera.position.distanceTo(controls.target) * 0.9 * dt;
    const fwd = new THREE.Vector3(-Math.sin(az), 0, -Math.cos(az)), right = new THREE.Vector3(Math.cos(az), 0, -Math.sin(az));
    const mv = new THREE.Vector3();
    if (keys.w || keys.arrowup) mv.add(fwd); if (keys.s || keys.arrowdown) mv.sub(fwd);
    if (keys.d || keys.arrowright) mv.add(right); if (keys.a || keys.arrowleft) mv.sub(right);
    if (mv.lengthSq()) { mv.setLength(sp); controls.target.add(mv); camera.position.add(mv); }
    if (keys.q || keys.e) { const ang = (keys.q ? 1 : -1) * dt * 1.2; const off = camera.position.clone().sub(controls.target); off.applyAxisAngle(new THREE.Vector3(0, 1, 0), ang); camera.position.copy(controls.target).add(off); }
    if (keys['+'] || keys['='] || keys.r) zoomBy(1 - dt * 1.5);
    if (keys['-'] || keys.f) { if (camera.position.distanceTo(controls.target) >= controls.maxDistance * 0.985) { outT += dt; if (outT > 0.4) { outT = 0; toGlobe(); } } else zoomBy(1 + dt * 1.5); }
    if (!opts.placing) controls.maxPolarAngle = 1.32 - 0.92 * sstep(700, 1120, camera.position.distanceTo(controls.target));

    if (fly) {
      fly.t = Math.min(1, fly.t + dt / 1.2); const k = fly.t < 0.5 ? 4 * fly.t ** 3 : 1 - (-2 * fly.t + 2) ** 3 / 2;
      controls.target.lerpVectors(fly.from, fly.to, k);
      camera.position.copy(controls.target).add(fly.dir.clone().multiplyScalar(fly.d0 + (fly.d1 - fly.d0) * k));
      if (fly.t >= 1) fly = null;
    }
    if (turnTo !== null) {
      const cur = controls.getAzimuthalAngle(); let diff = turnTo - cur; diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      const step = diff * Math.min(1, dt * 6); const off = camera.position.clone().sub(controls.target); off.applyAxisAngle(new THREE.Vector3(0, 1, 0), step); camera.position.copy(controls.target).add(off);
      if (Math.abs(diff) < 0.002) turnTo = null;
    }
    controls.update();
    // keep the view over the map and above the ground
    const lim = S * 0.56;
    const cx = Math.max(-lim, Math.min(lim, controls.target.x)), cz = Math.max(-lim, Math.min(lim, controls.target.z));
    if (cx !== controls.target.x || cz !== controls.target.z) { tmp.set(cx - controls.target.x, 0, cz - controls.target.z); controls.target.add(tmp); camera.position.add(tmp); }
    const gt = Math.max(0, D.at(controls.target.x / S + 0.5, controls.target.z / S + 0.5)) * HS;
    controls.target.y += (gt - controls.target.y) * Math.min(1, dt * 3);
    const gc = Math.max(0, D.at(camera.position.x / S + 0.5, camera.position.z / S + 0.5)) * HS + 6;
    if (camera.position.y < gc) camera.position.y = gc;
    compass.querySelector('svg').style.transform = `rotate(${controls.getAzimuthalAngle()}rad)`;

    const dist = camera.position.distanceTo(controls.target);
    U.uFogDensity.value = 0.62 / (dist + 650);
    terrainMat.uniforms.uSeam.value = layers.seams ? (0.32 + 0.16 * Math.sin(U.uTime.value * 0.9)) * (0.6 + 0.6 * skyU.uNight.value) : 0;
    terrainMat.uniforms.uCloudOff.value.set(U.uTime.value * 0.004, U.uTime.value * 0.0016);
    terrainMat.uniforms.uCloudAmt.value = layers.clouds ? 0.32 : 0;

    // clouds drift and wrap; thin out when the camera is among them
    clouds.visible = layers.clouds; routes.visible = layers.routes;
    clouds.children.forEach(c => {
      c.position.x += dt * 6; c.position.z += dt * 2.4;
      if (c.position.x > 760) c.position.x -= 1520; if (c.position.z > 760) c.position.z -= 1520;
      const dc = camera.position.distanceTo(c.position);
      c.material.opacity = c.userData.base * sstep(70, 260, dc) * (0.45 + 0.55 * sstep(150, 600, dist));
    });
    mists.visible = layers.clouds;
    mists.children.forEach(m => { m.rotation.y += m.userData.spin * dt; m.material.color.setScalar(0.35 + 0.6 * (1 - skyU.uNight.value)); if (m.userData.drift !== undefined) m.position.x += Math.sin(U.uTime.value * 0.05 + m.userData.drift) * dt * 2; });
    plumes.forEach(pl => {
      const p = pl.pts.geometry.attributes.position, a = pl.pts.geometry.attributes.aAge;
      for (let i = 0; i < a.count; i++) {
        let g = a.array[i] + dt / pl.life; if (g >= 1) g -= 1; a.array[i] = g; const s = pl.st[i];
        p.array[i * 3] = pl.top.x + s.dx * (2 + g * 18) + g * 36; p.array[i * 3 + 1] = pl.top.y + g * pl.rise * s.v * 2.2; p.array[i * 3 + 2] = pl.top.z + s.dz * (2 + g * 18) + g * 14;
      }
      p.needsUpdate = true; a.needsUpdate = true;
      pl.pts.material.uniforms.uScale.value = renderer.domElement.height * 0.9;
      pl.pts.visible = layers.clouds;
    });

    renderer.render(scene, camera);

    // markers follow their spots on the ground
    const w = root.clientWidth, h = root.clientHeight;
    marks.forEach(m => {
      tmp.copy(m.w).project(camera);
      const behind = tmp.z > 1 || tmp.x < -1.3 || tmp.x > 1.3 || tmp.y < -1.3 || tmp.y > 1.3;
      if (behind) { m.el.style.display = 'none'; return; }
      m.el.style.display = '';
      const sx = (tmp.x * 0.5 + 0.5) * w, sy = (-tmp.y * 0.5 + 0.5) * h;
      const k = m.pin.kind, md = camera.position.distanceTo(m.w);
      if (k === 'region' || k === 'sea' || (k === 'feature' && !m.pin.ref)) {
        const vis = !layers.labels ? 0 : k === 'region' ? sstep(220, 420, dist) : k === 'sea' ? sstep(200, 380, dist) : sstep(700, 420, dist) * sstep(60, 140, dist);
        m.el.style.opacity = vis; m.el.style.transform = `translate(${sx}px,${sy}px) translate(-50%,-50%)`;
      } else {
        m.el.style.transform = `translate(${sx}px,${sy}px)`;
        if (m.label) m.label.style.opacity = !layers.labels ? 0 : (m === selected || md < 380 || (k === 'place' && /capital/i.test(m.pin.type || '') && dist < 900)) ? 1 : 0;
        m.el.style.opacity = k === 'feature' ? sstep(800, 500, dist) : 1;
      }
    });
  }
  setTime(clock, dayNo);
  if (opts.view && opts.view.globe && !opts.placing) { toGlobe(); Object.assign(G, opts.view.globe); flash.style.opacity = 0; }
  raf = requestAnimationFrame(frame);

  return {
    flyTo(name) { const m = marks.find(x => x.pin.name === name); if (m) { if (mode === 'globe') toMap(m.pin.x, m.pin.y); select(m); flyTo(m.w, 170); } },
    globe(alt, lat, lon) { if (mode !== 'globe') toGlobe(); G.anim = null; if (alt) G.alt = alt; if (lat != null) G.lat = lat; if (lon != null) G.lon = lon; },
    mode() { return mode; },
    view() { if (mode === 'globe') return { globe: { lat: G.lat, lon: G.lon, alt: G.alt } }; const t = controls.target; return { x: t.x / S + 0.5, y: t.z / S + 0.5, dist: camera.position.distanceTo(t), az: controls.getAzimuthalAngle(), polar: controls.getPolarAngle() }; },
    renderOnce(t) { if (t != null) { timeMode = 1; clock = t; } setTime(clock, dayNo); last = performance.now() - 16; step(performance.now()); },
    pause() { alive = false; cancelAnimationFrame(raf); },
    unmount() {
      alive = false; cancelAnimationFrame(raf); ro.disconnect();
      window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku);
      controls.dispose(); globe.dispose();
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { Object.values(o.material.uniforms || {}).forEach(u => u && u.value && u.value.isTexture && u.value.dispose()); if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
      renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { }
      root.remove();
    },
  };
}
