const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');
const { repairRealmMask } = require('../app/src/map/realm-repair.cjs');
const World = require('../app/src/main/assets/world.js');
const Geography = require('../app/src/main/assets/simulation/geography.js');
const root = path.join(__dirname, '..', 'world');
const files = fs.readdirSync(root).filter(name => /^\d\d_.*\.md$/.test(name)).sort()
  .map(name => World.parse('world/' + name, fs.readFileSync(path.join(root, name), 'utf8')));
const terrainContext = {};
terrainContext.window = terrainContext;
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../app/src/main/assets/map/terrain.js'), 'utf8'), terrainContext);
const atlas = Geography.build(files, World, terrainContext.MARROW_TERRAIN);
let checks = 0;
const ok = (value, message) => { assert.ok(value, message); checks++; };

ok(atlas.regions.length === 8, 'all eight canon regions are indexed');
ok(atlas.places.length >= 20, 'named places are indexed from the authoritative place catalogue');
ok(atlas.settlementScale.length === atlas.places.length, 'every canon place receives a scale and geometry-readiness record');
const settlementByName = name => atlas.settlementScale.find(record => record.name === name);
const hasMeasure = (name, value, unit, axis) => {
  const record = settlementByName(name);
  return !!record && record.measurements.some(item => item.value === value && item.unit === unit && item.axis === axis);
};
ok(hasMeasure('Greyhallow', 3, 'miles', 'diameter-or-span'), "Greyhallow's canon three-mile extent is converted to a scaled measurement");
ok(hasMeasure('Greyhallow', 9, 'miles', 'circumference'), "Greyhallow's nine-mile wall circumference is kept distinct from its diameter");
ok(hasMeasure('Greyhallow', 300, 'yards', 'width'), "Greyhallow's Vell width is retained as an explicit physical constraint");
ok(hasMeasure('Cinderhaven', 2, 'miles', 'width') && hasMeasure('Cinderhaven', 2, 'miles', 'span'), "Cinderhaven's terrace width and water-to-highest span are separately represented");
ok(hasMeasure('Karrow Deep', 300, 'yards', 'width') && hasMeasure('Karrow Deep', 1000, 'yards', 'depth'), "Karrow Deep's shaft diameter and depth remain separate dimensions");
ok(hasMeasure('Lastlight', 1, 'mile', 'length'), "Lastlight's linear rim settlement retains its authored length");
ok(hasMeasure('Frosthold', 0.5, 'mile', 'diameter-or-span'), "Frosthold's half-mile wall ring is converted without inventing a polygon");
ok(hasMeasure('Rimegate', 400, 'yards', 'length'), "Rimegate's four-hundred-yard wall length is retained");
ok(settlementByName('Greyhallow').geometryStatus === 'point-anchor-only' && settlementByName('Greyhallow').placementStatus === 'relative-description-only', 'scale data does not promote a map pin into a fabricated city footprint');
ok(atlas.settlementScale.every(record => record.placementStatus === 'relative-description-only'), 'all settlement structure descriptions remain non-spatial until local placements are authored');
ok(Geography.numberValue('half a') === 0.5 && Geography.numberValue('a quarter') === 0.25 && Geography.numberValue('three hundred') === 300 && Geography.numberValue('a thousand') === 1000, 'written canon numbers convert consistently');
ok(Geography.numberValue('a few hundred') === null, 'vague quantities are not converted into false exact dimensions');
const sampleMeasures = Geography.extractMeasurements('About three miles across inside a wall nine miles around. A shaft about three hundred yards wide and a thousand yards deep.');
ok(sampleMeasures.length === 4 && sampleMeasures[0].metres === 4828.032 && sampleMeasures[1].axis === 'circumference' && sampleMeasures[3].axis === 'depth', 'measurement extraction preserves units, axes, and exact metric conversions');
const placeByName = name => atlas.places.find(place => place.name === name);
for (const [name, x, y] of terrainContext.MARROW_TERRAIN.towns) {
  const place = placeByName(name);
  ok(!!place && !!place.mapPin, 'terrain settlement anchor resolves to a canon place: ' + name);
  ok(Math.abs(place.mapPin.xPercent / 100 - x) < 0.00001 && Math.abs(place.mapPin.yPercent / 100 - y) < 0.00001, 'terrain and canon settlement coordinates agree exactly: ' + name);
}
ok(atlas.routes.length > 0, 'authored travel routes are indexed');
ok(atlas.audit.missingMapPins.length === 0, 'every fixed canon region and settlement has a map pin');
ok(atlas.audit.mobilePlacesWithoutFixedPins.length === 1 && atlas.audit.mobilePlacesWithoutFixedPins[0].includes('nine-carts'), 'the mobile Nine Carts camp is correctly exempt from a fixed map pin');
ok(atlas.audit.routesWithoutUsablePath.length === 0 && atlas.routes.length === 8, 'all eight canon routes have usable spatial paths');
ok(atlas.audit.featuresWithoutSpatialForm.length === 0, 'every canon physical feature and weather pattern declares its spatial form');
console.log('Canon map source coverage: ' + JSON.stringify({ regions: atlas.regions.map(item => ({ name: item.name, pin: item.mapPin })), missingMapPins: atlas.audit.missingMapPins, routesWithoutUsablePath: atlas.audit.routesWithoutUsablePath, featuresWithoutSpatialForm: atlas.audit.featuresWithoutSpatialForm, routeCount: atlas.routes.length, placeCount: atlas.places.length, placePins: atlas.places.filter(item => item.mapPin).length }));
ok(atlas.politicalGroups.some(group => group.name === 'Kingdom of Varrow'), 'Varrow is present as a canonical political entity');
ok(atlas.politicalGroups.some(group => group.name === 'The Ash Concord'), 'the Ash Concord is present');
ok(atlas.politicalGroups.some(group => group.name === 'The Tide Courts'), 'the Tide Courts are present');
ok(atlas.politicalGroups.some(group => group.name === 'The Pale Holds'), 'the Pale Holds are present');
ok(atlas.politicalGroups.some(group => group.name === 'The Deep Clans'), 'the Deep Clans are present');

const control = name => atlas.regionControl.find(region => region.regionName === name);
ok(control('The Heartlands of Varrow').controllerText === 'The Kingdom of Varrow', 'Heartlands control is sourced directly from canon');
ok(control('The Ashward').controllerText === 'The Ash Concord', 'Ashward control is sourced directly from canon');
ok(control('The Drownlands').controllerText === 'The Tide Courts', 'Drownlands control is sourced directly from canon');
ok(control('The Pale').controllerText === 'The Pale Holds', 'Pale control is sourced directly from canon');
ok(control('The Spine').controllerText === 'The Deep Clans', 'Spine control is sourced directly from canon');
ok(control('The Sink').controllerText.includes('No one'), 'the Sink is not falsely assigned to a single ruler');
ok(control('Greyroot').controllerText.includes('Varrow claims it'), 'Greyroot preserves the distinction between claims and actual control');
ok(control('The Warm Barrens').controllerText.includes('No one'), 'the Warm Barrens remain unclaimed');

ok(atlas.coordinateSystem.pinsArePointsNotAreas, 'normalized pins are explicitly treated as points, never region geometry');
ok(atlas.boundaries.polygons.length === 0 && !atlas.audit.boundaryGeometryAuthored, 'the compiler does not invent kingdom or biome polygons');
ok(atlas.politicalRaster.available && atlas.politicalRaster.resolution === 1024, 'the existing 1024-square political raster is recognized');
ok(atlas.politicalRaster.defaultVisible, 'political realm overlays are enabled by default on the map');
ok(atlas.politicalRaster.layerName === 'Political regions (approx.)' && atlas.politicalRaster.boundaryPrecision === 'procedural-approximation', 'the political raster is identified as approximate rather than authoritative vector borders');
ok(atlas.politicalRaster.uncertaintyNote.includes('not surveyed borders'), 'political map uncertainty is explicit in the compiled geography index');
ok(atlas.politicalRaster.classes.length === 8 && atlas.politicalRaster.classes[6].meaning === 'contested-claim' && atlas.politicalRaster.classes[7].meaning === 'claim-versus-de-facto-control', 'the existing political raster distinguishes contested claims from de facto control');
ok(atlas.politicalRaster.unassigned.value === 255 && atlas.politicalRaster.unassigned.meaning === 'unassigned-after-conservative-interior-hole-repair' && atlas.politicalRaster.unassigned.label === 'Unassigned / unverified raster cells', 'unassigned raster cells remain visibly unclaimed without being misrepresented as confirmed neutral territory');
ok(atlas.physicalScale.canonKnownWorldWidthKm === 940, 'known-world width preserves the canon 940 km measurement');
ok(atlas.physicalScale.terrainRasterFrameWidthKm === 1000, 'terrain frame retains its authored 1000 km size');
ok(Math.abs(atlas.physicalScale.terrainSinkDiameterKm - 68) < 0.0001, 'terrain Sink diameter is measured from its actual terrain parameters');
ok(atlas.physicalScale.sinkDiameterWithinTenPercent, 'terrain Sink scale agrees with the approximately 65 km canon diameter');

// The existing renderer already has an eight-class political raster. Verify its
// semantic labels against canon region anchors instead of assuming the colours are right.
const terrain = terrainContext.MARROW_TERRAIN;
const realmSize = terrain.rn;
const heightDelta = zlib.inflateSync(Buffer.from(terrain.heights, 'base64'));
const heightN = terrain.n;
const heightEncoded = new Uint16Array(heightDelta.buffer, heightDelta.byteOffset, heightN * heightN);
const heightPixels = new Uint16Array(heightN * heightN);
for (let row = 0; row < heightN; row++) for (let col = 0; col < heightN; col++) {
  const i = row * heightN + col;
  const predictor = row && col ? heightPixels[i - 1] + heightPixels[i - heightN] - heightPixels[i - heightN - 1] : col ? heightPixels[i - 1] : row ? heightPixels[i - heightN] : 0;
  heightPixels[i] = (heightEncoded[i] + predictor) & 65535;
}
const heightAt = (x, y) => heightPixels[Math.max(0, Math.min(heightN - 1, Math.floor(y * heightN))) * heightN + Math.max(0, Math.min(heightN - 1, Math.floor(x * heightN)))] * 0.2 - 6000;
let landBounds = { minX: heightN, minY: heightN, maxX: -1, maxY: -1, count: 0 };
for (let y = 0; y < heightN; y++) for (let x = 0; x < heightN; x++) if (heightPixels[y * heightN + x] * 0.2 - 6000 > 0) {
  landBounds.minX = Math.min(landBounds.minX, x); landBounds.maxX = Math.max(landBounds.maxX, x);
  landBounds.minY = Math.min(landBounds.minY, y); landBounds.maxY = Math.max(landBounds.maxY, y); landBounds.count++;
}
const hdTileCoverage = { totalTiles: terrain.tileHave.length, availableTiles: 0, missingTilesWithLand: [], availablePercent: 0 };
for (let ty = 0; ty < 16; ty++) for (let tx = 0; tx < 16; tx++) {
  const tileIndex = ty * 16 + tx, hasTile = terrain.tileHave[tileIndex] === '1';
  if (hasTile) hdTileCoverage.availableTiles++;
  let landSamples = 0;
  for (let y = ty * 32; y < (ty + 1) * 32; y++) for (let x = tx * 32; x < (tx + 1) * 32; x++) {
    if (heightPixels[y * heightN + x] * 0.2 - 6000 > 0) landSamples++;
  }
  if (!hasTile && landSamples) hdTileCoverage.missingTilesWithLand.push({ tile: [tx, ty], landSamples });
}
hdTileCoverage.availablePercent = Number((hdTileCoverage.availableTiles / hdTileCoverage.totalTiles * 100).toFixed(1));
const vell = terrain.rivers.find(river => river[0] === 'The Vell');
const vellStartHeight = heightAt(vell[1][0][0], vell[1][0][1]);
const vellEndHeight = heightAt(vell[1][vell[1].length - 1][0], vell[1][vell[1].length - 1][1]);
const sinkCenterHeight = heightAt(terrain.sink[0], terrain.sink[1]);
const sinkRimHeight = [
  heightAt(terrain.sink[0] + terrain.sink[2] * 1.2, terrain.sink[1]),
  heightAt(terrain.sink[0] - terrain.sink[2] * 1.2, terrain.sink[1]),
  heightAt(terrain.sink[0], terrain.sink[1] + terrain.sink[2] * 1.2),
  heightAt(terrain.sink[0], terrain.sink[1] - terrain.sink[2] * 1.2)
];
console.log('Physical terrain audit: ' + JSON.stringify({
  landBounds, landWidthKm: (landBounds.maxX - landBounds.minX + 1) / heightN * terrain.size_km,
  landHeightKm: (landBounds.maxY - landBounds.minY + 1) / heightN * terrain.size_km,
  hdTileCoverage, vellStartHeightM: vellStartHeight, vellEndHeightM: vellEndHeight,
  sinkCenterHeightM: sinkCenterHeight, sinkRimHeightsM: sinkRimHeight
}));
ok(landBounds.count > 10000 && landBounds.minX >= 0 && landBounds.maxX < heightN, 'the physical land mask occupies a bounded, non-empty area of the terrain frame');
ok(vellStartHeight > vellEndHeight, 'the Vell descends from its Spine source toward its coastal mouth');
ok(sinkCenterHeight < Math.min(...sinkRimHeight), 'the Sink is a real elevation depression below its sampled rim');
ok(hdTileCoverage.missingTilesWithLand.length === 0, 'every positive-elevation land tile has high-detail terrain coverage');
const realmDelta = zlib.inflateSync(Buffer.from(terrain.realm, 'base64'));
const realmPixels = new Uint8Array(realmSize * realmSize);
for (let row = 0; row < realmSize; row++) for (let col = 0; col < realmSize; col++) {
  const i = row * realmSize + col;
  const predictor = row && col ? realmPixels[i - 1] + realmPixels[i - realmSize] - realmPixels[i - realmSize - 1] : col ? realmPixels[i - 1] : row ? realmPixels[i - realmSize] : 0;
  realmPixels[i] = (realmDelta[i] + predictor) & 255;
}
const heightMeters = new Float32Array(heightPixels.length);
for (let i = 0; i < heightPixels.length; i++) heightMeters[i] = heightPixels[i] * 0.2 - 6000;
const repairedRealm = realmPixels.slice();
const realmRepair = repairRealmMask(repairedRealm, realmSize, heightMeters, heightN);
const repairedUnassignedLand = repairedRealm.reduce((count, value, index) => {
  if (value !== 255) return count;
  const x = index % realmSize, y = Math.floor(index / realmSize);
  return count + (heightMeters[Math.floor(y * heightN / realmSize) * heightN + Math.floor(x * heightN / realmSize)] > 0 ? 1 : 0);
}, 0);
const expectedRealm = {
  'The Warm Barrens': 0,
  'The Heartlands of Varrow': 1,
  'The Pale': 2,
  'The Spine': 3,
  'The Drownlands': 4,
  'The Ashward': 5,
  'The Sink': 6,
  'Greyroot': 7
};
function realmAtPin(pin) {
  const x = Math.max(0, Math.min(realmSize - 1, Math.floor(pin.xPercent / 100 * realmSize)));
  const y = Math.max(0, Math.min(realmSize - 1, Math.floor(pin.yPercent / 100 * realmSize)));
  const counts = new Map();
  for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
    const xx = Math.max(0, Math.min(realmSize - 1, x + dx));
    const yy = Math.max(0, Math.min(realmSize - 1, y + dy));
    const value = realmPixels[yy * realmSize + xx];
    counts.set(value, (counts.get(value) || 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0];
}
const rasterAnchorResults = [];
for (const [name, expected] of Object.entries(expectedRealm)) {
  const region = atlas.regions.find(item => item.name === name);
  ok(!!region && !!region.mapPin, name + ' has an authored region anchor');
  const actual = region && region.mapPin ? realmAtPin(region.mapPin) : null;
  rasterAnchorResults.push({ name, expected, actual, pin: region && region.mapPin });
}
const realmCounts = {};
for (const value of realmPixels) realmCounts[value] = (realmCounts[value] || 0) + 1;
const politicalLandCoverage = { landPixels: 0, assignedLandPixels: 0, unassignedLandPixels: 0, classLandPixels: {} };
for (let y = 0; y < realmSize; y++) for (let x = 0; x < realmSize; x++) {
  const value = realmPixels[y * realmSize + x];
  if (heightAt((x + 0.5) / realmSize, (y + 0.5) / realmSize) <= 0) continue;
  politicalLandCoverage.landPixels++;
  politicalLandCoverage.classLandPixels[value] = (politicalLandCoverage.classLandPixels[value] || 0) + 1;
  if (value === 255) politicalLandCoverage.unassignedLandPixels++;
  else politicalLandCoverage.assignedLandPixels++;
}
const unassignedLandSeen = new Uint8Array(realmSize * realmSize);
const unassignedLandClusters = [];
for (let start = 0; start < realmSize * realmSize; start++) {
  if (unassignedLandSeen[start] || realmPixels[start] !== 255) continue;
  const sx = start % realmSize, sy = Math.floor(start / realmSize);
  if (heightAt((sx + 0.5) / realmSize, (sy + 0.5) / realmSize) <= 0) continue;
  const queue = [start]; unassignedLandSeen[start] = 1;
  let minX = sx, maxX = sx, minY = sy, maxY = sy;
  for (let head = 0; head < queue.length; head++) {
    const index = queue[head], x = index % realmSize, y = Math.floor(index / realmSize);
    minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    for (const next of [x > 0 ? index - 1 : -1, x + 1 < realmSize ? index + 1 : -1, y > 0 ? index - realmSize : -1, y + 1 < realmSize ? index + realmSize : -1]) {
      if (next < 0 || unassignedLandSeen[next] || realmPixels[next] !== 255) continue;
      const nx = next % realmSize, ny = Math.floor(next / realmSize);
      if (heightAt((nx + 0.5) / realmSize, (ny + 0.5) / realmSize) <= 0) continue;
      unassignedLandSeen[next] = 1; queue.push(next);
    }
  }
  const neighborClasses = {}; let touchesWater = false;
  for (const index of queue) {
    const x = index % realmSize, y = Math.floor(index / realmSize);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || nx >= realmSize || ny < 0 || ny >= realmSize) continue;
      const neighbor = ny * realmSize + nx, neighborClass = realmPixels[neighbor];
      if (neighborClass !== 255) neighborClasses[neighborClass] = (neighborClasses[neighborClass] || 0) + 1;
      if (heightAt((nx + 0.5) / realmSize, (ny + 0.5) / realmSize) <= 0) touchesWater = true;
    }
  }
  const dominantNeighborClass = Object.entries(neighborClasses).sort((a, b) => b[1] - a[1])[0];
  unassignedLandClusters.push({ cells: queue.length, bounds: [minX, minY, maxX, maxY], centerPercent: [Number(((minX + maxX + 1) / 2 / realmSize * 100).toFixed(2)), Number(((minY + maxY + 1) / 2 / realmSize * 100).toFixed(2))], touchesWater, neighborClasses, dominantNeighborClass: dominantNeighborClass ? Number(dominantNeighborClass[0]) : null });
}
unassignedLandClusters.sort((a, b) => b.cells - a.cells);
function nearestRealmClass(pin, value) {
  const x = Math.floor(pin.xPercent / 100 * realmSize), y = Math.floor(pin.yPercent / 100 * realmSize);
  let best = { distance: Infinity, x: null, y: null };
  for (let row = 0; row < realmSize; row++) for (let col = 0; col < realmSize; col++) {
    if (realmPixels[row * realmSize + col] !== value) continue;
    const distance = Math.hypot(col - x, row - y);
    if (distance < best.distance) best = { distance: Number(distance.toFixed(2)), x: col, y: row };
  }
  return best;
}
const gapDiagnostics = rasterAnchorResults.filter(item => item.actual === 255).map(item => ({
  region: item.name,
  expectedClass: item.expected,
  nearestExpectedClass: nearestRealmClass(item.pin, item.expected)
}));
console.log('Political raster anchor audit: ' + JSON.stringify({ anchors: rasterAnchorResults, classPixelCounts: realmCounts, politicalLandCoverage, realmRepair, repairedUnassignedLand, unassignedLandClusters: unassignedLandClusters.slice(0, 20), problemClusters: unassignedLandClusters.filter(cluster => !cluster.touchesWater || cluster.dominantNeighborClass === null), gaps: gapDiagnostics }));
const alignedAnchors = rasterAnchorResults.filter(item => item.actual === item.expected);
const unassignedAnchors = rasterAnchorResults.filter(item => item.actual === 255);
ok(alignedAnchors.length === 6, 'six canon region anchors currently align with their authored political raster classes');
ok(unassignedAnchors.map(item => item.name).sort().join('|') === 'The Ashward|The Drownlands', 'Drownlands and Ashward raster gaps are explicitly detected rather than misrepresented');
ok(gapDiagnostics.every(item => item.nearestExpectedClass.distance <= 25), 'unassigned Drownlands and Ashward anchor points remain within 25 km of their expected political raster class');
console.log('Unassigned political land summary: ' + JSON.stringify({ clusters: unassignedLandClusters.length, maxCells: Math.max(...unassignedLandClusters.map(cluster => cluster.cells)), notWaterAdjacent: unassignedLandClusters.filter(cluster => !cluster.touchesWater), withoutKnownNeighbour: unassignedLandClusters.filter(cluster => cluster.dominantNeighborClass === null) }));
ok(unassignedLandClusters.every(cluster => cluster.cells <= 20), 'unassigned political land fragments remain small');
ok(realmRepair.filledPixels === 14 && realmRepair.filledClusters === 13 && realmRepair.remainingLandPixels === 1198, 'the renderer repairs enclosed single-territory no-data holes');
ok(realmRepair.filledPixels + realmRepair.remainingLandPixels === politicalLandCoverage.unassignedLandPixels && repairedUnassignedLand === realmRepair.remainingLandPixels, 'political raster repair accounts for every unassigned land cell exactly once');
const nonWaterFragments = unassignedLandClusters.filter(cluster => !cluster.touchesWater);
ok(unassignedLandClusters.every(cluster => cluster.dominantNeighborClass !== null), 'every unassigned raster fragment remains adjacent to a known realm class');
ok(nonWaterFragments.every(cluster => cluster.cells <= 2), 'non-water unassigned fragments are limited to one- or two-cell raster seams, not inland neutral territories');
ok(Math.max(...unassignedLandClusters.map(cluster => cluster.cells)) <= 20, 'no large interior unassigned political land holes remain');
ok([...new Set(realmPixels)].every(value => value <= 7 || value === 255), 'political raster uses only documented realm classes and unassigned cells');

ok(Geography.validPin('38.5, 52.8').xPercent === 38.5, 'valid authored pins parse');
ok(Geography.validPin('120, 52.8') === null, 'out-of-frame pins are rejected');
ok(Geography.parsePath('1, 2 · 3, 4').length === 2, 'authored route paths parse into ordered points');
ok(Geography.parsePath('bad · 3, 4').length === 1, 'invalid route points are not silently promoted to geometry');

console.log('Geography compiler: ' + checks + ' checks passed');
