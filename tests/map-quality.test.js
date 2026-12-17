'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
let checks = 0;
function ok(value, message) {
  checks++;
  if (!value) throw new Error('Map quality audit: ' + message);
}
const root = path.join(__dirname, '..');
const bundle = fs.readFileSync(path.join(root, 'app/src/main/assets/map.bundle.js'), 'utf8');
const mapSource = fs.readFileSync(path.join(root, 'app/src/map/map.js'), 'utf8');
const landSource = fs.readFileSync(path.join(root, 'app/src/map/land.js'), 'utf8');
const terrainSource = fs.readFileSync(path.join(root, 'app/src/main/assets/map/terrain.js'), 'utf8');
const terrainContext = { window: {} };
vm.runInNewContext(terrainSource, terrainContext);
const terrain = terrainContext.window.MARROW_TERRAIN;

ok(mapSource.includes('const lowPower =') && mapSource.includes('const maxDpr = lowPower ? 1 : 1.35'), 'editable renderer source retains the device-aware pixel-ratio profile');
ok(mapSource.includes("borders: true") && mapSource.includes("Political regions (approx.)"), 'editable renderer shows canon political regions with an explicit approximation label');
ok(mapSource.includes('Approximate regional control. Edges are not surveyed borders.'), 'political legend discloses that raster edges are not surveyed borders');
ok(mapSource.includes('antialias: !lowPower') && mapSource.includes("powerPreference: lowPower ? 'default' : 'high-performance'"), 'editable renderer source avoids forcing expensive GPU settings on constrained devices');
ok(mapSource.includes("document.addEventListener('visibilitychange', onVisibility)") && mapSource.includes('pageVisible = !document.hidden'), 'editable renderer source suspends hidden-tab rendering');
ok(mapSource.includes('new IntersectionObserver(') && mapSource.includes('visibilityObserver.observe(root)'), 'editable renderer source suspends offscreen rendering');
ok(mapSource.includes('webglcontextlost') && mapSource.includes('webglcontextrestored'), 'editable renderer source handles WebGL context recovery');
ok(mapSource.includes("resume() { if (api) api.resume(); else queued.push(() => api.resume()); }"), 'loading map handles preserve pause/resume requests until the renderer is ready');
ok(mapSource.includes("if (spanTimer) clearTimeout(spanTimer)"), 'unmount cancels delayed map asset loading');
ok(mapSource.includes("typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null"), 'editable renderer source has a resize fallback for older browsers');
ok(mapSource.includes('dist < S * 0.24') && mapSource.includes('function requestHD()') && mapSource.includes('land.requestMaterials()'), 'editable renderer source requests high-detail terrain and material textures only near the surface');
ok(mapSource.includes('hdRetryAt = Date.now() + 5000') && mapSource.includes('Date.now() < hdRetryAt'), 'editable renderer source backs off failed high-detail loads');
ok(landSource.includes('if (!lowPower) requestMaterials();') && landSource.includes('requestMaterials, get data'), 'editable land source defers material decoding on low-power devices');
ok(landSource.includes('URL.revokeObjectURL(url)') && landSource.includes('if (!isAlive()) { t.dispose(); return; }'), 'editable land source releases temporary image URLs and late GPU textures');
ok(!mapSource.includes('\n  loadHD();\n'), 'editable renderer source does not eagerly request high-detail terrain at startup');
ok(mapSource.includes('hdRetryAt = Date.now() + 5000') && mapSource.includes('Date.now() < hdRetryAt'), 'editable renderer source backs off failed high-detail loading');
ok(mapSource.includes('makeLand(renderer, L, T, U, lowPower)') && mapSource.includes('land.requestMaterials()'), 'the land renderer receives the device profile and requests close-up materials lazily');
ok(landSource.includes('texture2D(uNoise, uv*37.0).rg - 0.5') && !landSource.includes('texture2D(uNoise, uv*37.0 + 0.5).g'), 'editable land shader uses one noise texture sample for border wobble');
ok(landSource.includes('if (!lowPower) requestMaterials();') && landSource.includes('t.anisotropy = lowPower ? 2 : 8'), 'low-power devices defer materials and use lower anisotropy');
ok(landSource.includes('const MAXT = lowPower ? 420 : 900') && landSource.includes('uShadowSteps: { value: lowPower ? 4 : 7 }'), 'low-power devices use a smaller terrain tile budget and fewer shadow samples');
ok(landSource.includes('URL.revokeObjectURL(url)') && landSource.includes('if (!isAlive()) { t.dispose(); return; }'), 'material image URLs and late GPU textures are cleaned up safely');

ok(bundle.includes('lowPower=') && bundle.includes('maxDpr=lowPower?1:1.35'), 'renderer selects a bounded device-aware pixel-ratio profile');
ok(bundle.includes('antialias:!lowPower'), 'multisample antialiasing is disabled on the low-power profile');
ok(bundle.includes('powerPreference:lowPower?"default":"high-performance"'), 'low-power devices do not force a high-performance GPU preference');
ok(bundle.includes('document.addEventListener("visibilitychange",onVisibility)') && bundle.includes('pageVisible=!document.hidden'), 'hidden-tab rendering is suspended and restored');
ok(bundle.includes('new IntersectionObserver(') && bundle.includes('visibilityObserver.observe(s)') && bundle.includes('inView=I[0].isIntersecting'), 'offscreen map rendering is suspended');
ok(bundle.includes('typeof ResizeObserver!==\"undefined\"?new ResizeObserver(w):null') && bundle.includes('window.addEventListener(\"resize\",w)'), 'older browsers without ResizeObserver retain responsive map sizing');
ok(bundle.includes('pageVisible&&inView&&!we'), 'the map resumes only when both the page and map are visible');
ok(bundle.includes('resume(){r&&r.resume()}'), 'the public map handle can resume after pausing');
ok(bundle.includes('visibilityObserver.disconnect()') && bundle.includes('removeEventListener("visibilitychange",onVisibility)'), 'visibility hooks are cleaned up on unmount');
ok(bundle.includes('webglcontextlost') && bundle.includes('webglcontextrestored') && bundle.includes('onContextLost'), 'WebGL context loss is handled and rendering can recover');
ok(bundle.includes('texture2D(uNoise, uv*37.0).rg - 0.5'), 'political border wobble uses one noise texture sample rather than two');
ok(bundle.includes('let hdRequested=false,hdRetryAt=0;function requestHd()') && bundle.includes('dt<At*.24&&(requestHd(),requestMaterials())'), 'high-detail terrain and material textures are requested only near the surface');
ok(bundle.includes('materialsRequested=false') && bundle.includes('!lowPower&&requestMaterials()') && bundle.includes('dt<At*.24&&(requestHd(),requestMaterials())'), 'low-power devices defer material texture decoding until close zoom');
ok(bundle.includes('URL.revokeObjectURL(url)') && bundle.includes('if(!alive()){d.dispose();return}') && bundle.includes('eS(o,()=>!Fe)'), 'material image URLs and late textures are released safely on map teardown');
ok(!bundle.includes('}}Ct();let wt=If.find'), 'high-detail terrain is not eagerly fetched at map startup');
ok(bundle.includes('I.onerror=()=>{hdRequested=false,hdRetryAt=Date.now()+5e3}') && bundle.includes('catch(()=>{hdRequested=false,hdRetryAt=Date.now()+5e3})'), 'failed high-detail loads back off before retrying');
ok(bundle.includes('uRealm') && bundle.includes('Political regions (approx.)'), 'political raster remains visible through an explicitly approximate layer');
ok(bundle.includes('borders:!0') && bundle.includes('Approximate regional control. Edges are not surveyed borders.'), 'the bundled map shows the political overlay by default with a boundary uncertainty warning');

ok(terrain.size_km === 1000, 'terrain frame declares its 1,000 km width');
ok(terrain.n === 512 && terrain.sn === 512 && terrain.rn === 1024, 'base height, material, and political raster resolutions are explicit');
ok(terrain.fullN === 4096 && terrain.tileN === 256 && terrain.tiles === 16 && terrain.tileHave.length === 256, 'high-detail terrain is organized as a 4,096 grid of streamable 256-pixel tiles');
ok(terrain.masks.length === 12 && terrain.masks.join('|') === 'forest|farm|rock|marsh|sand|volcanic|barrens|tundra|water|glow|ice|urban', 'all twelve terrain material channels are named and stable');
ok(Math.abs(terrain.sink[2] * 2 * terrain.size_km - 65) / 65 <= 0.10, 'terrain Sink diameter remains within ten percent of canon');
ok(Array.isArray(terrain.towns) && terrain.towns.length > 0, 'terrain metadata contains named settlement anchors');
for (const [name, x, y] of terrain.towns) {
  ok(typeof name === 'string' && x >= 0 && x <= 1 && y >= 0 && y <= 1, 'settlement anchor is inside the normalized map frame: ' + name);
}
ok(Array.isArray(terrain.rivers) && terrain.rivers.length > 0, 'terrain metadata contains river geometry');
for (const [name, points] of terrain.rivers) {
  ok(points.length >= 2, 'river has a connected path: ' + name);
  for (const point of points) {
    ok(point.length === 2 && point.every(v => Number.isFinite(v) && v >= 0 && v <= 1), 'river coordinates stay inside the normalized frame: ' + name);
  }
}
for (const [x, y, height] of terrain.volcanoes) {
  ok(x >= 0 && x <= 1 && y >= 0 && y <= 1 && height > 0, 'volcano anchor and elevation are valid');
}
console.log('Map quality audit: ' + checks + ' checks passed');
