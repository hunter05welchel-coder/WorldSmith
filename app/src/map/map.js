/* Worldsmith's 3D map of Marrow. Built into app/src/main/assets/map.bundle.js with `npm run map`.
   The land (real heights in metres and what covers the ground) comes from map/terrain.js and, once loaded,
   the finer map/terrain-hd.js, both made by tools/make_terrain.py. The land is painted in land.js; the
   calendar, sun and moons come from canon in calendar.js.
   Map coordinates are 0..1 west→east (x) and north→south (y); entries store them ×100 as "Map pin: x, y". */
import * as THREE from 'three';
import { makeTraffic } from './traffic.js';
import { makeCloudPass } from './weather-render.js';
import { makeTrafficRender } from './traffic-render.js';
import { rebaseOrbitCamera, panScaleForDistance, keyboardPanSpeed } from './camera-motion.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { makeGlobe, frameAt, dirOf, northOf2, latLonOf, wrapAng, W as GW, LAT0, LON0, ALT_HAND, ALT_MAX, PLANET_KM, MAP_KM, MAP_FRAME_KM } from './globe.js';
import { BEASTS, placeOf, loadBeast, face, makeSea } from './beasts.js';
import { makeMind, makeDriver } from './life.js';
import { makeTitans } from './titans.js';
import { makeWeather } from './weather.js';
import { makeSkyWeather } from './weather-render.js';
import { wxUniforms } from './weather-glsl.js';
import { makeWeatherSound, SOUND_CREDITS } from './weather-sound.js';
import { readLand, MASKS } from './data.js';
import { makeLand, seasonColours, S, UNIT, EX, REALM_COLOURS, REALM_NAMES } from './land.js';
import { seasonAt, dateText, dateOf, stillnessAbs, SEASON_PREVIEW, DAY_HOURS } from './calendar.js';
import { skyAt } from './sky.js';
import { makeSkyDome } from './sky-render.js';

const CSS = `
.wm-ti{position:absolute;pointer-events:auto;cursor:pointer;transform:translate(-4px,-4px)}.wm-ti i{display:block;width:8px;height:8px;border-radius:50%;background:#b991ff;box-shadow:0 0 8px #9a6bff}.wm-ti span{position:absolute;left:12px;top:-5px;white-space:nowrap;font:italic 600 11.5px Georgia,serif;color:#e6dbff;text-shadow:0 1px 3px #000,0 0 8px #000}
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
.wm-star{position:absolute;left:0;top:0;font:italic 400 13px/1 Georgia,serif;letter-spacing:.06em;color:rgba(232,206,150,.88);text-shadow:0 1px 3px #000,0 0 10px rgba(0,0,0,.9);white-space:nowrap;padding:6px 8px;margin:-12px 0 0 -8px;background:none;border:0;cursor:pointer;transition:opacity .4s}
.wm-star.sel{color:#ffe7ad}
.wm-rg.ft{font-size:13px;letter-spacing:.14em;text-transform:none;font-style:italic;color:rgba(235,225,205,.85)}
.wm-ui{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:7px;z-index:3}
.wm-ui button,.wm-btn{width:42px;height:42px;border-radius:12px;background:rgba(20,17,15,.86);border:1px solid #3a302a;color:#efe7da;font-size:19px;display:grid;place-items:center;padding:0}
.wm-ui button.on{border-color:#a3342b;color:#ffd98a}
.wm-compass{position:absolute;left:10px;top:10px;width:46px;height:46px;border-radius:23px;background:rgba(20,17,15,.86);border:1px solid #3a302a;z-index:3;display:grid;place-items:center}
.wm-compass svg{width:34px;height:34px;transition:none}
.wm-time{position:absolute;left:62px;top:16px;max-width:calc(100% - 130px);font:12px system-ui;color:#cfc3b3;background:rgba(20,17,15,.75);padding:5px 9px;border-radius:10px;border:1px solid #3a302a;z-index:3}
.wm-card{position:absolute;left:10px;right:10px;bottom:10px;z-index:4;background:rgba(24,20,18,.96);border:1px solid #3a302a;border-radius:14px;padding:10px;display:flex;gap:10px;align-items:center;max-width:560px;margin:0 auto}
.wm-card img{width:64px;height:84px;object-fit:cover;border-radius:8px;flex:none;background:#000}
.wm-card .t{font:400 18px Georgia,serif;color:#efe7da}.wm-card .s{font:12.5px system-ui;color:#9b8f82;margin-top:2px}.wm-card .scale{font:11px/1.35 system-ui;color:#c8b89f;margin-top:5px}.wm-card .structures{font:10.5px/1.3 system-ui;color:#9f9688;margin-top:4px}
.wm-card .lines{font:11.5px/1.4 system-ui;color:#c8b89f;margin-top:5px}.wm-card .lines b{color:#9b8f82;font-weight:600}.wm-card .b{flex:1;min-width:0}.wm-card .wm-row{display:flex;gap:8px;margin-top:8px}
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
.wm-gl.lev i{border-color:#b9d7ff;box-shadow:0 0 12px rgba(160,200,255,.6);animation-duration:3.6s}
.wm-gl.lev span{color:#d6e6ff}
.wm-gp{position:absolute;left:0;top:0;z-index:2;cursor:pointer;will-change:transform;white-space:nowrap;transition:opacity .3s}
.wm-gp.place i{position:absolute;left:-4px;top:-4px;width:8px;height:8px;border-radius:50%;background:#f3e2b4;box-shadow:0 0 6px rgba(0,0,0,.9)}
.wm-gp.place span{position:absolute;left:9px;top:-8px;font:600 12px system-ui;color:#f6ead0;text-shadow:0 1px 3px #000,0 0 8px #000}
.wm-gp.land span{position:absolute;transform:translate(-50%,-50%);font:500 15px Georgia,serif;letter-spacing:.3em;text-transform:uppercase;color:rgba(245,236,220,.9);text-shadow:0 1px 3px #000,0 0 12px rgba(0,0,0,.8)}
.wm-gp.sea span{position:absolute;transform:translate(-50%,-50%);font:italic 400 13px Georgia,serif;letter-spacing:.12em;color:rgba(190,214,232,.85);text-shadow:0 1px 3px #000}
.wm-gp.isles span,.wm-gp.feature span{position:absolute;transform:translate(-50%,-50%);font:italic 400 12px Georgia,serif;letter-spacing:.08em;color:rgba(235,225,205,.85);text-shadow:0 1px 3px #000,0 0 8px #000}
.wm-cap.sea{pointer-events:auto;cursor:pointer}
.wm-flash{position:absolute;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .45s ease-out}
.wm-toast{position:absolute;left:50%;bottom:70px;transform:translateX(-50%);z-index:6;background:rgba(24,20,18,.95);border:1px solid #3a302a;color:#efe7da;font:13px system-ui;padding:8px 12px;border-radius:10px;pointer-events:none;transition:opacity .4s}
.wm-msg{position:absolute;inset:0;display:grid;place-items:center;color:#9b8f82;font:14px system-ui;text-align:center;padding:30px}
.wm-menu .chips{display:flex;flex-wrap:wrap;gap:6px;padding:4px 8px 8px}
.wm-menu .chips button{display:inline-block;width:auto;padding:7px 10px;border:1px solid #3a302a;border-radius:9px;font:13px system-ui}
.wm-menu .chips button.on,.wm-menu button.on{border-color:#a3342b;color:#ffd98a}
.wm-legend{position:absolute;left:10px;bottom:10px;z-index:2;background:rgba(20,17,15,.85);border:1px solid #3a302a;border-radius:10px;padding:7px 9px;font:11.5px/1.5 system-ui;color:#e6dccd;max-width:62%;pointer-events:none}
.wm-legend i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.wm-legend .note{font:10.5px/1.3 system-ui;color:#b9ad9e;border-top:1px solid #3a302a;margin-top:5px;padding-top:5px}
.wm-goods{position:absolute;left:0;top:0;pointer-events:none;display:flex;flex-wrap:wrap;justify-content:center;gap:3px;width:200px;margin-left:-100px;transition:opacity .3s}
.wm-goods span{font:600 10.5px/1 system-ui;color:#f3e6c8;background:rgba(40,30,18,.82);border:1px solid rgba(214,170,92,.55);border-radius:8px;padding:3px 6px;white-space:nowrap}
.wm-menu .note{font:11.5px/1.35 system-ui;color:#9b8f82;padding:2px 10px 8px;max-width:230px}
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


/* ---------------------------------------------------------------- helpers */
const v3 = (a) => new THREE.Vector3(a[0], a[1], a[2]).normalize();
const cmix = (a, b, t) => new THREE.Color(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
const sstep = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function rnd(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

/* the sky (sun, moons, stars, galaxy, the light of the air) is drawn by sky-render.js from the model in sky.js */
const routeVS = `attribute vec3 aNext; attribute float aSide; attribute float aDist;
uniform vec2 uRes; uniform float uWidth, uWorldW, uWorldW2, uLen; varying float vSide; varying float vDist;
void main(){
  vec4 va = viewMatrix*vec4(position, 1.0), vb = viewMatrix*vec4(aNext, 1.0);
  va.xyz *= 0.996; vb.xyz *= 0.996;                       // sit just above the ground
  vec4 a = projectionMatrix*va, b = projectionMatrix*vb;
  vec2 dir = normalize((b.xy/b.w - a.xy/a.w)*uRes + vec2(1e-5, 0.0));
  float worldPx = mix(uWorldW, uWorldW2, clamp(aDist/uLen, 0.0, 1.0))*projectionMatrix[1][1]*uRes.y*0.5/a.w;   // real width, if it has one
  a.xy += vec2(-dir.y, dir.x)*aSide*max(uWidth, worldPx)*2.0/uRes*a.w;
  gl_Position = a; vSide = aSide; vDist = aDist;
}`;
const routeFS = `uniform vec3 uCol, uEdge; uniform float uDash, uDashed, uNight; varying float vSide; varying float vDist;
void main(){
  float s = abs(vSide);
  vec3 c = mix(uEdge, uCol, smoothstep(0.8, 0.45, s))*(1.0 - 0.45*uNight);
  float a = smoothstep(1.0, 0.75, s)*0.92;
  if (uDashed > 0.5) a *= smoothstep(0.38, 0.45, fract(vDist/uDash));
  gl_FragColor = vec4(c, a);
}`;
const smokeVS = `attribute float aAge; attribute float aSize; uniform float uScale; varying float vA;
void main(){ vA = aAge; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = aSize*uScale/(-mv.z); gl_Position = projectionMatrix*mv; }`;
const smokeFS = `uniform vec3 uCol; uniform float uOpacity; varying float vA;
void main(){ vec2 p = gl_PointCoord*2.0-1.0; float r = dot(p,p); if(r>1.0) discard; float a = (1.0-r)*(1.0-r)*sin(vA*3.14159)*uOpacity; gl_FragColor = vec4(uCol, a); }`;

/* ---------------------------------------------------------------- the painted map for the globe */
function globeTextures(L, T) {
  const glassy = !!(T && T.ichor);   // a Seam crossing: its 'volcanic' layer is ichor-glass, and its cracks don't glow like lava from orbit
  const n = L.sn, P = L.planes, cv = document.createElement('canvas'); cv.width = cv.height = n;
  const g = cv.getContext('2d'), id = g.createImageData(n, n), px = id.data;
  const margin = (1 - MAP_KM / MAP_FRAME_KM) / 2;
  const sample = (data, size, x, y) => {
    const u = Math.max(0, Math.min(1, x / (n - 1))), v = Math.max(0, Math.min(1, y / (n - 1)));
    const sx = margin * (size - 1) + u * (size - 1) * (1 - 2 * margin);
    const sy = margin * (size - 1) + v * (size - 1) * (1 - 2 * margin);
    const x0 = Math.floor(sx), y0 = Math.floor(sy), x1 = Math.min(size - 1, x0 + 1), y1 = Math.min(size - 1, y0 + 1);
    const fx = sx - x0, fy = sy - y0;
    const a = data[y0 * size + x0] * (1 - fx) + data[y0 * size + x1] * fx;
    const b = data[y1 * size + x0] * (1 - fx) + data[y1 * size + x1] * fx;
    return a * (1 - fy) + b * fy;
  };
  const at = (k, x, y) => sample(P[k], n, x, y) / 255;
  const C = { grass: [0.40, 0.48, 0.24], forest: [0.15, 0.25, 0.14], farm: [0.56, 0.52, 0.30], rock: [0.45, 0.42, 0.38], marsh: [0.30, 0.34, 0.20],
    sand: [0.78, 0.70, 0.52], volcanic: glassy ? [0.17, 0.10, 0.23] : [0.13, 0.11, 0.10], barrens: [0.72, 0.45, 0.22], tundra: [0.52, 0.53, 0.44], water: [0.17, 0.30, 0.36], ice: [0.90, 0.93, 0.97], urban: [0.50, 0.36, 0.30] };
  const depth = new Uint8Array(n * n), glow = new Uint8Array(n * n), heights = new Uint16Array(n * n);
  const hn = L.n, H = (x, y) => sample(L.h, hn, x, y), metresPerPixel = MAP_KM * 1000 / n;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const i = y * n + x, h = H(x, y);
    let c;
    if (h < 0) {
      const k = Math.min(1, -h / 1800);
      c = [0.17 + (0.03 - 0.17) * k, 0.50 + (0.10 - 0.50) * k, 0.50 + (0.17 - 0.50) * k];
    } else {
      c = C.grass.slice();
      for (const name of ['farm', 'forest', 'marsh', 'sand', 'barrens', 'tundra', 'volcanic', 'rock', 'urban', 'ice', 'water']) {   // the globe's own palette, so a region's edge meets it
        const w = at(MASKS.indexOf(name), x, y); if (w > 0) c = c.map((v, j) => v + (C[name][j] - v) * w);
      }
      if (h > 3000) c = c.map((v, j) => v + (0.92 - v) * Math.min(1, (h - 3000) / 800));
      const sh = Math.max(0.6, Math.min(1.3, 1 + (H(x - 1, y) - H(x + 1, y) + H(x, y - 1) - H(x, y + 1)) / metresPerPixel * 1.2));
      c = c.map(v => v * sh);
    }
    px[i * 4] = Math.min(255, c[0] * 255); px[i * 4 + 1] = Math.min(255, c[1] * 255); px[i * 4 + 2] = Math.min(255, c[2] * 255); px[i * 4 + 3] = 255;
    depth[i] = Math.max(0, Math.min(255, Math.round(-h / 2000 * 255)));
    heights[i] = THREE.DataUtils.toHalfFloat(Math.max(0, h));   // metres, for the globe's relief
    glow[i] = glassy ? 0 : Math.round(sample(P[MASKS.indexOf('glow')], n, x, y));
  }
  g.putImageData(id, 0, 0);
  const albedo = new THREE.CanvasTexture(cv); albedo.colorSpace = THREE.NoColorSpace; albedo.flipY = false; albedo.anisotropy = 4;
  const dt = (d) => { const t = new THREE.DataTexture(d, n, n, THREE.RedFormat, THREE.UnsignedByteType); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
  const ht = new THREE.DataTexture(heights, n, n, THREE.RedFormat, THREE.HalfFloatType); ht.magFilter = ht.minFilter = THREE.LinearFilter; ht.needsUpdate = true;
  return { albedo, depth: dt(depth), glow: dt(glow), heights: ht };
}

/* ---------------------------------------------------------------- the map */
export function mount(el, opts) {
  opts = opts || {};
  // the known lands' map, or a region beyond them (opts.region: its terrain is in window.MARROW_REGIONS)
  const T = opts.region ? (window.MARROW_REGIONS || {})[opts.region] : window.MARROW_TERRAIN;
  if (!T || T.v !== 2) { el.innerHTML = '<div class="wm-msg">The map data didn\'t load.</div>'; return { unmount() {} }; }
  if (!document.getElementById('wm-css')) { const st = document.createElement('style'); st.id = 'wm-css'; st.textContent = CSS; document.head.appendChild(st); }
  const root = document.createElement('div'); root.className = 'wm'; el.appendChild(root);
  const msg = document.createElement('div'); msg.className = 'wm-msg'; msg.textContent = 'Loading the map…'; root.appendChild(msg);
  let api = null, dead = false;
  const queued = [];
  const stub = {
    flyTo(name) { if (api) api.flyTo(name); else queued.push(() => api.flyTo(name)); },
    globe(...a) { if (api) api.globe(...a); else queued.push(() => api.globe(...a)); },
    mode() { return api ? api.mode() : 'map'; },
    view() { return api ? api.view() : opts.view; },
    renderOnce(t) { if (api) api.renderOnce(t); },
    setSpatialState(state) { if (api) api.setSpatialState(state); else queued.push(() => api.setSpatialState(state)); },
    pause() { if (api) api.pause(); else queued.push(() => api.pause()); },
    resume() { if (api) api.resume(); else queued.push(() => api.resume()); },
    ready() { return !!api; },
    unmount() { dead = true; if (api) api.unmount(); else root.remove(); },
  };
  if (typeof DecompressionStream === 'undefined') { msg.textContent = 'This device is too old to open the map.'; return stub; }
  readLand(T).then(L => {
    if (dead) return;
    msg.remove();
    try { api = build(root, T, L, opts); } catch (e) { console.error(e); root.innerHTML = '<div class="wm-msg">This device can\'t show the 3D map.</div>'; return; }
    for (const k in api) if (!(k in stub)) stub[k] = api[k];
    queued.forEach(f => f());
    if (typeof opts.onReady === 'function') {
      try { opts.onReady(stub); } catch (error) { console.error(error); }
    }
  }).catch(e => { console.error(e); msg.textContent = 'The map data couldn\'t be read.'; });
  return stub;
}

function build(root, T, L, opts) {
  // which map this is: the known lands (RG null) or a region beyond them, and where it sits on the globe
  const RG = T.region ? { id: T.region, name: T.name, lat0: T.lat0, lon0: T.lon0 } : null;
  const FK = frameAt(LAT0, LON0), FR = RG ? frameAt(RG.lat0 * Math.PI / 180, RG.lon0 * Math.PI / 180) : FK;
  const mapToDir = (x, y) => FR.toDir(x, y), dirToMap = d => FR.toMap(d);
  // every map that can be flown down into: the known lands and the regions that have one
  const TARGETS = [{ id: null, name: 'The Known Lands', f: FK }].concat((opts.regions || []).map(r => ({ id: r.id, name: r.name, f: frameAt(r.lat0 * Math.PI / 180, r.lon0 * Math.PI / 180) })));
  const HERE = TARGETS.find(t => t.id === (RG ? RG.id : null)) || TARGETS[0];
  const lowPower = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
    (window.matchMedia && window.matchMedia('(max-width: 700px)').matches &&
      ((navigator.hardwareConcurrency || 4) <= 6 || (navigator.deviceMemory || 4) <= 6));
  const maxDpr = lowPower ? 1 : 1.35;
  const renderer = new THREE.WebGLRenderer({ antialias: !lowPower, powerPreference: lowPower ? 'default' : 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  root.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.5, 90000);
  const U = {
    uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color() }, uAmbSky: { value: new THREE.Color() },
    uAmbGround: { value: new THREE.Color() }, uMoonDir: { value: new THREE.Vector3(0, 1, 0) }, uMoonCol: { value: new THREE.Color(0, 0, 0) },
    uFogCol: { value: new THREE.Color() }, uHazeCol: { value: new THREE.Color() }, uFogDensity: { value: 0.0008 }, uTime: { value: 0 }, uNight: { value: 0 },
  };
  Object.assign(U, wxUniforms());
  const land = makeLand(renderer, L, T, U, lowPower);
  land.uniforms.uKnown.value = RG ? 0 : 1;           // the known lands' own bands (the Ashward, the Rime Freeze) only there
  if (T.ichor) {                                     // a Seam crossing: its glass, and the seven Seams cracked into it
    land.uniforms.uIchor.value = 1; land.uniforms.uIchorC.value.set(T.ichor.c[0], T.ichor.c[1]);
    T.ichor.seams.forEach((sm, i) => { if (i < 7) land.uniforms.uSeams.value[i].set(sm[0], sm[1], sm[2]); });
  }
  scene.add(land.ocean); scene.add(land.mesh);
  const toWorld = (x, y, metres) => new THREE.Vector3((x - 0.5) * S, Math.max(0, metres) * UNIT, (y - 0.5) * S);
  const groundAt = (x, y) => land.groundY(x, y);

  // --- sky
  const skyR = makeSkyDome(U), skyU = skyR.u, sky = skyR.mesh;
  scene.add(sky); scene.add(skyR.stars.points); scene.add(skyR.stars.lines);
  let skyNow = null, moonNow = null; const _fwd = new THREE.Vector3();

  // --- the weather: worked out from the hour and season the map shows, drawn at true cloud heights (weather.js)
  const weather = makeWeather({ realm: L.realm, rn: L.rn, sink: T.sink, pins: opts.pins || [] });
  const sky2 = makeSkyWeather(scene, U, { lowPower, groundAt });
  const sinkInfo = { x: T.sink[0], y: T.sink[1], r: T.sink[2], floor: groundAt(T.sink[0], T.sink[1]) / UNIT };
  let wst = null, wstAbs = -1, wstT = 0, lapseTick = 0;
  const wxBase = { fog: new THREE.Color(), amb: new THREE.Color(), sun: new THREE.Color(), top: new THREE.Color(), haze: new THREE.Color() };
  let wxNow = null;
  const wxSound = makeWeatherSound();
  root.addEventListener('pointerdown', () => { if (layers.sound) wxSound.unlock(); }, true);

  // --- volcano smoke and Hot Wells steam
  const plumes = [];
  function plume(x, y, count, col, size, rise, life) {
    const top = toWorld(x, y, land.heightAt(x, y) + 60);
    const g = new THREE.BufferGeometry(), p = new Float32Array(count * 3), age = new Float32Array(count), sz = new Float32Array(count);
    const st = [];
    for (let i = 0; i < count; i++) { age[i] = i / count; st.push({ v: 0.6 + Math.random() * 0.8, dx: (Math.random() - 0.5) * 2, dz: (Math.random() - 0.5) * 2 }); sz[i] = size * (0.6 + Math.random() * 0.8); }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aAge', new THREE.BufferAttribute(age, 1)); g.setAttribute('aSize', new THREE.BufferAttribute(sz, 1));
    const m = new THREE.ShaderMaterial({ vertexShader: smokeVS, fragmentShader: smokeFS, transparent: true, depthWrite: false,
      uniforms: { uCol: { value: new THREE.Color(col) }, uOpacity: { value: 0.32 }, uScale: { value: 300 } } });
    const pts = new THREE.Points(g, m); pts.frustumCulled = false; scene.add(pts);
    plumes.push({ pts, top, st, life, rise, x, y });
  }
  T.volcanoes.forEach(([x, y, peak]) => plume(x, y, 46, 0x8a847e, 2.5 + peak / 1200, 5 + peak / 900, 14));
  plume(T.hotWells[0], T.hotWells[1], 26, 0xe8e6e0, 1.6, 3, 9);

  // --- roads, river routes, and sea lanes, painted on the land as ribbons that keep their width on screen
  const routes = new THREE.Group(); scene.add(routes);
  const routeU = { uRes: { value: new THREE.Vector2(1, 1) }, uDash: { value: 6 } };
  const STYLE = { road: { col: [0.93, 0.80, 0.55], edge: [0.25, 0.17, 0.10], w: 2.2, dash: 0 },
    sea: { col: [0.90, 0.95, 1.0], edge: [0.10, 0.22, 0.30], w: 1.6, dash: 1 }, river: { col: [0.86, 0.95, 1.0], edge: [0.08, 0.2, 0.28], w: 1.3, dash: 1 },
    water: { col: [0.20, 0.42, 0.48], edge: [0.12, 0.26, 0.30], w: 1.3, dash: 0, ww: 0.09, ww2: 0.32 } };   // the Vell: about 300 yards wide at Greyhallow (canon), wider to the sea
  const drawnPaths = {}, riverPaths = {};
  function buildRoutes() {
    routes.children.slice().forEach(c => { routes.remove(c); c.geometry.dispose(); c.material.dispose(); });
    const rivers = (T.rivers || []).map(([name, pts]) => ({ name, type: 'water', pts, water: true }));
    rivers.concat(opts.routes || []).forEach(r => {
      const kind = r.water ? 'water' : /sea/.test(r.type) ? 'sea' : /river/.test(r.type) ? 'river' : 'road', st = STYLE[kind];
      const pts = [];
      const at = (x, y) => toWorld(x, y, 0).setY(kind === 'road' ? groundAt(x, y) + 0.06 : kind === 'water' ? groundAt(x, y) + 0.04 : 0.03);
      // roads wander a little between the places they join, the way real roads do; sea lanes keep to their line
      const ph = [...r.name].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) % 997, 7);
      for (let i = 0; i < r.pts.length - 1; i++) {
        const [x0, y0] = r.pts[i], [x1, y1] = r.pts[i + 1], len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.ceil(len / 0.0006));
        const nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
        for (let k = 0; k < n; k++) {
          const t = k / n, dk = (i + t) * len * 1000;
          const wob = kind === 'road' ? 0.0016 * Math.sin(Math.PI * t) * (0.6 * Math.sin(dk * 0.07 + ph) + 0.3 * Math.sin(dk * 0.19 + ph * 1.7) + 0.1 * Math.sin(dk * 0.47 + ph * 2.3)) : 0;
          pts.push(at(x0 + (x1 - x0) * t + nx * wob, y0 + (y1 - y0) * t + ny * wob));
        }
      }
      const [xe, ye] = r.pts[r.pts.length - 1]; pts.push(at(xe, ye));
      (r.water ? riverPaths : drawnPaths)[r.name] = pts;
      const N = pts.length, pos = new Float32Array(N * 6), nxt = new Float32Array(N * 6), side = new Float32Array(N * 2), dist = new Float32Array(N * 2), idx = [];
      let d = 0;
      for (let i = 0; i < N; i++) {
        if (i) d += pts[i].distanceTo(pts[i - 1]);
        const p = pts[i], q = i < N - 1 ? pts[i + 1] : p.clone().multiplyScalar(2).sub(pts[i - 1]);
        for (let k = 0; k < 2; k++) { const j = i * 2 + k; pos.set([p.x, p.y, p.z], j * 3); nxt.set([q.x, q.y, q.z], j * 3); side[j] = k ? 1 : -1; dist[j] = d; }
        if (i < N - 1) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aNext', new THREE.BufferAttribute(nxt, 3));
      g.setAttribute('aSide', new THREE.BufferAttribute(side, 1)); g.setAttribute('aDist', new THREE.BufferAttribute(dist, 1)); g.setIndex(idx);
      const m = new THREE.ShaderMaterial({ vertexShader: routeVS, fragmentShader: routeFS, transparent: true, depthWrite: false, side: THREE.DoubleSide,
        uniforms: Object.assign({ uCol: { value: new THREE.Color(...st.col) }, uEdge: { value: new THREE.Color(...st.edge) }, uWidth: { value: st.w }, uDashed: { value: st.dash },
          uWorldW: { value: st.ww || 0 }, uWorldW2: { value: st.ww2 || 0 }, uLen: { value: d || 1 } }, routeU, { uNight: U.uNight }) });
      const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = r.water ? 1 : 2; mesh.userData.w = st.w; routes.add(mesh);
    });
  }
  buildRoutes();

  // --- travellers: the boats, caravans, armies and herds of the world files, where they are at this moment
  const traffic = makeTraffic({ routes: opts.routes || [], pins: opts.pins || [], realm: L.realm, rn: L.rn, heightAt: groundAt });
  const trafR = makeTrafficRender({ scene, U, groundAt, toWorld, landU: land.uniforms, lowPower });
  trafR.setPaths(drawnPaths, riverPaths, opts.routes || []);
  let trafList = [], trafAbs = -1, placedNow = [], following = null, followTick = 0;

  // --- markers and labels
  const overlay = document.createElement('div'); overlay.style.cssText = 'position:absolute;inset:0;pointer-events:none'; root.appendChild(overlay);
  const marks = [];
  let spatialState = opts.spatialState || null;
  const validateSpatialInput = state => {
    if (!state || state.schemaVersion !== 1 || !state.coordinateSystem ||
        state.coordinateSystem.id !== 'marrow-frame-km-v1' ||
        state.coordinateSystem.frameWidthKm !== MAP_FRAME_KM || !Array.isArray(state.features) ||
        !Number.isSafeInteger(state.worldTimeMs) || state.worldTimeMs < 0 ||
        !Number.isSafeInteger(state.lastEventSequence) || state.lastEventSequence < 0) {
      throw new Error('The supplied spatial state does not match the map coordinate contract.');
    }
    if (window.WorldSimulationSpatialState && typeof window.WorldSimulationSpatialState.validateState === 'function') {
      window.WorldSimulationSpatialState.validateState(state);
    }
    if (spatialState && (state.worldId !== spatialState.worldId || state.canonRevision !== spatialState.canonRevision)) {
      throw new Error('Spatial updates must belong to the mounted world and canon revision.');
    }
    return state;
  };
  if (spatialState) validateSpatialInput(spatialState);
  const spatialById = new Map((spatialState ? spatialState.features : [])
    .filter(feature => feature.layer === 'settlement' && feature.geometry && feature.geometry.type === 'Point' &&
      feature.validTime && feature.validTime.fromWorldTimeMs <= spatialState.worldTimeMs &&
      (feature.validTime.toWorldTimeMs == null || spatialState.worldTimeMs < feature.validTime.toWorldTimeMs))
    .map(feature => [feature.id, feature]));
  const pins = (opts.pins || []).map(pin => {
    const feature = pin.entityId && spatialById.get(pin.entityId);
    if (!feature || feature.provenance.sourceType !== 'canon' || feature.status !== 'anchor-only') return pin;
    return Object.assign({}, pin, {
      x: feature.geometry.coordinates[0] / MAP_FRAME_KM,
      y: feature.geometry.coordinates[1] / MAP_FRAME_KM
    });
  });
  (T.seas || []).forEach(([name, x, y]) => pins.push({ name, kind: 'sea', x, y }));
  // in a region's map, its towns that have no canon entry of their own still get their names
  if (RG) (T.towns || []).forEach(([name, x, y]) => { if (!pins.some(p => p.name === name)) pins.push({ name, kind: 'place', type: 'town', x, y, sub: 'One of the Nine Cities of the Ninefold' }); });
  (T.labels || []).forEach(([name, x, y]) => pins.push({ name, kind: 'feature', x, y }));
  const pinPos = (pin) => toWorld(pin.x, pin.y, land.heightAt(pin.x, pin.y)).add(new THREE.Vector3(0, pin.kind === 'region' ? 2.5 : 0.15, 0));
  // Mutable simulation geometry is kept separate from canon-authored map pins.
  // The renderer only draws geometry that already exists in the validated spatial state.
  const spatialRoot = new THREE.Group(); spatialRoot.name = 'simulation-spatial-features'; scene.add(spatialRoot);
  const spatialObjects = new Map();
  const spatialStyles = {
    physical: 0x83b9c8, settlement: 0xe9dfcf, infrastructure: 0xd7b17a,
    sovereignty: 0xb98b72, deFactoControl: 0x9d8bc7, claim: 0xd8bd73,
    disputed: 0xd18b72, historicalBorder: 0x8b969e, undergroundJurisdiction: 0x9a83bd
  };
  const spatialFingerprint = feature => JSON.stringify(feature);
  function disposeSpatialObject(object) {
    if (!object) return;
    spatialRoot.remove(object);
    object.traverse(child => {
      if (child.geometry) child.geometry.dispose();
      if (child.material) child.material.dispose();
    });
  }
  function spatialWorldPoint(coordinate) {
    const x = coordinate[0] / MAP_FRAME_KM, y = coordinate[1] / MAP_FRAME_KM;
    return toWorld(x, y, coordinate.length > 2 ? coordinate[2] : land.heightAt(x, y));
  }
  function makeSpatialObject(feature) {
    const color = spatialStyles[feature.layer] || 0xc8c3ba;
    const group = new THREE.Group(); group.name = feature.id; group.userData.featureId = feature.id;
    group.userData.featureLayer = feature.layer; group.userData.featureName = feature.name;
    const geometry = feature.geometry;
    if (geometry.type === 'Point') {
      const marker = new THREE.Mesh(
        new THREE.SphereGeometry(feature.layer === 'settlement' ? 0.72 : 0.48, 8, 6),
        new THREE.MeshBasicMaterial({ color, depthTest: true })
      );
      marker.position.copy(spatialWorldPoint(geometry.coordinates));
      group.add(marker);
    } else {
      const rings = geometry.type === 'LineString' ? [geometry.coordinates] : geometry.coordinates;
      rings.forEach((ring, ringIndex) => {
        const points = [];
        for (let i = 0; i < ring.length - 1; i++) {
          const a = ring[i], b = ring[i + 1];
          const steps = geometry.type === 'LineString' ? Math.max(1, Math.min(512, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3))) : 1;
          for (let step = 0; step < steps; step++) {
            const t = step / steps;
            points.push(spatialWorldPoint([
              a[0] + (b[0] - a[0]) * t,
              a[1] + (b[1] - a[1]) * t,
              a.length > 2 && b.length > 2 ? a[2] + (b[2] - a[2]) * t : 0
            ]));
          }
        }
        if (ring.length) points.push(spatialWorldPoint(ring[ring.length - 1]));
        const line = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(points),
          new THREE.LineBasicMaterial({ color, transparent: true, opacity: feature.layer === 'historicalBorder' ? 0.55 : 0.88, depthTest: true })
        );
        line.frustumCulled = true; group.add(line);
      });
    }
    return group;
  }
  function syncSpatialState(nextState) {
    validateSpatialInput(nextState);
    const visible = new Map();
    nextState.features.forEach(feature => {
      const valid = feature.validTime && feature.validTime.fromWorldTimeMs <= nextState.worldTimeMs &&
        (feature.validTime.toWorldTimeMs == null || nextState.worldTimeMs < feature.validTime.toWorldTimeMs);
      if (!valid || !feature.geometry || !['Point', 'LineString', 'Polygon'].includes(feature.geometry.type)) return;
      // Existing canon pins already have their own marker and label. Never draw them twice.
      if (feature.provenance && feature.provenance.sourceType === 'canon' && feature.status === 'anchor-only') return;
      visible.set(feature.id, feature);
    });
    for (const [id, current] of spatialObjects) {
      const next = visible.get(id);
      if (!next || spatialFingerprint(next) !== current.fingerprint) {
        disposeSpatialObject(current.object); spatialObjects.delete(id);
      }
    }
    visible.forEach((feature, id) => {
      if (spatialObjects.has(id)) return;
      const object = makeSpatialObject(feature);
      spatialRoot.add(object);
      spatialObjects.set(id, { fingerprint: spatialFingerprint(feature), object });
    });
    spatialState = nextState;
  }
  if (spatialState) syncSpatialState(spatialState);

  pins.forEach(pin => {
    let elm;
    if (pin.kind === 'region' || pin.kind === 'sea' || (pin.kind === 'feature' && !pin.ref)) {
      elm = document.createElement('div'); elm.className = 'wm-rg' + (pin.kind === 'sea' ? ' sea' : pin.kind === 'feature' ? ' ft' : ''); elm.textContent = pin.name;
    } else {
      elm = document.createElement('div'); elm.className = 'wm-mk';
      elm.innerHTML = `<div class="ic">${ICONS[pin.kind === 'feature' ? 'feature' : iconFor(pin)]}</div><div class="lb"></div>`;
      elm.querySelector('.lb').textContent = pin.name;
      elm.querySelector('.ic').addEventListener('click', ev => { ev.stopPropagation(); select(m); flyTo(m.w, 90); });
    }
    overlay.appendChild(elm);
    const m = { pin, w: pinPos(pin), el: elm, label: elm.querySelector && elm.querySelector('.lb') };
    marks.push(m);
  });

  // realm legend, shown with the borders
  const legend = document.createElement('div'); legend.className = 'wm-legend'; legend.style.display = 'none';
  legend.innerHTML = REALM_NAMES.map((n, i) => `<div><i style="background:rgb(${REALM_COLOURS[i].map(v => Math.round(Math.min(1, v) * 255)).join(',')})${i > 5 ? ';background-image:repeating-linear-gradient(45deg,transparent 0 3px,rgba(0,0,0,.45) 3px 5px)' : ''}"></i>${n}</div>`).join('') +
    '<div class="note">Approximate regional control. Edges are not surveyed borders. Unassigned edge and mixed-control cells remain unassigned and unverified.</div>';
  root.appendChild(legend);
  // goods: each region's resources, from its Resources field in world/03
  marks.forEach(m => {
    if (m.pin.kind !== 'region' || !m.pin.res) return;
    const items = m.pin.res.replace(/\(.*?\)/g, '').replace(/[—–]\s*rarely\s*[—–]/gi, '').split(/,|;| and /)
      .map(t => t.split(/\s+(?:which|that|used|exposed|for|from|in)\s+/i)[0].replace(/[—–]/g, ' ').replace(/^\s*(the|a|an)\s+/i, '').trim())
      .filter(t => t && !/^(which|that|rarely)\b/i.test(t) && t.split(/\s+/).length <= 5).slice(0, 6);
    if (!items.length) return;
    const g = document.createElement('div'); g.className = 'wm-goods';
    g.innerHTML = items.map(t => `<span>${t.charAt(0).toUpperCase() + t.slice(1)}</span>`).join('');
    overlay.appendChild(g); m.goods = g;
  });
  // how soon each name appears as you come closer, and which wins when two collide
  marks.forEach(m => {
    const k = m.pin.kind, t = (m.pin.type || '').toLowerCase();
    m.prio = k === 'region' ? 9 : k === 'sea' ? 8 : k === 'place' ? (/capital/.test(t) ? 7 : /city/.test(t) ? 6 : /town|fort|port|stronghold/.test(t) ? 5 : 4) : k === 'relic' ? 3 : 2;
    m.near = k === 'place' ? (/capital/.test(t) ? 2000 : /city/.test(t) ? 700 : /town|fort|port/.test(t) ? 450 : 300) : k === 'relic' ? 220 : 260;
  });

  // --- camera
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.09; controls.screenSpacePanning = false;
  controls.minDistance = 0.45; controls.maxDistance = 1150;   // down to low flight, about half a kilometre over the hills controls.maxPolarAngle = 1.32; controls.minPolarAngle = 0.08;
  controls.rotateSpeed = 0.55; controls.zoomSpeed = 1.5; controls.panSpeed = 0.9;   // a pinch covers more ground: the map runs from 1,000 km across to under a kilometre
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
  controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
  const start = opts.view && opts.view.x != null ? opts.view : { x: 0.5, y: 0.5, dist: 900, az: 0, polar: 0.62 };
  controls.target.copy(toWorld(start.x, start.y, 0));
  camera.position.copy(controls.target).add(new THREE.Vector3().setFromSphericalCoords(Math.min(start.dist, 1150), start.polar, start.az));
  controls.update();

  let fly = null;
  function flyTo(w, dist) {
    const from = controls.target.clone(), off = camera.position.clone().sub(controls.target);
    const d0 = off.length(), d1 = dist || Math.min(d0, 140);
    fly = { from, to: new THREE.Vector3(w.x, Math.max(0, w.y - 0.2), w.z), dir: off.normalize(), d0, d1, t: 0 };
  }

  // --- UI: compass, time, buttons, card, menu
  const compass = document.createElement('button'); compass.className = 'wm-compass'; compass.title = 'Face north';
  compass.innerHTML = '<svg viewBox="0 0 40 40"><path d="M20 4l6 16h-12z" fill="#c4473c"/><path d="M20 36l-6-16h12z" fill="#e9dfcf"/><text x="20" y="13" text-anchor="middle" font-size="7" fill="#fff" font-family="system-ui" font-weight="700">N</text></svg>';
  root.appendChild(compass);
  const timeEl = document.createElement('div'); timeEl.className = 'wm-time'; root.appendChild(timeEl);
  const ui = document.createElement('div'); ui.className = 'wm-ui';
  ui.innerHTML = '<button data-a="in" aria-label="Zoom in">+</button><button data-a="out" aria-label="Zoom out">−</button><button data-a="time" aria-label="Time and season">☀</button><button data-a="globe" aria-label="Globe">🌐</button><button data-a="list" aria-label="Places">☰</button><button data-a="layers" aria-label="Layers">◎</button>';
  root.appendChild(ui);
  const card = document.createElement('div'); card.className = 'wm-card'; card.style.display = 'none'; root.appendChild(card);
  if (opts.placing) { const banner = document.createElement('div'); banner.className = 'wm-banner'; banner.textContent = 'Tap the map where ' + opts.placing + ' is.'; root.appendChild(banner); }
  let menu = null;
  const closeMenu = () => { if (menu) { menu.remove(); menu = null; } };
  const layers = { clouds: true, labels: true, routes: true, borders: false, goods: false, sound: true, traffic: !RG, patterns: false };

  // time: the world's own moment (the Stillness until time starts), or a preview of another hour and season
  const clock = { mode: 'live', hour: 'day', season: 'summer' };
  const HOURS = [['dawn', 'Dawn'], ['day', 'Day'], ['dusk', 'Dusk'], ['night', 'Night']];
  const SEASONS = [['spring', 'Spring'], ['summer', 'Summer'], ['autumn', 'Autumn'], ['winter', 'Winter']];
  if (opts.view && opts.view.clock) Object.assign(clock, opts.view.clock);
  function worldAbs() { return opts.worldTime ? opts.worldTime() : stillnessAbs(); }
  function hourFor(doy, which) {   // the time of day, as a fraction, for a named part of the day in that season
    if (which === 'day') return 0.5;
    if (which === 'night') return 0.0;
    const base = 1312 * 388 + doy;
    let best = which === 'dawn' ? 0.25 : 0.75;
    for (let k = 0; k <= 200; k++) {
      const t = which === 'dawn' ? 0.1 + k * 0.002 : 0.9 - k * 0.002;
      if (skyAt(base + t).sun[1] > 0.07) { best = t; break; }
    }
    return best;
  }
  function currentAbs() {
    if (clock.fixed != null) return clock.fixed;   // a set moment (tests and filming)
    if (clock.lapse) return clock.lapse.abs;       // a time-lapse preview, running on from where it began
    if (clock.mode === 'live') return worldAbs();
    const doy = SEASON_PREVIEW[clock.season];
    const off = mode === 'sea' && seaB ? seaB.lon / DEG / 360 : 0;   // at sea, the hour you pick is the local hour there
    // a preview looks ahead to the next such season, never back into what history has already recorded
    const now = worldAbs(), y = Math.floor(now / 388), year = doy + 1 >= now - y * 388 ? y : y + 1;
    return year * 388 + doy + hourFor(doy, clock.hour) - off;
  }

  ui.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return; ev.stopPropagation();
    const a = b.dataset.a;
    if (a === 'in' || a === 'out') {
      if (mode === 'globe') globeZoom(a === 'in' ? 0.6 : 1.7);
      else if (mode === 'sea') { seaFly = null; if (a === 'out' && atMax()) toGlobe(0.3); else seaZoom(a === 'in' ? 0.7 : 1.4); }
      else if (a === 'out' && camera.position.distanceTo(controls.target) >= controls.maxDistance * 0.985) toGlobe(0.3);
      else zoomBy(a === 'in' ? 0.5 : 2);
    }
    if (a === 'globe') { if (mode === 'globe') flyDown(); else toGlobe(2.6); }
    if (a === 'time') {
      if (menu) return closeMenu();
      menu = document.createElement('div'); menu.className = 'wm-menu';
      const chips = (list, key) => `<div class="chips">${list.map(([k, t]) => `<button data-${key}="${k}" class="${clock.mode === 'preview' && clock[key] === k ? 'on' : ''}">${t}</button>`).join('')}</div>`;
      menu.innerHTML = `<div class="h">The world</div><button data-live class="${clock.mode === 'live' ? 'on' : ''}">● ${opts.worldTime ? 'Now' : 'The Stillness'}</button>
        <div class="note">${dateText(worldAbs())}${opts.worldTime ? '' : '. Time hasn\'t started yet, so the world holds still here.'}</div>
        <div class="h">Preview</div><div class="note">Only a look — the world itself doesn't change.</div>${chips(HOURS, 'hour')}${chips(SEASONS, 'season')}
        <div class="h">Time-lapse</div><div class="note">Watch the roads, rivers and seas move on from the moment shown. Also only a look.</div>
        <div class="chips">${[[0, 'Off'], [1, 'An hour a second'], [26, 'A day a second']].map(([r, t]) => `<button data-lapse="${r}" class="${(clock.lapse ? clock.lapse.rate : 0) === r ? 'on' : ''}">${t}</button>`).join('')}</div>`;
      menu.addEventListener('click', e2 => {
        const t = e2.target.closest('button'); if (!t) return; e2.stopPropagation();
        if (t.dataset.lapse !== undefined) { const r = +t.dataset.lapse; clock.lapse = r ? { abs: currentAbs(), rate: r } : null; }
        else clock.lapse = null;
        if (t.dataset.live !== undefined) clock.mode = 'live';
        if (t.dataset.hour) { clock.mode = 'preview'; clock.hour = t.dataset.hour; }
        if (t.dataset.season) { clock.mode = 'preview'; clock.season = t.dataset.season; }
        b.classList.toggle('on', clock.mode === 'preview' || !!clock.lapse);
        applyTime(); if (mode === 'globe') bakeGlobe(); closeMenu();
      });
      root.appendChild(menu);
    }
    if (a === 'layers') {
      if (menu) return closeMenu();
      menu = document.createElement('div'); menu.className = 'wm-menu';
      const row = (k, t) => `<button data-l="${k}">${layers[k] ? '☑' : '☐'} ${t}</button>`;
      menu.innerHTML = '<div class="h">Show</div>' + row('labels', 'Names') + row('routes', 'Roads and sea lanes') + (RG ? '' : row('traffic', 'Travellers, herds and patrols')) + row('patterns', 'Star patterns and names') + (RG ? '' : row('borders', 'Political regions (approx.)') + row('goods', 'Goods and resources')) + row('clouds', 'Clouds and weather') + row('sound', 'Weather sounds') + `<div class="h">Quality</div><div class="chips">${[['auto', 'Auto'], ['smooth', 'Smooth'], ['detailed', 'Detailed']].map(([k, t]) => `<button data-q="${k}" class="${qMode === k ? 'on' : ''}">${t}</button>`).join('')}</div><div class="note">${qMode === 'detailed' ? 'Everything drawn, however slow.' : qMode === 'smooth' ? 'Kept light so it never stutters.' : 'Smooth first: never under 30 frames a second, 60 when it can.'} Now about ${Math.round(Math.min(60, gov.fps))} a second.</div>` + `<div class="note" style="font-size:10.5px;opacity:.65;padding:6px 10px 2px;max-width:230px;line-height:1.3">${SOUND_CREDITS}</div>`;
      menu.addEventListener('click', e2 => { const qb = e2.target.closest('[data-q]'); if (qb) { e2.stopPropagation(); setQualityMode(qb.dataset.q); closeMenu(); return; } const l = e2.target.closest('[data-l]'); if (!l) return; layers[l.dataset.l] = !layers[l.dataset.l]; if (l.dataset.l === 'sound') wxSound.setEnabled(layers.sound); legend.style.display = layers.borders && !selected ? '' : 'none'; closeMenu(); });
      root.appendChild(menu);
    }
    if (a === 'list') {
      if (menu) return closeMenu();
      menu = document.createElement('div'); menu.className = 'wm-menu';
      const groups = [['place', 'Places'], ['relic', 'Relics'], ['region', 'Regions'], ['feature', 'Rivers and landmarks'], ['other', 'Others']];
      menu.innerHTML = groups.map(([k, t]) => { const ms = marks.filter(m => (m.pin.kind === k || (k === 'other' && !['place', 'relic', 'region', 'feature', 'sea'].includes(m.pin.kind))) && m.pin.ref);
        return ms.length ? `<div class="h">${t}</div>` + ms.sort((a, b) => a.pin.name.localeCompare(b.pin.name)).map(m => `<button data-i="${marks.indexOf(m)}">${m.pin.name.replace(/</g, '&lt;')}</button>`).join('') : ''; }).join('');
      menu.addEventListener('click', e2 => { const l = e2.target.closest('[data-i]'); if (!l) return; const m = marks[+l.dataset.i]; closeMenu(); if (mode !== 'map') toMap(m.pin.x, m.pin.y); select(m); flyTo(m.w, m.pin.kind === 'region' ? 320 : 90); });
      root.appendChild(menu);
    }
  });
  compass.addEventListener('click', ev => { ev.stopPropagation(); turnTo = 0; });
  let turnTo = null;

  let selected = null;
  const linesHTML = list => list.map(([k, v]) => `<div><b>${k}</b> · ${String(v).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c])}</div>`).join('');
  function select(m) {
    if (selected && selected.el.classList) selected.el.classList.remove('sel');
    selected = m; closeMenu();
    if (!m || !m.traveller) following = null;
    if (!m) { card.style.display = 'none'; legend.style.display = layers.borders ? '' : 'none'; return; }
    legend.style.display = 'none';
    if (m.el.classList) m.el.classList.add('sel');
    const ref = m.pin.ref;
    card.innerHTML = `<img alt="" style="display:none"><div class="b"><div class="t"></div><div class="s"></div><div class="scale" style="display:none"></div><div class="structures" style="display:none"></div><div class="lines" style="display:none"></div><div class="wm-row">${m.traveller ? '<button data-f>Follow</button>' : ''}${ref && opts.onOpen ? '<button data-o>Open</button>' : ''}<button class="g" data-c>Close</button></div></div>`;
    card.querySelector('.t').textContent = m.pin.name;
    card.querySelector('.s').textContent = m.pin.sub || '';
    const scale = card.querySelector('.scale');
    scale.textContent = m.pin.scaleSummary ? 'Scale · ' + m.pin.scaleSummary : '';
    scale.style.display = m.pin.scaleSummary ? '' : 'none';
    const structures = card.querySelector('.structures');
    structures.textContent = m.pin.structureSummary ? 'Canon structures · ' + m.pin.structureSummary : '';
    structures.style.display = m.pin.structureSummary ? '' : 'none';
    const lines = card.querySelector('.lines');
    if (m.pin.lines && m.pin.lines.length) { lines.innerHTML = linesHTML(m.pin.lines); lines.style.display = ''; }
    card.style.display = 'flex';
    const o = card.querySelector('[data-o]'); if (o) o.onclick = () => opts.onOpen(ref);
    const fo = card.querySelector('[data-f]'); if (fo) fo.onclick = () => {
      following = m.traveller.id; fo.textContent = 'Following';
      const [wx, wz] = trafR.worldOf(m.traveller), w = new THREE.Vector3(wx, groundAt(wx / S + 0.5, wz / S + 0.5), wz);
      if (camera.position.distanceTo(controls.target) > 6) flyTo(w, 3); else fly = null;
    };
    card.querySelector('[data-c]').onclick = () => select(null);
    if (ref && opts.portrait) Promise.resolve(opts.portrait(ref)).then(u => { if (u && selected === m) { const im = card.querySelector('img'); im.src = u; im.style.display = 'block'; } });
  }

  // --- input: taps (select / place a pin), keys, wheel
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let down = null;
  renderer.domElement.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now(), n: (down && down.n ? down.n : 0) + 1 }; closeMenu(); fly = null; turnTo = null; seaFly = null; });
  renderer.domElement.addEventListener('pointerup', e => {
    if (!down) return; if (mode === 'sea') { down = null; return; } const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), dt = performance.now() - down.t; const d = down; down = null;
    if (moved > 8) following = null;
    if (moved > 8 || dt > 600 || d.n > 1) return;
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    // a double tap dives in three times closer, toward the spot you tapped
    const nowT = performance.now();
    if (!opts.placing && lastTap && nowT - lastTap.t < 330 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 40) {
      lastTap = null; const hit2 = land.hit(ray.ray);
      if (hit2) { following = null; flyTo(hit2, Math.max(controls.minDistance, camera.position.distanceTo(controls.target) / 3)); }
      return;
    }
    lastTap = { t: nowT, x: e.clientX, y: e.clientY };
    if (layers.traffic && placedNow.length && !opts.placing) {
      const tp = pickTraveller(e.clientX - r.left, e.clientY - r.top, r.width, r.height);
      if (tp) { selectTraveller(tp); return; }
    }
    const hit = land.hit(ray.ray);
    if (opts.placing && hit && opts.onPlace) { opts.onPlace(+(hit.x / S + 0.5).toFixed(4), +(hit.z / S + 0.5).toFixed(4)); return; }
    select(null);
  });
  let lastTap = null;
  const aRay = new THREE.Ray(), aDir = new THREE.Vector3();
  function anchorTarget() {   // put the look point where the view meets the land or sea straight ahead
    aDir.copy(controls.target).sub(camera.position); const cur = aDir.length(); if (cur < 1e-6) return; aDir.divideScalar(cur);
    aRay.set(camera.position, aDir);
    const hit = aDir.y < -0.002 ? land.hit(aRay) : null;
    const alt = Math.max(0.05, camera.position.y - groundAt(camera.position.x / S + 0.5, camera.position.z / S + 0.5));
    let d = hit ? hit.distanceTo(camera.position) : Math.max(2, alt * 3);   // looking at the sky: aim a little way ahead
    d = Math.min(controls.maxDistance, Math.max(controls.minDistance * 1.001, d));
    if (cur > 600) return;   // from high up the look point stays where it is, so zooming out reaches the globe
    if (Math.abs(d - cur) > 1e-4 * cur) controls.target.copy(camera.position).addScaledVector(aDir, d);
  }
  const PV = new THREE.Vector3();
  function pickTraveller(sx, sy, w, h) {   // the traveller nearest a tap, within a finger's width
    let best = null, bd = 28;
    for (const p of placedNow) {
      PV.set(p.x, p.y, p.z).project(camera); if (PV.z < -1 || PV.z > 1) continue;
      const d = Math.hypot((PV.x + 1) / 2 * w - sx, (1 - PV.y) / 2 * h - sy); if (d < bd) { bd = d; best = p.t; }
    }
    return best;
  }
  function travellerRef(t) {
    if (t.ref && opts.sectionRef) { const r = opts.sectionRef(t.ref.section, t.ref.name); if (r) return r; }
    const rt = t.route && (opts.routes || []).find(q => q.name === t.route);
    return rt && rt.ref ? rt.ref : null;
  }
  // the star patterns' names, over the patterns themselves when they're shown; tap one for what each people calls it
  const starNames = skyR.stars.centres.map(({ c, d }) => {
    const el = document.createElement('button'); el.className = 'wm-star'; el.textContent = c.name; el.style.display = 'none'; root.appendChild(el);
    const lines = Object.entries(c.names || {}).map(([k, v]) => [k, v]); if (c.lore) lines.push(['Told', c.lore]);
    const m = { el, pin: { name: c.name, sub: 'Star pattern', lines } };
    el.addEventListener('click', e => { e.stopPropagation(); select(m); });
    return { el, d, local: new THREE.Vector3(), shown: false };
  });
  const _sp = new THREE.Vector3();
  function placeStarNames() {
    const a = layers.patterns && mode === 'map' ? skyR.stars.lu.uA.value : 0, w = root.clientWidth, h = root.clientHeight, dip = skyR.u.uDip.value;
    starNames.forEach(s => {
      let on = a > 0.05;
      if (on) {
        s.local.copy(s.d).applyMatrix3(skyR.stars.u.uRot.value);
        if (s.local.y + dip < 0.05) on = false;
        else { _sp.copy(camera.position).addScaledVector(s.local, 1000).project(camera); if (_sp.z > 1 || Math.abs(_sp.x) > 1.05 || Math.abs(_sp.y) > 1.05) on = false; }
      }
      if (on) { s.el.style.transform = `translate(${((_sp.x * 0.5 + 0.5) * w).toFixed(1)}px,${((-_sp.y * 0.5 + 0.5) * h).toFixed(1)}px)`; s.el.style.opacity = Math.min(1, a * 1.2).toFixed(2); }
      if (on !== s.shown) { s.el.style.display = on ? '' : 'none'; s.shown = on; }
    });
  }
  function selectTraveller(t) { select({ el: {}, traveller: t, pin: { name: t.title, sub: '', lines: traffic.describe(t), ref: travellerRef(t) } }); }
  const keys = {};
  const kd = e => { if (/^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName)) return; keys[e.key.toLowerCase()] = true; if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(e.key.toLowerCase())) e.preventDefault(); };
  const ku = e => { keys[e.key.toLowerCase()] = false; };
  window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
  function zoomBy(f) { const off = camera.position.clone().sub(controls.target); const d = Math.min(controls.maxDistance, Math.max(controls.minDistance, off.length() * f)); camera.position.copy(controls.target).add(off.setLength(d)); }

  // --- sizing
  let globe = null;
  function resize() { const w = root.clientWidth || 1, h = root.clientHeight || 1; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); if (globe) globe.resize(w, h); if (seaCam) { seaCam.aspect = w / h; seaCam.updateProjectionMatrix(); } }
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(root); else window.addEventListener('resize', resize);

  // --- the globe: zoom out past the map and Marrow turns into a planet the known lands are a speck on
  const ownTex = globeTextures(L, T);
  globe = makeGlobe(renderer, ownTex, pins);
  if (RG) {
    const empty = () => { const t = new THREE.DataTexture(new Uint8Array([10, 30, 50, 255]), 1, 1); t.needsUpdate = true; const z = new THREE.DataTexture(new Uint8Array([255]), 1, 1, THREE.RedFormat); z.needsUpdate = true; const g0 = new THREE.DataTexture(new Uint8Array([0]), 1, 1, THREE.RedFormat); g0.needsUpdate = true; return { albedo: t, depth: z, glow: g0, heights: g0 }; };
    globe.setPatch0(empty());
    if (window.MARROW_TERRAIN) readLand(window.MARROW_TERRAIN).then(KL => { if (globe) globe.setPatch0(globeTextures(KL)); }).catch(() => {});
  }
  // regions on the globe: the one nearest the view is drawn in full (the globe holds one at a time), this map's own
  // region from its baked picture; the patch moves to another region as you turn the globe toward it
  const REGS = (opts.regions || []).slice();
  if (RG && !REGS.some(r => r.id === RG.id)) REGS.push(RG);
  const regTex = {};
  let patchOn = null;
  function regionTex(r) {
    if (!regTex[r.id]) regTex[r.id] = new Promise((res, rej) => {
      let tries = 0;
      const look = () => { const RT = (window.MARROW_REGIONS || {})[r.id]; if (RT) readLand(RT).then(RL => res(globeTextures(RL, RT))).catch(rej); else if (++tries < 120) setTimeout(look, 500); else rej(new Error('no region')); };
      look();
    });
    return regTex[r.id];
  }
  function showRegionPatch(r) {
    if (!r || patchOn === r.id) return;
    patchOn = r.id;
    if (RG && r.id === RG.id) { globe.setPatch2(FR, ownTex); if (mode === 'globe') bakeGlobe(); return; }
    regionTex(r).then(t => { if (globe && patchOn === r.id) globe.setPatch2(frameAt(r.lat0 * Math.PI / 180, r.lon0 * Math.PI / 180), t); }).catch(() => { if (patchOn === r.id) patchOn = null; });
  }
  function nearestRegion() {
    let best = null, bd = -2;
    REGS.forEach(r => { const a = r.lat0 * Math.PI / 180, b = r.lon0 * Math.PI / 180, c = Math.sin(a) * Math.sin(G.lat) + Math.cos(a) * Math.cos(G.lat) * Math.cos(b - G.lon); if (c > bd) { bd = c; best = r; } });
    return best;
  }
  let patchCheck = 0;
  const G = globe.G;
  let mode = 'map', outAcc = 0, outT = 0;
  showRegionPatch(RG || nearestRegion());
  const glEl = document.createElement('div'); glEl.className = 'wm-gl'; glEl.innerHTML = '<i></i><span>The Known Lands</span>'; glEl.style.display = 'none'; root.appendChild(glEl);
  const cap = document.createElement('div'); cap.className = 'wm-cap'; cap.style.display = 'none';
  cap.innerHTML = '<b>Marrow</b><br>About as wide as Jupiter. Everything anyone knows is the marked corner — the rest is uncharted.'; root.appendChild(cap);
  // --- the lands, seas and places beyond the known lands, named on the globe at their own heights; tap for the entry
  const gPins = (opts.globePins || []).map(p => {
    const el = document.createElement('div'); el.className = 'wm-gp ' + p.kind; el.innerHTML = (p.kind === 'place' ? '<i></i>' : '') + '<span></span>';
    el.querySelector('span').textContent = p.name; el.style.display = 'none'; root.appendChild(el);
    const m = { el, pin: { name: p.name, sub: p.sub, ref: p.ref } };
    el.addEventListener('click', ev => { ev.stopPropagation(); if (dragged < 6) select(m); });
    // the heights each kind is named at, in planet radii (whole lands from orbit, places only up close)
    const [lo, hi] = p.kind === 'land' ? [0.12, 4.0] : p.kind === 'sea' ? [0.1, 3.0] : p.kind === 'isles' ? [0.05, 1.2] : p.kind === 'feature' ? [0.02, 0.5] : [0.003, 0.28];
    return { el, dir: dirOf(p.lat * Math.PI / 180, p.lon * Math.PI / 180), lo, hi, shown: false };
  });
  // --- the leviathans: where each one is, its sign on the globe, and a name to tap that flies down to it
  const DEG = Math.PI / 180;
  const levs = BEASTS.map(def => {
    const el = def.sea ? document.createElement('div') : null;
    if (el) { el.className = 'wm-gl lev'; el.innerHTML = '<i></i><span></span>'; el.querySelector('span').textContent = def.name; el.style.display = 'none'; root.appendChild(el); }
    const b = { def, el, dir: new THREE.Vector3(), fwd: new THREE.Vector3(), lat: 0, lon: 0, heading: 0 };
    if (el) el.addEventListener('click', ev => { ev.stopPropagation(); if (dragged < 6) flyToSea(b); });
    return b;
  });
  function placeBeasts() {
    const a = worldAbs(), st = stillnessAbs();
    levs.forEach(b => {
      const p = placeOf(b.def, a, st); b.heading = p.heading;
      if (p.lat == null) return;
      b.lat = p.lat * DEG; b.lon = p.lon * DEG; dirOf(b.lat, b.lon, b.dir);
      const e = new THREE.Vector3(Math.cos(b.lon), 0, -Math.sin(b.lon)), n = northOf2(b.lat, b.lon);
      b.fwd.copy(n).multiplyScalar(Math.cos(p.heading * DEG)).addScaledVector(e, Math.sin(p.heading * DEG));
    });
    globe.setSigns(levs.filter(b => b.def.sign && b.def.sea).map(b => ({ dir: b.dir, kind: b.def.sign, fwd: b.fwd, k: b.def.signK })));
  }
  const flash = document.createElement('div'); flash.className = 'wm-flash'; root.appendChild(flash);
  let toastEl = null;
  function toast(t) { if (toastEl) toastEl.remove(); toastEl = document.createElement('div'); toastEl.className = 'wm-toast'; toastEl.textContent = t; root.appendChild(toastEl); const me = toastEl; setTimeout(() => { me.style.opacity = 0; setTimeout(() => me.remove(), 450); }, 1800); }
  function doFlash() { flash.style.transition = 'none'; flash.style.background = U.uNight.value > 0.5 ? '#0b0e16' : '#8ea3b8'; flash.style.opacity = 1; flash.getBoundingClientRect(); flash.style.transition = ''; flash.style.opacity = 0; }
  // --- the globe shows the known lands exactly as the 3D map paints them right now: the land is drawn from straight
  // above, in this moment's light without the haze, into a picture the globe wears. Done each time you zoom out (and
  // every so often while you stay out), so the season, the hour and the lamps at night always match.
  let bakeRT = null; const bakeCam = new THREE.OrthographicCamera(-S / 2, S / 2, S / 2, -S / 2, 0.1, 200);
  bakeCam.position.set(0, 60, 0); bakeCam.up.set(0, 0, -1); bakeCam.lookAt(0, 0, 0); bakeCam.updateMatrixWorld();
  function bakeGlobe() {
    const N = (renderer.capabilities.maxTextureSize || 4096) >= 4096 ? 2048 : 1024;
    if (!bakeRT) { bakeRT = new THREE.WebGLRenderTarget(N, N, { depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter }); bakeRT.texture.anisotropy = 4; }
    const keep = {}, keys = ['uSunDir', 'uSunCol', 'uAmbSky', 'uAmbGround', 'uMoonCol', 'uFogCol', 'uHazeCol'];
    keys.forEach(k => { keep[k] = U[k].value.clone(); });
    const keepFog = U.uFogDensity.value, keepNight = U.uNight.value, lu = land.uniforms, keepLava = lu.uLava.value, keepLights = lu.uLights.value;
    U.uFogDensity.value = 0;
    // a plain light from straight above: the globe lights these colours itself, live, with the land's real relief
    U.uSunDir.value.set(0, 1, 0); U.uSunCol.value.setRGB(1.0, 0.98, 0.94); U.uAmbSky.value.setRGB(0.3, 0.3, 0.3); U.uAmbGround.value.setRGB(0.26, 0.26, 0.26);
    U.uMoonCol.value.setRGB(0, 0, 0); U.uNight.value = 0; lu.uLava.value = 0; lu.uLights.value = 0;
    const vis = scene.children.map(o => o.visible); scene.children.forEach(o => { o.visible = o === land.mesh; });
    land.update(bakeCam, 4);
    renderer.setRenderTarget(bakeRT); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, bakeCam);
    // the colour of the open sea at the map's edges, so the globe's sea meets it without a seam
    const px = new Uint8Array(4), sea = [0, 0, 0]; let ns = 0;
    [[0.01, 0.01], [0.5, 0.005], [0.99, 0.01], [0.005, 0.5], [0.995, 0.5], [0.01, 0.99], [0.5, 0.995], [0.99, 0.99]].forEach(([x, y]) => {
      renderer.readRenderTargetPixels(bakeRT, Math.floor(x * N), Math.floor(y * N), 1, 1, px);
      if (px[2] > px[0] + 10) { sea[0] += px[0]; sea[1] += px[1]; sea[2] += px[2]; ns++; }
    });
    renderer.setRenderTarget(null);
    scene.children.forEach((o, i) => { o.visible = vis[i]; });
    keys.forEach(k => U[k].value.copy(keep[k])); U.uFogDensity.value = keepFog; U.uNight.value = keepNight; lu.uLava.value = keepLava; lu.uLights.value = keepLights;
    const seaC = ns ? new THREE.Color(sea[0] / ns / 255, sea[1] / ns / 255, sea[2] / ns / 255) : new THREE.Color(0.03, 0.10, 0.18);
    if (!RG) globe.setBaked(bakeRT.texture, seaC, 0); else if (patchOn === RG.id) globe.setBaked(bakeRT.texture, seaC, 1);
  }
  // a cross-fade instead of a cut: the last frame of where you were fades out over the new view
  const fadeCv = document.createElement('canvas'); fadeCv.className = 'wm-fade'; fadeCv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .18s ease;z-index:1'; root.appendChild(fadeCv);
  function crossFade(drawLast) {
    const cv = renderer.domElement;
    try {
      drawLast();
      fadeCv.width = cv.width; fadeCv.height = cv.height;
      fadeCv.getContext('2d').drawImage(cv, 0, 0);
      fadeCv.style.transition = 'none'; fadeCv.style.opacity = 1; fadeCv.getBoundingClientRect();
      fadeCv.style.transition = ''; fadeCv.style.opacity = 0;
    } catch (e) { doFlash(); }
  }
  function showGlobeUI(on) {
    overlay.style.display = on ? 'none' : ''; compass.style.display = on ? 'none' : ''; cap.style.display = on ? '' : 'none';
    glEl.style.display = on ? '' : 'none'; if (!on) rgEls.forEach(r => { r.el.style.display = 'none'; }); if (on) { select(null); closeMenu(); } else { levs.forEach(b => { if (b.el) b.el.style.display = 'none'; }); gPins.forEach(g => { g.el.style.display = 'none'; g.shown = false; }); }
    legend.style.display = !on && layers.borders && !selected ? '' : 'none';   // the realm key belongs to the land, not the globe
    controls.enabled = !on;
  }
  function toGlobe(alt) {
    if (opts.placing || mode === 'globe') return;
    if (mode === 'sea') {
      G.lat = seaB.lat; G.lon = seaB.lon; G.alt = ALT_HAND * 1.06; G.roll = 0; G.anim = null;
      seaCtl.enabled = false; seaFly = null; seaCap.style.display = 'none';
      crossFade(() => renderer.render(seaW.scene, seaCam));
      mode = 'globe'; outAcc = 0; showGlobeUI(true); applyTime(); bakeGlobe();
      if (alt) G.anim = { from: { lat: G.lat, lon: G.lon, alt: G.alt }, to: { lat: G.lat, lon: G.lon, alt }, t: 0, dur: 1.6 };
      return;
    }
    const t = controls.target, ll = latLonOf(mapToDir(t.x / S + 0.5, t.z / S + 0.5));
    bakeGlobe();
    crossFade(() => drawMap());
    G.lat = ll.lat; G.lon = ll.lon; G.alt = Math.max(ALT_HAND, camera.position.distanceTo(t) / PLANET_KM); G.roll = -controls.getAzimuthalAngle(); G.tilt = controls.getPolarAngle(); G.anim = null;
    mode = 'globe'; outAcc = 0; showGlobeUI(true);
    if (alt) G.anim = { from: { lat: G.lat, lon: G.lon, alt: G.alt }, to: { lat: G.lat, lon: G.lon, alt }, t: 0, dur: 1.6 };
  }
  function toMap(x, y) {
    if (mode === 'map') return;
    if (x == null) { const m = dirToMap(dirOf(G.lat, G.lon)); x = Math.min(0.9, Math.max(0.1, m.x)); y = Math.min(0.9, Math.max(0.1, m.y)); }
    if (mode === 'sea') { seaCtl.enabled = false; seaFly = null; seaCap.style.display = 'none'; crossFade(() => renderer.render(seaW.scene, seaCam)); }
    else if (mode === 'globe') crossFade(() => globe.render());
    const roll = mode === 'globe' ? G.roll : 0, tilt = mode === 'globe' ? Math.max(0.05, globe.tiltAt()) : 0.05;
    mode = 'map'; G.anim = null; showGlobeUI(false); applyTime();
    controls.target.copy(toWorld(x, y, 0));
    camera.position.copy(controls.target).add(new THREE.Vector3().setFromSphericalCoords(controls.maxDistance * 0.96, tilt, -roll));
    controls.update();
  }
  function globeZoom(f) {
    if (G.anim) return;
    if (f < 1) {   // zooming in near the known lands or a leviathan steers onto it; anywhere else you come straight down on the uncharted world
      const here = dirOf(G.lat, G.lon); let tl = LAT0, tn = LON0, best = Infinity;
      TARGETS.forEach(t => { const a = here.angleTo(t.f.C); if (a < best) { best = a; tl = t.f.lat; tn = t.f.lon; } });
      levs.forEach(b => { if (b.def.sea) { const a = here.angleTo(b.dir); if (a < best) { best = a; tl = b.lat; tn = b.lon; } } });
      const k = Math.min(1, (1 - f) * 2.4 * sstep(1.0, 0.05, G.alt) * sstep(0.22, 0.06, best));
      G.lat += (tl - G.lat) * k; G.lon += wrapAng(tn - G.lon) * k;
    }
    G.alt = Math.min(ALT_MAX, Math.max(ALT_HAND, G.alt * f));
    if (G.alt <= ALT_HAND * 1.001) {
      const here = dirOf(G.lat, G.lon), lb = levs.find(b => b.def.sea && here.angleTo(b.dir) < 0.012);
      if (lb) toSea(lb);
      else { const t = TARGETS.find(q => here.angleTo(q.f.C) < GW * 0.45); if (t) enter(t); else toast('No 3D map of this land yet — the lands beyond are being mapped one at a time.'); }
    }
  }
  // into a map: this one, or another map's (which the app opens in this one's place, carrying the view across)
  function enter(t, x, y) {
    if (t === HERE) { toMap(x, y); return; }
    if (typeof opts.onRegion === 'function') opts.onRegion(t.id, { globe: { lat: G.lat, lon: G.lon, alt: G.alt, roll: G.roll, tilt: globe.tiltAt() }, enter: true, clock: { mode: clock.mode, hour: clock.hour, season: clock.season, fixed: clock.fixed } });   // the same moment carries into the other map
  }
  function flyDown(t = HERE) {
    if (mode !== 'globe') return;
    G.anim = { from: { lat: G.lat, lon: G.lon, alt: G.alt }, to: { lat: t.f.lat, lon: t.f.lon, alt: ALT_HAND }, t: 0, dur: Math.min(3, 1.2 + Math.log(G.alt / ALT_HAND) * 0.3), done: () => enter(t, 0.5, 0.5) };
  }
  glEl.addEventListener('click', ev => { ev.stopPropagation(); if (dragged < 6) flyDown(TARGETS[0]); });
  // each region's name on the globe, like the known lands': tap to fly down into its 3D map
  const rgEls = TARGETS.slice(1).map(t => {
    const el = document.createElement('div'); el.className = 'wm-gl'; el.innerHTML = '<i></i><span></span>'; el.querySelector('span').textContent = t.name; el.style.display = 'none'; root.appendChild(el);
    el.addEventListener('click', ev => { ev.stopPropagation(); if (dragged < 6) flyDown(t); });
    return { el, t };
  });

  // --- the open sea round a leviathan: fly down on its sign and you're there, at true size
  let seaW = null, seaB = null, seaCam = null, seaCtl = null, seaFly = null;
  const seaBase = new THREE.Color();
  const seaCap = document.createElement('div'); seaCap.className = 'wm-cap sea'; seaCap.style.display = 'none'; root.appendChild(seaCap);
  seaCap.addEventListener('click', ev => { ev.stopPropagation(); const r = seaB && opts.beastRef && opts.beastRef(seaB.def.name); if (r && opts.onOpen) opts.onOpen(r); });
  function ensureSea() {
    if (seaW) return;
    seaW = makeSea(U, land.uniforms.uNoise.value, sky);
    { const st = new THREE.Points(skyR.stars.points.geometry, skyR.stars.points.material); st.frustumCulled = false; st.renderOrder = -0.5; seaW.scene.add(st); }   // the same stars at sea
    seaCam = new THREE.PerspectiveCamera(45, camera.aspect, 0.01, 90000);
    seaCtl = new OrbitControls(seaCam, renderer.domElement);
    seaCtl.enableDamping = true; seaCtl.dampingFactor = 0.09; seaCtl.enablePan = false; seaCtl.rotateSpeed = 0.5; seaCtl.zoomSpeed = 1.1;
    seaCtl.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE };
    seaCtl.enabled = false;
  }
  function flyToSea(b) {
    if (mode !== 'globe') return;
    G.anim = { from: { lat: G.lat, lon: G.lon, alt: G.alt }, to: { lat: b.lat, lon: b.lon, alt: ALT_HAND }, t: 0, dur: Math.min(3, 1.2 + Math.log(G.alt / ALT_HAND) * 0.3), done: () => toSea(b) };
  }
  function toSea(b) {
    ensureSea();
    const def = b.def;
    mode = 'sea'; seaB = b; G.anim = null; outAcc = 0;
    showGlobeUI(false); overlay.style.display = 'none'; compass.style.display = 'none'; controls.enabled = false; seaCtl.enabled = true;
    seaCap.innerHTML = '<b></b><br><span></span>' + (opts.beastRef && opts.onOpen ? ' <u>Read more</u>' : '');
    seaCap.querySelector('b').textContent = def.name; seaCap.querySelector('span').textContent = def.blurb; seaCap.style.display = '';
    crossFade(() => globe.render());
    seaCtl.minDistance = def.size * 0.4; seaCtl.maxDistance = def.size * 40;
    seaCtl.minPolarAngle = 0.05; seaCtl.maxPolarAngle = def.storm ? 2.4 : 1.52;
    seaCtl.target.set(0, Math.max(def.y, def.size * 0.12), 0);
    const az = (220 - b.heading) * DEG;   // come in toward its head, a little to one side
    seaFly = { t: 0, d0: seaCtl.maxDistance * 0.95, d1: def.size * 2.4, p0: 0.3, p1: def.storm ? 1.42 : 1.2, az };
    seaCam.position.copy(seaCtl.target).add(new THREE.Vector3().setFromSphericalCoords(seaFly.d0, seaFly.p0, az));
    applyTime();
    loadBeast(def, U).then(g => { if (seaB !== b || gone) return; face(g, b.heading); seaW.set(g); }).catch(e => { console.error(e); toast('This leviathan couldn\'t be loaded.'); });
  }
  const atMax = () => mode === 'sea' ? seaCam.position.distanceTo(seaCtl.target) >= seaCtl.maxDistance * 0.985 : camera.position.distanceTo(controls.target) >= controls.maxDistance * 0.985;
  function seaZoom(f) { const off = seaCam.position.clone().sub(seaCtl.target); seaCam.position.copy(seaCtl.target).add(off.setLength(Math.min(seaCtl.maxDistance, Math.max(seaCtl.minDistance, off.length() * f)))); }
  root.addEventListener('wheel', e => {
    if (e.target.closest && e.target.closest('.wm-menu,.wm-card')) return;
    if (mode === 'globe') { e.preventDefault(); e.stopImmediatePropagation(); globeZoom(Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0016))); return; }
    if (mode === 'sea') { seaFly = null; if (e.deltaY > 0 && atMax()) { if (++outAcc >= 3) toGlobe(); } else outAcc = 0; return; }
    const dist = camera.position.distanceTo(controls.target);
    if (e.deltaY > 0 && dist >= controls.maxDistance * 0.985) { if (++outAcc >= 3) toGlobe(); } else outAcc = 0;
  }, { capture: true, passive: false });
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
        else if (d < pinch0 * 0.985 && atMax()) { outT += pinch0 / d - 1; if (outT > 0.12) { outT = 0; toGlobe(); } }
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

  // --- light, sky and season for a moment in Marrow
  let abs = currentAbs(), dayNo = 0;
  function applyTime() {
    abs = currentAbs();
    placeBeasts();
    const here = mode === 'sea' && seaB ? seaB : null;
    const sk = here ? skyAt(abs, here.lat / DEG, here.lon / DEG) : RG ? skyAt(abs, RG.lat0, RG.lon0) : skyAt(abs), sun = v3(sk.sun), widow = v3(sk.widow), ember = v3(sk.ember);
    dayNo = abs;
    const dayness = sstep(-0.12, 0.2, sun.y), dusk = sstep(0.32, 0.02, Math.abs(sun.y)) * sstep(-0.2, 0.05, sun.y), night = 1 - dayness;
    U.uSunDir.value.copy(sun);
    U.uSunCol.value.copy(cmix([1.0, 0.50, 0.26], [1.0, 0.93, 0.80], sstep(0.0, 0.45, sun.y)).multiplyScalar(dayness * 1.05 * (0.04 + 0.96 * sk.sunVisible)));   // a moon across the sun dims the day
    U.uAmbSky.value.copy(cmix([0.07, 0.09, 0.17], [0.50, 0.58, 0.72], dayness));
    U.uAmbGround.value.copy(cmix([0.04, 0.04, 0.07], [0.34, 0.30, 0.30], dayness));
    const wv = sstep(-0.04, 0.08, widow.y), ev = sstep(-0.04, 0.08, ember.y);
    const wLit = (1 - Math.cos(2 * Math.PI * sk.widowPhase)) / 2, eLit = (1 - Math.cos(2 * Math.PI * sk.emberPhase)) / 2;
    const wl = wv * wLit * night * (1 - 0.95 * sk.widowShadow), el = ev * eLit * night * (1 - 0.95 * sk.emberShadow);   // a moon in Marrow's shadow gives almost no light
    U.uMoonDir.value.copy(wl >= el * 0.4 ? widow : ember);
    U.uMoonCol.value.setRGB(0.20 * wl + 0.08 * el, 0.23 * wl + 0.03 * el, 0.32 * wl + 0.02 * el);
    const hor = cmix(cmix([0.04, 0.05, 0.09], [0.68, 0.72, 0.78], dayness).toArray(), [0.86, 0.52, 0.36], dusk * 0.85);
    U.uFogCol.value.copy(hor);
    const top = cmix([0.008, 0.012, 0.035], [0.26, 0.42, 0.66], dayness);
    skyU.uTop.value.copy(top);
    U.uHazeCol.value.copy(cmix(hor.toArray(), top.toArray(), 0.35));
    U.uNight.value = night; skyNow = sk;
    // the moonlight the night sky scatters: the Widow is sixteen times our Moon's face, so a full Widow lights the air a deep blue
    const wIll = 6.5e-5 * wLit * (1 - 0.97 * sk.widowShadow), eIll = 3e-6 * eLit * (1 - 0.97 * sk.emberShadow);
    moonNow = widow.y > -0.05 && wIll >= eIll ? { dir: sk.widow, illum: wIll * sstep(-0.05, 0.05, widow.y) } : ember.y > -0.05 ? { dir: sk.ember, illum: eIll * sstep(-0.05, 0.05, ember.y) } : null;
    if (here && here.def.storm) {   // under Fork's storm: the sun is lost in cloud, the sea and sky go slate grey
      U.uSunCol.value.multiplyScalar(0.22); U.uAmbSky.value.lerp(new THREE.Color(0.30, 0.32, 0.38).multiplyScalar(0.3 + 0.7 * dayness), 0.7);
      U.uFogCol.value.copy(new THREE.Color(0.30, 0.32, 0.37).multiplyScalar(0.25 + 0.75 * dayness)); skyU.uTop.value.copy(U.uFogCol.value).multiplyScalar(0.7);
      U.uHazeCol.value.copy(U.uFogCol.value); U.uMoonCol.value.multiplyScalar(0.15);
    }
    if (here) skyU.uSkyMix.value = here.def.storm ? 0.9 : 0;
    if (here && !here.def.storm) {   // nights at sea, painted the way a night scene is: blue and readable, never black
      const nf = night * 0.9, fl = (c, r, g, b) => { c.r = Math.max(c.r, r * nf); c.g = Math.max(c.g, g * nf); c.b = Math.max(c.b, b * nf); };
      fl(U.uAmbSky.value, 0.30, 0.35, 0.55); fl(U.uAmbGround.value, 0.16, 0.18, 0.28); fl(U.uMoonCol.value, 0.20, 0.23, 0.34);
      if (U.uMoonDir.value.y < 0.2) U.uMoonDir.value.set(-0.35, 0.8, 0.45).normalize();
    }
    seaBase.copy(U.uAmbSky.value);
    // the season on the land
    const se = seasonAt(sk.doy), sc = seasonColours(se), lu = land.uniforms;
    lu.uGrass.value.setRGB(...sc.grass); lu.uLeaf.value.setRGB(...sc.leaf);
    lu.uField0.value.setRGB(...sc.f0); lu.uField1.value.setRGB(...sc.f1); lu.uField2.value.setRGB(...sc.f2);
    lu.uSnowLine.value = se.snowLine - (RG ? 900 : 0); lu.uLowSnow.value = RG ? Math.max(se.lowSnow, se.paleSnow * 0.8) : se.lowSnow; lu.uPaleSnow.value = se.paleSnow; lu.uFlood.value = se.flood; lu.uPackIce.value = se.packIce; lu.uAsh.value = se.ash;
    lu.uLava.value = 0.55 + 0.75 * night; lu.uLights.value = sstep(0.35, 0.8, night);
    // the weather for this hour and season (recomputed when the time moves on more than a few minutes)
    if (!wst || Math.abs(abs - wstAbs) > 0.004 && (!clock.lapse || performance.now() - wstT > 240)) { wst = weather.state(abs); wstAbs = abs; wstT = performance.now(); sky2.set(wst); }
    lu.uFloodSpill.value = se.flood * (wst.flood ? 1.0 : 0.4);
    wxBase.fog.copy(U.uFogCol.value); wxBase.amb.copy(U.uAmbSky.value); wxBase.sun.copy(U.uSunCol.value); wxBase.top.copy(skyU.uTop.value); wxBase.haze.copy(U.uHazeCol.value);
    const parts = [];
    if (clock.lapse) parts.push(dateText(abs) + ' · time-lapse');
    else if (clock.mode === 'preview') parts.push('Preview', SEASONS.find(s => s[0] === clock.season)[1], HOURS.find(h => h[0] === clock.hour)[1]);
    else parts.push(RG ? dateText(abs + RG.lon0 / 360) + ' · ' + RG.name : dateText(abs) + (opts.worldTime ? '' : ' · the Stillness'));
    if (night > 0.5 && wv > 0.5) parts.push(wLit > 0.9 ? 'the Widow is full' : wLit < 0.1 ? 'the Widow is dark' : 'the Widow is up');
    if (night > 0.5 && ev > 0.5 && eLit > 0.15) parts.push('the Ember too');
    timeEl.textContent = parts.join(' · ');
  }

  // --- the frame loop
  const tmp = new THREE.Vector3();
  let last = performance.now(), raf = 0, alive = true, gone = false, timeTick = 0, bakeTick = 0;
  let manuallyPaused = false, contextLost = false, pageVisible = !document.hidden, inView = true;
  const perf = { t: 0, n: 0, max: maxDpr };

  // --- quality. Auto aims for 60 frames a second and never lets the map drop under 30: when frames run long it
  // lightens at once (fewer pixels, fewer and larger terrain tiles, fewer shadow samples, half the cloud slices),
  // and when there's room for a while it tries one step richer. Smooth never goes richer than the light setting;
  // Detailed always draws everything.
  const TIERS = [[maxDpr, 2.6, 7], [Math.min(maxDpr, 1.1), 2.3, 5], [0.9, 2.0, 4], [0.72, 1.7, 3]].map(([pr, split, shadow], i) =>
    ({ pr, split, shadow: Math.min(shadow, lowPower ? 4 : 7) }));
  let qMode = 'auto'; try { qMode = localStorage.getItem('marrow-map-quality') || 'auto'; } catch (e) { }
  if (!['auto', 'smooth', 'detailed'].includes(qMode)) qMode = 'auto';
  let tier = 0;
  const gov = { t: 0, n: 0, fastT: 0, coolUntil: 0, cool: 20000, fps: 60 };
  function applyTier(t) {
    tier = Math.max(0, Math.min(3, t)); const q = TIERS[tier];
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.pr)); resize();
    land.setDetail({ split: q.split, shadowSteps: q.shadow }); sky2.setQuality(tier); trafR.setQuality(tier);
  }
  function setQualityMode(m) {
    qMode = m; try { localStorage.setItem('marrow-map-quality', m); } catch (e) { }
    gov.t = gov.n = gov.fastT = 0; gov.cool = 20000; gov.coolUntil = 0;
    applyTier(m === 'detailed' ? 0 : m === 'smooth' ? Math.max(tier, 2) : tier);
  }
  function governQuality(dt) {
    if (qMode === 'detailed') return;
    gov.t += dt; gov.n++;
    if (gov.t < 1.5) return;
    const avg = gov.t / gov.n, nowMs = performance.now(), floor = qMode === 'smooth' ? 2 : 0;
    gov.fps = 1 / avg;
    if (avg > 1 / 34 && tier < 3) {   // under about 34 frames a second: lighten straight away, and wait longer each time before trying richer again
      applyTier(tier + 1); gov.coolUntil = nowMs + gov.cool; gov.cool = Math.min(300000, gov.cool * 2); gov.fastT = 0;
    } else if (avg < 1 / 56 && tier > floor) {   // a steady 60 for a while: try one step richer
      gov.fastT += gov.t; if (gov.fastT > 4 && nowMs > gov.coolUntil) { applyTier(tier - 1); gov.fastT = 0; }
    } else gov.fastT = 0;
    gov.t = 0; gov.n = 0;
  }
  applyTier(qMode === 'smooth' ? 2 : 0);

  // the map's picture: clouds at full resolution on a strong device, at half or less on a phone (see makeCloudPass)
  const cloudPass = makeCloudPass(renderer, U);
  function drawMap() {
    const scale = qMode === 'detailed' ? 1 : tier >= 3 ? 0.34 : tier >= 2 ? 0.42 : tier >= 1 || lowPower ? 0.5 : 1;
    cloudPass.render(scene, camera, scale);
  }

  // --- battery: when nothing is moving and no one is touching the map, draw about 15 frames a second instead of 60
  let lastInput = performance.now(), lastStep = 0, idleNow = false;
  const camPrev = new THREE.Vector3(), tgtPrev = new THREE.Vector3();
  const poke = () => { lastInput = performance.now(); };
  ['pointerdown', 'pointermove', 'wheel', 'touchstart'].forEach(ev => root.addEventListener(ev, poke, { passive: true }));
  window.addEventListener('keydown', poke);
  controls.addEventListener('change', poke);
  function busy(now) {
    if (mode !== 'map') return true;   // the sea and the globe have living things to watch
    if (now - lastInput < 2500 || fly || turnTo != null || following || clock.lapse) return true;
    if (land.stream && land.stream.requests > land.stream.loaded) return true;   // tiles still arriving
    if (camera.position.distanceToSquared(camPrev) > 1e-10 || controls.target.distanceToSquared(tgtPrev) > 1e-10) return true;
    return false;
  }
  function frame(now) {
    raf = 0;
    if (!alive || manuallyPaused || contextLost || !pageVisible || !inView) return;
    raf = requestAnimationFrame(frame);
    idleNow = !busy(now);
    if (idleNow && now - lastStep < 66) return;
    lastStep = now;
    step(now);
    camPrev.copy(camera.position); tgtPrev.copy(controls.target);
  }
  function stopRender() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0; wxSound.suspend();
  }
  function startRender() {
    if (!alive || manuallyPaused || contextLost || !pageVisible || !inView || raf) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function onVisibility() {
    pageVisible = !document.hidden;
    if (pageVisible) startRender(); else stopRender();
  }
  function onContextLost(event) {
    event.preventDefault();
    contextLost = true;
    stopRender();
  }
  function onContextRestored() {
    contextLost = false;
    startRender();
  }
  document.addEventListener('visibilitychange', onVisibility);
  const visibilityObserver = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver(entries => {
      const entry = entries[0];
      if (!entry) return;
      inView = entry.isIntersecting;
      if (inView) startRender(); else stopRender();
    }) : null;
  if (visibilityObserver) visibilityObserver.observe(root);
  renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);
  renderer.domElement.addEventListener('webglcontextrestored', onContextRestored, false);
  function step(now, manual) {
    const raw = Math.min(1, (now - last) / 1000), dt = Math.min(0.1, raw); last = now;
    U.uTime.value += dt;
    // keep it smooth on slower phones (not counted while idling, or for test and filming frames)
    perf.t += dt; perf.n++;
    if (!manual && !idleNow) governQuality(raw);   // the real time between frames, so a slow phone is seen as slow
    if (clock.lapse) { clock.lapse.abs += Math.min(dt, 0.1) * clock.lapse.rate / 26; lapseTick += dt; if (lapseTick > 0.05) { lapseTick = 0; applyTime(); } }
    timeTick += dt; if (timeTick > 1) { timeTick = 0; if (clock.mode === 'live' && opts.worldTime) { applyTime(); if (mode === 'globe' && ++bakeTick >= 20) { bakeTick = 0; bakeGlobe(); } } }

    if (mode === 'sea') {
      if (keys['+'] || keys['='] || keys.r) seaZoom(1 - dt * 1.5);
      if (keys['-'] || keys.f) { if (atMax()) { outT += dt; if (outT > 0.4) { outT = 0; toGlobe(); return; } } else seaZoom(1 + dt * 1.5); }
      if (seaFly) {
        seaFly.t = Math.min(1, seaFly.t + dt / 2.8); const k = seaFly.t < 0.5 ? 4 * seaFly.t ** 3 : 1 - (-2 * seaFly.t + 2) ** 3 / 2;
        const d = Math.exp(Math.log(seaFly.d0) + (Math.log(seaFly.d1) - Math.log(seaFly.d0)) * k);
        seaCam.position.copy(seaCtl.target).add(new THREE.Vector3().setFromSphericalCoords(d, seaFly.p0 + (seaFly.p1 - seaFly.p0) * k, seaFly.az));
        if (seaFly.t >= 1) seaFly = null;
      }
      seaCtl.update();
      if (seaCam.position.y < 0.02) seaCam.position.y = 0.02;
      const sd = seaCam.position.distanceTo(seaCtl.target);
      seaCam.near = Math.max(0.004, Math.min(sd * 0.03, seaCam.position.y * 0.6)); seaCam.far = 90000; seaCam.updateProjectionMatrix();
      U.uFogDensity.value = seaB.def.storm ? 0.014 : 0.35 / (sd + 400);
      seaW.update(dt, U.uTime.value, seaCam, renderer.domElement.height);
      if (skyNow) skyR.update(skyNow, 0.01, { moonIllum: moonNow ? moonNow.illum : 0, moonDir: moonNow && moonNow.dir, time: U.uTime.value });
      wxSound.update(dt, null, false);
      if (seaB.def.storm) U.uAmbSky.value.copy(seaBase).multiplyScalar(1 + seaW.flash * 1.4);
      if (seaB.def.drift && opts.worldTime && clock.mode === 'live') timeEl.textContent = dateText(abs + 0.025 * Math.sin(U.uTime.value * 0.37) + 0.008 * Math.sin(U.uTime.value * 1.9)) + ' · the clocks drift here';
      renderer.render(seaW.scene, seaCam);
      return;
    }
    if (mode === 'globe') {
      const tk = dt * 1.1 * Math.min(G.alt, 1.4);
      if (keys.w || keys.arrowup) G.lat = Math.min(1.45, G.lat + tk); if (keys.s || keys.arrowdown) G.lat = Math.max(-1.45, G.lat - tk);
      if (keys.d || keys.arrowright) G.lon += tk / Math.cos(G.lat); if (keys.a || keys.arrowleft) G.lon -= tk / Math.cos(G.lat);
      if (keys['+'] || keys['='] || keys.r) globeZoom(1 - dt * 1.4); if (keys['-'] || keys.f) globeZoom(1 + dt * 1.4);
      const frac = abs - Math.floor(abs);
      globe.update(dt, frac, abs, layers.clouds);
      if (mode !== 'globe') return;   // a fly-down finished inside that update and handed over to a map: leave its names hidden
      if ((patchCheck += dt) > 0.4) { patchCheck = 0; showRegionPatch(nearestRegion()); }
      wxSound.update(dt, null, false);
      const w = root.clientWidth, h = root.clientHeight, sp = G.alt > 0.045 ? globe.project(globe.C, w, h) : null;
      if (sp) { glEl.style.display = ''; glEl.style.transform = `translate(${sp.x}px,${sp.y}px)`; glEl.style.opacity = sstep(0.045, 0.12, G.alt); } else glEl.style.display = 'none';
      rgEls.forEach(r => { const q = G.alt > 0.045 ? globe.project(r.t.f.C, w, h) : null; if (q) { r.el.style.display = ''; r.el.style.transform = `translate(${q.x}px,${q.y}px)`; r.el.style.opacity = sstep(0.045, 0.12, G.alt); } else r.el.style.display = 'none'; });
      gPins.forEach(g => {
        const lp = layers.labels && G.alt < g.hi && G.alt > g.lo ? globe.project(g.dir, w, h) : null;
        if (lp) { g.el.style.transform = `translate(${lp.x.toFixed(1)}px,${lp.y.toFixed(1)}px)`; g.el.style.opacity = (sstep(g.hi, g.hi * 0.6, G.alt) * sstep(g.lo, g.lo * 1.6, G.alt)).toFixed(2); }
        if (!!lp !== g.shown) { g.el.style.display = lp ? '' : 'none'; g.shown = !!lp; }
      });
      levs.forEach(b => {
        if (!b.el) return;
        const lp = layers.labels && G.alt < 0.7 && G.alt > 0.02 ? globe.project(b.dir, w, h) : null;
        if (lp) { b.el.style.display = ''; b.el.style.transform = `translate(${lp.x}px,${lp.y}px)`; b.el.style.opacity = sstep(0.7, 0.35, G.alt) * sstep(0.02, 0.05, G.alt); } else b.el.style.display = 'none';
      });
      cap.style.opacity = sstep(0.12, 0.5, G.alt);
      return;
    }

    // keyboard: pan, turn, zoom
    const az = controls.getAzimuthalAngle(), sp = keyboardPanSpeed(camera.position.distanceTo(controls.target)) * dt;
    const fwd = new THREE.Vector3(-Math.sin(az), 0, -Math.cos(az)), right = new THREE.Vector3(Math.cos(az), 0, -Math.sin(az));
    const mv = new THREE.Vector3();
    if (keys.w || keys.arrowup) mv.add(fwd); if (keys.s || keys.arrowdown) mv.sub(fwd);
    if (keys.d || keys.arrowright) mv.add(right); if (keys.a || keys.arrowleft) mv.sub(right);
    if (mv.lengthSq()) { mv.setLength(sp); controls.target.add(mv); camera.position.add(mv); }
    if (keys.q || keys.e) { const ang = (keys.q ? 1 : -1) * dt * 1.2; const off = camera.position.clone().sub(controls.target); off.applyAxisAngle(new THREE.Vector3(0, 1, 0), ang); camera.position.copy(controls.target).add(off); }
    if (keys['+'] || keys['='] || keys.r) zoomBy(1 - dt * 1.5);
    if (keys['-'] || keys.f) { if (camera.position.distanceTo(controls.target) >= controls.maxDistance * 0.985) { outT += dt; if (outT > 0.4) { outT = 0; toGlobe(); } } else zoomBy(1 + dt * 1.5); }
    if (!opts.placing) {   // high up you look down at the map; low down you can tip your head up to see the clouds overhead
      const altU = camera.position.y - groundAt(camera.position.x / S + 0.5, camera.position.z / S + 0.5);
      controls.maxPolarAngle = 1.45 + 0.4 * sstep(5, 1.5, altU) - 0.85 * sstep(650, 1120, camera.position.distanceTo(controls.target));
    }

    if (fly) {
      fly.t = Math.min(1, fly.t + dt / 1.2); const k = fly.t < 0.5 ? 4 * fly.t ** 3 : 1 - (-2 * fly.t + 2) ** 3 / 2;
      controls.target.lerpVectors(fly.from, fly.to, k);
      camera.position.copy(controls.target).add(fly.dir.clone().multiplyScalar(fly.d0 + (fly.d1 - fly.d0) * k));
      if (fly.t >= 1) fly = null;
    }
    if (turnTo !== null) {
      const cur = controls.getAzimuthalAngle(); let diff = turnTo - cur; diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      const st = diff * Math.min(1, dt * 6); const off = camera.position.clone().sub(controls.target); off.applyAxisAngle(new THREE.Vector3(0, 1, 0), st); camera.position.copy(controls.target).add(off);
      if (Math.abs(diff) < 0.002) turnTo = null;
    }
    // zooming heads for the land you're looking at: the free-look camera can turn its look point off the ground (into
    // the sky, or far ahead), and a pinch only ever closes in on that point, by less and less, so keep it on the land
    if (!fly && turnTo === null && !following) anchorTarget();
    // OrbitControls computes a conventional orbit around its target. Rebase
    // that result into a game-style free-look camera: retain the camera's world
    // position during rotation, while carrying actual pan translation with it.
    const cameraBeforeControlUpdate = camera.position.clone();
    const targetBeforeControlUpdate = controls.target.clone();
    // OrbitControls scales pointer-pan distance with camera distance. A bounded
    // square-root boost prevents close-up panning from becoming nearly immobile.
    controls.panSpeed = 0.9 * panScaleForDistance(cameraBeforeControlUpdate.distanceTo(targetBeforeControlUpdate));
    controls.update();
    if (!fly && turnTo === null) {
      const cameraAfterControlUpdate = camera.position.clone();
      const targetAfterControlUpdate = controls.target.clone();
      const rebased = rebaseOrbitCamera(
        cameraBeforeControlUpdate.toArray(),
        targetBeforeControlUpdate.toArray(),
        cameraAfterControlUpdate.toArray(),
        targetAfterControlUpdate.toArray()
      );
      camera.position.fromArray(rebased.camera);
      controls.target.fromArray(rebased.target);
    }
    // keep the camera over the map and above the ground
    const lim = S * 0.56;
    const cx = Math.max(-lim, Math.min(lim, controls.target.x)), cz = Math.max(-lim, Math.min(lim, controls.target.z));
    if (cx !== controls.target.x || cz !== controls.target.z) { tmp.set(cx - controls.target.x, 0, cz - controls.target.z); controls.target.add(tmp); camera.position.add(tmp); }
    const gt = groundAt(controls.target.x / S + 0.5, controls.target.z / S + 0.5);
    // Do not force the look target onto the terrain: free-look must retain its
    // actual pitch rather than being pulled toward a distant ground point.
    const gc = groundAt(camera.position.x / S + 0.5, camera.position.z / S + 0.5) + 0.15;
    if (camera.position.y < gc) camera.position.y = gc;
    compass.querySelector('svg').style.transform = `rotate(${controls.getAzimuthalAngle()}rad)`;

    const dist = camera.position.distanceTo(controls.target);
    if (dist < S * 0.24) { requestHD(); land.requestMaterials(); }
    const above = Math.max(0.06, camera.position.y - gc + 0.15);
    // depth range that fits the view: a close near plane when low, and a far plane only as far as the haze lets you see
    camera.near = Math.min(20, Math.max(0.02, above * 0.3)); camera.far = Math.min(90000, Math.max(3000, dist * 45)); camera.updateProjectionMatrix();
    U.uFogDensity.value = 0.55 / (dist + 600);
    sky.position.copy(camera.position);
    // the sky for the eye's height: the air thins to black space on the way up to orbit (km, the vertical scale undone)
    if (skyNow) { camera.getWorldDirection(_fwd); skyR.update(skyNow, Math.max(0, camera.position.y) / EX, { moonIllum: moonNow ? moonNow.illum : 0, moonDir: moonNow && moonNow.dir, time: U.uTime.value, patterns: layers.patterns, busy: !!clock.lapse, view: { fwd: [_fwd.x, _fwd.y, _fwd.z], fov: camera.fov * Math.PI / 180, aspect: camera.aspect } }); }
    skyR.stars.u.uPx.value = renderer.getPixelRatio();
    placeStarNames();

    routes.visible = true; routes.children.forEach(r => { r.visible = r.renderOrder === 1 || layers.routes; });
    // the weather round the camera: decks over the land, rain and snow when you're low, fog you fly into, lightning
    wxNow = sky2.update(dt, camera, controls.target, { on: layers.clouds, weather, time: U.uTime.value, pxHigh: renderer.domElement.height, sink: sinkInfo,
      groundY: gc - 0.15, whiteout: wst ? wst.events.whiteout * sstep(0.34, 0.22, controls.target.z / S + 0.5) : 0,
      onThunder: (x, z) => wxSound.thunder(Math.hypot(x - camera.position.x, z - camera.position.z, Math.max(0, camera.position.y) / EX)) });
    wxSound.update(dt, wxNow, layers.clouds && mode === 'map');
    if (layers.traffic && Math.abs(abs - trafAbs) > 1e-7) { trafList = traffic.at(abs); trafAbs = abs; }
    placedNow = trafR.update(layers.traffic ? trafList : [], camera, controls.target, { on: layers.traffic, time: U.uTime.value, abs, pxHigh: renderer.domElement.height });
    if (following && !down && !fly) {   // ride along with the traveller you're following, and keep its card current
      const t = trafList.find(q => q.id === following);
      if (t) {
        const [wx, wz] = trafR.worldOf(t), d = new THREE.Vector3(wx, groundAt(wx / S + 0.5, wz / S + 0.5), wz).sub(controls.target);   // stay right on it: in a time-lapse a ship covers kilometres a frame
        controls.target.add(d); camera.position.add(d);
        followTick += dt; if (followTick > 0.5 && selected && selected.traveller) { followTick = 0; const lines = card.querySelector('.lines'); if (lines) lines.innerHTML = linesHTML(traffic.describe(t)); }
      } else following = null;   // the journey is over
    }
    if (wxNow) {
      // under a grey sky the light goes flat and grey; in fog the world closes in; lightning lights everything for a moment
      const og = wxNow.overcast * 0.85, lum = c => c.r * 0.3 + c.g * 0.55 + c.b * 0.15;
      const grey = (c, k) => { const l = lum(c); c.r += (l - c.r) * k; c.g += (l - c.g) * k; c.b += (l - c.b) * k; return c; };
      U.uSunCol.value.copy(wxBase.sun).multiplyScalar(1 - 0.55 * og);
      U.uAmbSky.value.copy(wxBase.amb).multiplyScalar(1 - 0.12 * og).addScalar(wxNow.flash * 0.25);
      U.uFogCol.value.copy(grey(wxBase.fog.clone(), og * 0.7)).multiplyScalar(1 - 0.18 * og);
      skyU.uTop.value.copy(grey(wxBase.top.clone(), og * 0.8)).lerp(U.uFogCol.value, og * 0.6); skyU.uSkyMix.value = og * 0.7;
      U.uHazeCol.value.copy(grey(wxBase.haze.clone(), og * 0.7));
      if (wxNow.fogIn > 0.01) {
        const fc = new THREE.Color().copy(wxBase.amb).multiplyScalar(0.9).add(new THREE.Color().copy(wxBase.sun).multiplyScalar(0.45));
        fc.lerp(new THREE.Color(0.86, 0.89, 0.94).multiplyScalar(0.35 + 0.65 * Math.min(1, lum(wxBase.sun) * 1.4 + 0.2)), Math.min(1, wxNow.white));   // a whiteout: ground and sky one white
        U.uFogCol.value.lerp(fc, wxNow.fogIn * 0.85); U.uHazeCol.value.lerp(fc, wxNow.fogIn * 0.85); skyU.uTop.value.lerp(fc, wxNow.fogIn); skyU.uSkyMix.value = Math.max(skyU.uSkyMix.value, wxNow.fogIn);
        U.uFogDensity.value += (0.9 - U.uFogDensity.value) * wxNow.fogIn;
      }
    } else {
      U.uSunCol.value.copy(wxBase.sun); U.uAmbSky.value.copy(wxBase.amb); U.uFogCol.value.copy(wxBase.fog); skyU.uTop.value.copy(wxBase.top); skyU.uSkyMix.value = 0; U.uHazeCol.value.copy(wxBase.haze);
    }
    plumes.forEach(pl => {
      const p = pl.pts.geometry.attributes.position, a = pl.pts.geometry.attributes.aAge;
      for (let i = 0; i < a.count; i++) {
        let g = a.array[i] + dt / pl.life; if (g >= 1) g -= 1; a.array[i] = g; const s = pl.st[i];
        p.array[i * 3] = pl.top.x + s.dx * (0.4 + g * 4) + g * 9; p.array[i * 3 + 1] = pl.top.y + g * pl.rise * s.v; p.array[i * 3 + 2] = pl.top.z + s.dz * (0.4 + g * 4) + g * 3.5;
      }
      p.needsUpdate = true; a.needsUpdate = true;
      pl.pts.material.uniforms.uScale.value = renderer.domElement.height * 0.9;
      pl.pts.visible = layers.clouds;
    });

    routeU.uRes.value.set(renderer.domElement.width, renderer.domElement.height); routeU.uDash.value = Math.max(0.6, dist * 0.022);
    routes.children.forEach(r => { r.material.uniforms.uWidth.value = r.userData.w * renderer.getPixelRatio() * (0.8 + 0.4 * sstep(600, 60, dist)); });
    land.uniforms.uBorders.value += ((layers.borders ? 1 : 0) - land.uniforms.uBorders.value) * Math.min(1, dt * 5);
    land.update(camera);
    if (span) { span.drv.begin(); span.mind.update(dt, { night: U.uNight.value > 0.5 }, span.drv.P); span.drv.end(dt, U.uTime.value); }   // Span wades on, as it chooses
    if (titans) titans.update(dt, currentAbs(), U.uTime.value, U.uNight.value, { camera, w: root.clientWidth, h: root.clientHeight });
    drawMap();

    // markers follow their spots on the ground; names come in as you get closer, and the more important name wins a collision
    const w = root.clientWidth, h = root.clientHeight, boxes = [];
    const shown = [];
    marks.forEach(m => {
      tmp.copy(m.w).project(camera);
      const behind = tmp.z > 1 || tmp.x < -1.3 || tmp.x > 1.3 || tmp.y < -1.3 || tmp.y > 1.3;
      if (m.goods) m.goods.style.display = 'none';
      if (behind) { m.el.style.display = 'none'; return; }
      m.el.style.display = '';
      m.sx = (tmp.x * 0.5 + 0.5) * w; m.sy = (-tmp.y * 0.5 + 0.5) * h;
      const k = m.pin.kind;
      m.isText = k === 'region' || k === 'sea' || (k === 'feature' && !m.pin.ref);
      if (m.isText) {
        m.want = !layers.labels ? 0 : k === 'region' ? sstep(150, 330, dist) : k === 'sea' ? sstep(140, 300, dist) : sstep(700, 420, dist) * sstep(30, 90, dist);
        m.el.style.transform = `translate(${m.sx}px,${m.sy}px) translate(-50%,-50%)`;
      } else {
        m.el.style.transform = `translate(${m.sx}px,${m.sy}px)`;
        const md = camera.position.distanceTo(m.w);
        m.want = !layers.labels ? 0 : (m === selected || md < m.near) ? 1 : 0;
        m.el.style.opacity = k === 'feature' ? sstep(800, 500, dist) : 1;
      }
      shown.push(m);
    });
    shown.sort((a, b) => (b === selected) - (a === selected) || b.prio - a.prio);
    shown.forEach(m => {
      let vis = m.want;
      if (vis > 0.05) {
        const tw = m.pin.name.length * (m.isText ? (m.pin.kind === 'region' ? 13 : 8) : 7) + (m.isText ? 0 : 18), th = m.isText ? 22 : 16;
        const bx = m.isText ? [m.sx - tw / 2, m.sy - th / 2, m.sx + tw / 2, m.sy + th / 2] : [m.sx - 12, m.sy - 12, m.sx + tw, m.sy + 6];
        if (boxes.some(b => bx[0] < b[2] && bx[2] > b[0] && bx[1] < b[3] && bx[3] > b[1])) vis = m === selected ? vis : 0;
        else boxes.push(bx);
      }
      if (m.isText) m.el.style.opacity = vis; else if (m.label) m.label.style.opacity = vis;
      if (m.goods && layers.goods && m.pin.kind === 'region') {
        const gv = sstep(90, 200, dist);
        if (gv > 0.02) { m.goods.style.display = ''; m.goods.style.opacity = gv; m.goods.style.transform = `translate(${m.sx}px,${m.sy + 16}px)`; }
      }
    });
  }
  applyTime();
  if (opts.view && opts.view.globe && !opts.placing) { toGlobe(); Object.assign(G, opts.view.globe); flash.style.opacity = 0; fadeCv.style.opacity = 0; if (opts.view.enter) flyDown(HERE); }
  startRender();
  // --- the finer land is requested only when the camera approaches the surface
  let hdRequested = false, hdRetryAt = 0;
  function requestHD() {
    if (hdRequested || Date.now() < hdRetryAt) return;
    hdRequested = true;
    loadHD();
  }
  function loadHD() {
    const hdData = () => RG ? (window.MARROW_REGIONS_HD || {})[RG.id] : window.MARROW_TERRAIN_HD;
    if (hdData()) return useHD();
    const script = document.createElement('script');
    script.src = RG ? 'map/regions/' + RG.id + '/terrain-hd.js' : 'map/terrain-hd.js';
    script.onload = useHD;
    script.onerror = () => { hdRequested = false; hdRetryAt = Date.now() + 5000; };
    document.head.appendChild(script);
    function useHD() {
      if (!alive || !hdData()) return;
      readLand(hdData()).then(H => {
        if (!alive) return;
        land.setData(H);
        if (mode === 'globe') bakeGlobe();
        marks.forEach(m => { m.w = pinPos(m.pin); });
        buildRoutes(); trafR.setPaths(drawnPaths, riverPaths, opts.routes || []);
      }).catch(() => { hdRequested = false; hdRetryAt = Date.now() + 5000; });
    }
  }
  // Span, wading the edge of the Western Deep — on the far western horizon from the known lands, at its true size
  const spanDef = RG ? null : BEASTS.find(d => d.mapX != null);
  let span = null;
  const spanTimer = spanDef ? setTimeout(() => {
    if (!alive || gone) return;
    loadBeast(spanDef, U).then(g => {
      if (!alive || gone) return;
      face(g, spanDef.heading); const p = toWorld(spanDef.mapX, spanDef.mapY, 0); g.position.set(p.x, spanDef.y, p.z); scene.add(g);
      span = { g, mind: makeMind(spanDef), drv: makeDriver(g, spanDef) };
    }).catch(() => {});
  }, 900) : 0;
  // titans, in a region that has them (the Kneeling Fields), at true size [[09 > Titans]]; their names find them
  if (RG && T.ichor) controls.minDistance = 0.1;   // down among the titans: a calf is only house-sized
  const titans = RG ? makeTitans({ region: RG.id, ichor: T.ichor, scene, U, toWorld, groundAt, S,
    onPick: Object.assign(o => { following = null; flyTo(o.g.position.clone(), Math.max(controls.minDistance, o.d.size * 8)); }, { root }) }) : null;

  return {
    flyTo(name) { const m = marks.find(x => x.pin.name === name); if (m) { if (mode !== 'map') toMap(m.pin.x, m.pin.y); select(m); flyTo(m.w, 90); } },
    globe(alt, lat, lon) { if (mode !== 'globe') toGlobe(); G.anim = null; if (alt) G.alt = alt; if (lat != null) G.lat = lat; if (lon != null) G.lon = lon; },
    mode() { return mode; },
    view() { if (mode === 'globe') return { globe: { lat: G.lat, lon: G.lon, alt: G.alt } }; const t = controls.target; return { x: t.x / S + 0.5, y: t.z / S + 0.5, dist: camera.position.distanceTo(t), az: controls.getAzimuthalAngle(), polar: controls.getPolarAngle() }; },
    renderOnce(t) { const d = typeof t === 'number' ? Math.min(0.1, t) * 1000 : 16; last = performance.now() - d; step(performance.now(), true); if (typeof t === 'number') { perf.t = 0; perf.n = 0; } },   // t: seconds to advance (tests and filming)
    setMoment(abs) { clock.fixed = abs; applyTime(); },   // tests and filming: show one exact moment
    setPreview(hour, season) { clock.mode = hour ? 'preview' : 'live'; if (hour) clock.hour = hour; if (season) clock.season = season; applyTime(); if (mode === 'globe') bakeGlobe(); },
    look(x, y, dist, polar, az) { controls.target.copy(toWorld(x, y, land.heightAt(x, y))); camera.position.copy(controls.target).add(new THREE.Vector3().setFromSphericalCoords(dist, polar == null ? 0.7 : polar, az || 0)); controls.update(); },
    debug(v) { land.uniforms.uDebug.value = v; },
    sea(name) { const b = levs.find(x => x.def.name === name && x.def.sea); if (b) toSea(b); return !!b; },
    seaView(dist, polar, az) { seaFly = null; seaCam.position.copy(seaCtl.target).add(new THREE.Vector3().setFromSphericalCoords(dist, polar, az)); seaCtl.update(); },
    seaReady() { return !!(seaW && seaW.beast); },
    seaAct(name) { if (seaW && seaW.mind) seaW.mind.act(name); return seaW && seaW.mind ? seaW.mind.now() : null; },
    _inner() { return { scene, routes, renderer, camera, controls, seaW, seaCam, seaCtl, THREE, globe, levs, wxSound, sky2, weather, wst: () => wst, wxNow: () => wxNow, traffic, trafR, skyR, skyNow: () => skyNow, moonNow: () => moonNow, travellers: () => trafList, placed: () => placedNow, selectTraveller, following: () => following, cloudPass, quality: () => ({ mode: qMode, tier, fps: gov.fps, idle: idleNow, pr: renderer.getPixelRatio() }), setQualityMode }; },
    setLayer(k, on) { layers[k] = on; legend.style.display = layers.borders && !selected ? '' : 'none'; if (k === 'borders') land.uniforms.uBorders.value = on ? 1 : 0; },
    setSpatialState(nextState) { syncSpatialState(nextState); },
    stats() { return { routes: routes.children.length, spatialFeatures: spatialObjects.size, rverts: routes.children.reduce((a, r) => a + r.geometry.attributes.position.count, 0), tiles: land.mesh.geometry.instanceCount, stream: land.stream ? { ...land.stream } : null, titans: titans ? titans.info() : null, patch: patchOn, calls: renderer.info.render.calls, tris: renderer.info.render.triangles }; },
    pause() { manuallyPaused = true; stopRender(); },
    resume() { manuallyPaused = false; startRender(); },
    unmount() {
      alive = false; gone = true; stopRender(); if (titans) titans.dispose();
      try { sky2.dispose(); wxSound.dispose(); trafR.dispose(); cloudPass.dispose(); } catch (e) { }
      if (spanTimer) clearTimeout(spanTimer);
      if (ro) ro.disconnect(); else window.removeEventListener('resize', resize);
      if (visibilityObserver) visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost, false);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored, false);
      window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku);
      controls.dispose(); globe.dispose(); land.dispose(); if (seaW) { seaCtl.dispose(); seaW.dispose(); } if (bakeRT) bakeRT.dispose();
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { Object.values(o.material.uniforms || {}).forEach(u => u && u.value && u.value.isTexture && u.value.dispose()); if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
      renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { }
      root.remove();
    },
  };
}
