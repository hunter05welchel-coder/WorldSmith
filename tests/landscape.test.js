// Conservation and determinism tests for the explicit-parameter landscape kernel.
const assert = require('assert');
const Landscape = require('../app/src/main/assets/simulation/landscape.js');
let checks = 0;
const ok = (value, message) => { assert.ok(value, message); checks++; };

function fixture(reverse) {
  const cells = [
    {
      id: 'upper', areaM2: 100, bedrockElevationM: 9, soilDepthM: 1,
      soilBulkDensityKgM3: 1000, surfaceWaterM3: 10, soilWaterM3: 0,
      soilWaterCapacityM3: 5, infiltrationCapacityM3PerStep: 0,
      evaporationCapacityM3PerStep: 2, runoffFraction: 1,
      erosionCoefficientKgPerM3PerSlope: 1,
      sedimentTransportCapacityKgPerM3Water: 100,
      suspendedSedimentKg: 0,
      downstream: [{ to: 'lower', weight: 1, distanceM: 10 }]
    },
    {
      id: 'lower', areaM2: 100, bedrockElevationM: -1, soilDepthM: 1,
      soilBulkDensityKgM3: 1000, surfaceWaterM3: 0, soilWaterM3: 0,
      soilWaterCapacityM3: 5, infiltrationCapacityM3PerStep: 0,
      evaporationCapacityM3PerStep: 2, runoffFraction: 0,
      erosionCoefficientKgPerM3PerSlope: 0,
      sedimentTransportCapacityKgPerM3Water: 0,
      suspendedSedimentKg: 0, downstream: []
    }
  ];
  return Landscape.createLandscape({ cells: reverse ? cells.reverse() : cells });
}
const initial = fixture(false);
const original = JSON.stringify(initial);
const next = Landscape.advanceLandscape(initial, {
  cells: [
    { id: 'upper', precipitationM3: 2, evaporationDemandM3: 1 },
    { id: 'lower', precipitationM3: 0, evaporationDemandM3: 0 }
  ]
});
ok(JSON.stringify(initial) === original, 'advancement does not mutate its input state');
ok(next.stepIndex === 1, 'one call advances exactly one declared process step');
const corrupted = JSON.parse(JSON.stringify(next));
corrupted.cells[0].surfaceWaterM3 += 1;
assert.throws(() => Landscape.advanceLandscape(corrupted, { cells: [
  { id: 'upper', precipitationM3: 0, evaporationDemandM3: 0 },
  { id: 'lower', precipitationM3: 0, evaporationDemandM3: 0 }
] }), /saved water conservation failure/); checks++;
ok(Math.abs(Landscape.waterTotal(next.cells) - 11) < 1e-8, 'precipitation and evaporation reconcile with stored water');
ok(next.ledger.cumulativePrecipitationM3 === 2 && next.ledger.cumulativeEvaporationM3 === 1, 'water ledger records external inputs and losses');
const upper = next.cells.find(cell => cell.id === 'upper');
const lower = next.cells.find(cell => cell.id === 'lower');
ok(upper.soilDepthM < 1, 'downhill runoff erodes the upper cell soil layer');
ok(lower.soilDepthM > 1, 'transported sediment deposits in the lower cell');
ok(Math.abs(Landscape.sedimentTotal(next.cells) - Landscape.sedimentTotal(initial.cells)) < 1e-7, 'erosion and deposition conserve sediment mass');
ok(lower.surfaceWaterM3 > 0, 'runoff reaches the downstream cell');
ok(next.cells.every(cell => cell.elevationM === cell.bedrockElevationM + cell.soilDepthM), 'surface elevation follows bedrock plus changing soil depth');

const repeated = Landscape.advanceLandscape(fixture(false), {
  cells: [
    { id: 'upper', precipitationM3: 2, evaporationDemandM3: 1 },
    { id: 'lower', precipitationM3: 0, evaporationDemandM3: 0 }
  ]
});
ok(JSON.stringify(next) === JSON.stringify(repeated), 'identical state and forcing produce byte-identical results');
const reversed = Landscape.advanceLandscape(fixture(true), {
  cells: [
    { id: 'lower', precipitationM3: 0, evaporationDemandM3: 0 },
    { id: 'upper', precipitationM3: 2, evaporationDemandM3: 1 }
  ]
});
ok(JSON.stringify(next) === JSON.stringify(reversed), 'cell input order cannot change the result');

assert.throws(() => Landscape.advanceLandscape(initial, { cells: [{ id: 'upper', precipitationM3: 1, evaporationDemandM3: 0 }] }), /exactly one entry/); checks++;
assert.throws(() => Landscape.createLandscape({ cells: [] }), /non-empty/); checks++;
assert.throws(() => Landscape.createLandscape({ cells: [Object.assign({}, initial.cells[0], { downstream: [{ to: 'missing', weight: 1, distanceM: 1 }] })] }), /unknown cell/); checks++;
const excessiveRoute = fixture(false).cells.map(cell => cell.id === 'upper' ? Object.assign({}, cell, { downstream: [{ to: 'lower', weight: 1.1, distanceM: 1 }] }) : cell);
assert.throws(() => Landscape.createLandscape({ cells: excessiveRoute }), /sum to at most one/); checks++;
assert.throws(() => Landscape.advanceLandscape(initial, { cells: [
  { id: 'upper', precipitationM3: -1, evaporationDemandM3: 0 },
  { id: 'lower', precipitationM3: 0, evaporationDemandM3: 0 }
] }), /finite number >= 0/); checks++;

console.log('landscape processes: ' + checks + ' checks passed');
