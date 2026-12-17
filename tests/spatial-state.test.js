const assert = require('assert');
const Spatial = require('../app/src/main/assets/simulation/spatial-state.js');
let checks = 0;
const ok = (value, message) => { assert.ok(value, message); checks++; };
const atlas = { places: [
  { id: 'canon:04:greyhallow', name: 'Greyhallow', mapPin: { xPercent: 38.5, yPercent: 52.8 }, sourcePath: 'world/04_locations.md' },
  { id: 'canon:04:mobile-camp', name: 'Mobile Camp', mapPin: null, sourcePath: 'world/04_locations.md' }
] };
const state = Spatial.fromCanonAtlas(atlas, 'marrow', 'canon-r1');
ok(state.schemaVersion === 1 && state.coordinateSystem.frameWidthKm === 1000, 'state carries a versioned metric coordinate frame');
ok(state.features.length === 1, 'only authored fixed map pins become spatial features');
ok(state.features[0].geometry.type === 'Point' && state.features[0].geometry.coordinates[0] === 385, 'authored percentage pin converts to frame kilometres');
ok(state.features[0].status === 'anchor-only', 'canon pins remain anchors, not fabricated footprints');
ok(Spatial.visibleAt(state, 0).length === 1, 'canon anchor is visible at its valid time');
const newFeature = {
  id: 'sim:settlement:1', name: 'New Settlement', layer: 'settlement',
  geometry: { type: 'Point', coordinates: [410, 520] },
  validTime: { fromWorldTimeMs: 100, toWorldTimeMs: null },
  provenance: { sourceType: 'simulation', references: ['event:marrow:1'] },
  confidence: 1, status: 'simulation-generated',
  attributes: { geometryMeaning: 'settlement center only' }
};
const added = Spatial.applyCommittedEvent(state, {
  sequence: 1, worldTimeMs: 100, payload: { spatialMutation: { operation: 'add', feature: newFeature } }
});
ok(added.features.length === 2 && added.lastEventSequence === 1, 'committed event adds simulation-owned geometry');
ok(Spatial.visibleAt(added, 99).length === 1 && Spatial.visibleAt(added, 100).length === 2, 'valid-time intervals control historical visibility');
assert.throws(() => Spatial.applyCommittedEvent(added, { sequence: 1, worldTimeMs: 101 }), /exactly once/); checks++;
assert.throws(() => Spatial.applyCommittedEvent(added, { sequence: 2, worldTimeMs: 99 }), /cannot move backwards/); checks++;
assert.throws(() => Spatial.applyCommittedEvent(added, { sequence: 2, worldTimeMs: 110, payload: { spatialMutation: { operation: 'remove', featureId: state.features[0].id } } }), /cannot remove canon/); checks++;
const removed = Spatial.applyCommittedEvent(added, { sequence: 2, worldTimeMs: 120, payload: { spatialMutation: { operation: 'remove', featureId: 'sim:settlement:1' } } });
ok(removed.features.length === 2 && Spatial.visibleAt(removed, 119).length === 2 && Spatial.visibleAt(removed, 120).length === 1, 'removal closes the feature interval while preserving historical geometry');
const polygon = {
  id: 'sim:district:1', name: 'District', layer: 'settlement',
  geometry: { type: 'Polygon', coordinates: [[[1,1],[2,1],[2,2],[1,2],[1,1]]] },
  validTime: { fromWorldTimeMs: 0, toWorldTimeMs: null },
  provenance: { sourceType: 'simulation', references: ['event:seed'] },
  confidence: 0.5, status: 'generated-estimate'
};
ok(Spatial.validateFeature(polygon).geometry.type === 'Polygon', 'explicit polygon geometry is accepted');
assert.throws(() => Spatial.validateFeature(Object.assign({}, polygon, { geometry: { type: 'Polygon', coordinates: [[[1,1],[2,1],[2,2],[1,2]]] } })), /closed/); checks++;
assert.throws(() => Spatial.validateFeature(Object.assign({}, polygon, { layer: 'kingdom' })), /unknown spatial layer/); checks++;
assert.throws(() => Spatial.validateFeature(Object.assign({}, polygon, { geometry: { type: 'Point', coordinates: [1001, 2] } })), /outside/); checks++;
assert.throws(() => Spatial.applyCommittedEvent(state, { sequence: 1, worldTimeMs: 100, payload: { spatialMutation: { operation: 'add', feature: Object.assign({}, newFeature, { provenance: { sourceType: 'canon', references: ['world'] } }) } } }), /cannot create canon/); checks++;
console.log('Spatial-state checks passed: ' + checks);
