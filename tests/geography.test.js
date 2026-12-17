const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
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
ok(atlas.routes.length > 0, 'authored travel routes are indexed');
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
ok(atlas.physicalScale.canonKnownWorldWidthKm === 940, 'known-world width preserves the canon 940 km measurement');
ok(atlas.physicalScale.terrainRasterFrameWidthKm === 1000, 'terrain frame retains its authored 1000 km size');
ok(Math.abs(atlas.physicalScale.terrainSinkDiameterKm - 68) < 0.0001, 'terrain Sink diameter is measured from its actual terrain parameters');
ok(atlas.physicalScale.sinkDiameterWithinTenPercent, 'terrain Sink scale agrees with the approximately 65 km canon diameter');

ok(Geography.validPin('38.5, 52.8').xPercent === 38.5, 'valid authored pins parse');
ok(Geography.validPin('120, 52.8') === null, 'out-of-frame pins are rejected');
ok(Geography.parsePath('1, 2 · 3, 4').length === 2, 'authored route paths parse into ordered points');
ok(Geography.parsePath('bad · 3, 4').length === 1, 'invalid route points are not silently promoted to geometry');

console.log('Geography compiler: ' + checks + ' checks passed');
