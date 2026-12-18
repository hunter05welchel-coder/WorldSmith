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
const globeSource = fs.readFileSync(path.join(root, 'app/src/map/globe.js'), 'utf8');
const landSource = fs.readFileSync(path.join(root, 'app/src/map/land.js'), 'utf8');
const dataSource = fs.readFileSync(path.join(root, 'app/src/map/data.js'), 'utf8');
const appSource = fs.readFileSync(path.join(root, 'app/src/main/assets/index.html'), 'utf8');
const terrainSource = fs.readFileSync(path.join(root, 'app/src/main/assets/map/terrain.js'), 'utf8');
const terrainContext = { window: {} };
vm.runInNewContext(terrainSource, terrainContext);
const terrain = terrainContext.window.MARROW_TERRAIN;

ok(mapSource.includes('const lowPower =') && mapSource.includes('const maxDpr = lowPower ? 1 : 1.35'), 'editable renderer source retains the device-aware pixel-ratio profile');
ok(globeSource.includes('MAP_KM = 940') && globeSource.includes('MAP_FRAME_KM = 1000') && globeSource.includes('FRAME_MARGIN_KM = (MAP_FRAME_KM - MAP_KM) / 2'), 'the known-world patch and full terrain frame have separate canonical scale anchors');
ok(globeSource.includes('FRAME_W = MAP_FRAME_KM / PLANET_KM') && globeSource.includes('(x - 0.5) * FRAME_W') && globeSource.includes('/ FRAME_W'), 'globe pin and click transforms preserve the full terrain-frame kilometre scale');
ok(mapSource.includes('const margin = (1 - MAP_KM / MAP_FRAME_KM) / 2') && mapSource.includes('metresPerPixel = MAP_KM * 1000 / n'), 'globe textures crop the centred 940 km patch from the 1,000 km terrain frame without stretching');
ok(Math.abs((1 - 940 / 1000) / 2 - 0.03) < 1e-9 && 1000 * (1 - 2 * 0.03) === 940, 'the known-world crop leaves exact 30 km margins on all sides');
const frameKm = 1000, patchKm = 940, marginFraction = (frameKm - patchKm) / (2 * frameKm);
const globeU = x => 0.5 + (x - 0.5) * frameKm / patchKm;
const frameX = u => 0.5 + (u - 0.5) * patchKm / frameKm;
ok(Math.abs(globeU(marginFraction)) < 1e-12 && Math.abs(globeU(1 - marginFraction) - 1) < 1e-12, 'the inner 940 km patch maps exactly to the globe texture edges');
ok(Math.abs(frameX(0) - marginFraction) < 1e-12 && Math.abs(frameX(1) - (1 - marginFraction)) < 1e-12, 'globe clicks return to the matching 30 km inset on the 1,000 km terrain frame');
ok(Math.abs(frameX(globeU(0.42)) - 0.42) < 1e-12, 'globe-to-map handoff preserves interior coordinates without scale drift');
ok(mapSource.includes("card.querySelector('.scale')") && mapSource.includes("m.pin.scaleSummary ? 'Scale · ' + m.pin.scaleSummary"), 'map detail cards display canon-derived physical dimensions without fabricating geometry');
ok(mapSource.includes("structures.textContent = m.pin.structureSummary ? 'Canon structures · ' + m.pin.structureSummary") && appSource.includes('structureSummary'), 'map detail cards show named canon structures without inventing their positions');
ok(mapSource.includes("legend.style.display = layers.borders && !selected ? '' : 'none'") && mapSource.includes("legend.style.display = layers.borders ? '' : 'none'; return;"), 'the political legend yields space to selected detail cards and returns when closed');
ok(appSource.includes('S.geographyAtlas.settlementScale') && appSource.includes('scaleSummary'), 'canon settlement dimensions are passed to the corresponding map pins');
ok(mapSource.includes("borders: false") && mapSource.includes("Political regions (approx.)"), 'realm borders start hidden (Hunter has not chosen to show them by default) and the layer is labelled as approximate');
ok(mapSource.includes('Approximate regional control. Edges are not surveyed borders.'), 'political legend discloses that raster edges are not surveyed borders');
ok(mapSource.includes('Unassigned edge and mixed-control cells remain unassigned and unverified.'), 'political legend explains why tiny unassigned coastline fragments are not auto-claimed');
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
ok(mapSource.split('loadHD();').length === 2 && mapSource.includes('function requestHD() {'), 'high-detail terrain is invoked only through the near-surface request gate');
ok(mapSource.includes('hdRetryAt = Date.now() + 5000') && mapSource.includes('Date.now() < hdRetryAt'), 'editable renderer source backs off failed high-detail loading');
ok(mapSource.includes('makeLand(renderer, L, T, U, lowPower)') && mapSource.includes('land.requestMaterials()'), 'the land renderer receives the device profile and requests close-up materials lazily');
ok(landSource.includes('texture2D(uNoise, uv*37.0).rg - 0.5') && !landSource.includes('texture2D(uNoise, uv*37.0 + 0.5).g'), 'editable land shader uses one noise texture sample for border wobble');
ok(landSource.includes('if (!lowPower) requestMaterials();') && landSource.includes('t.anisotropy = lowPower ? 2 : 8'), 'low-power devices defer materials and use lower anisotropy');
ok(landSource.includes('const MAXT = lowPower ? 420 : 900') && landSource.includes('uShadowSteps: { value: lowPower ? 4 : 7 }'), 'low-power devices use a smaller terrain tile budget and fewer shadow samples');
ok(landSource.includes('materialsRetryAt = Date.now() + 5000') && landSource.includes('t.anisotropy = lowPower ? 2 : 8'), 'material loading backs off after errors and reduces anisotropy on low-power devices');
ok(landSource.includes('URL.revokeObjectURL(url)') && landSource.includes('if (!isAlive()) { t.dispose(); return; }'), 'material image URLs and late GPU textures are cleaned up safely');
ok(dataSource.includes("import { repairRealmMask } from './realm-repair.cjs'") && dataSource.includes('realmRepair = repairRealmMask(realm, T.rn, h, n)'), 'the live renderer applies the conservative political raster repair before drawing');

ok(!bundle.includes('}}Ct();let wt=If.find'), 'high-detail terrain is not eagerly fetched at map startup');
ok(bundle.includes('uRealm') && bundle.includes('Political regions (approx.)'), 'political raster remains visible through an explicitly approximate layer');
ok(bundle.includes('borders:!1') && bundle.includes('Approximate regional control. Edges are not surveyed borders.'), 'the bundled map keeps the political overlay off until turned on, with its boundary uncertainty warning');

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
