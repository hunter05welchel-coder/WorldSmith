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

// Boundary cases for the current one-step routing contract.
function basinCell(id, elevation, downstream, overrides) {
  return Object.assign({
    id, areaM2: 1, bedrockElevationM: elevation, soilDepthM: 0,
    soilBulkDensityKgM3: 1000, surfaceWaterM3: 0, soilWaterM3: 0,
    soilWaterCapacityM3: 5, infiltrationCapacityM3PerStep: 0,
    evaporationCapacityM3PerStep: 0, runoffFraction: 1,
    erosionCoefficientKgPerM3PerSlope: 0,
    sedimentTransportCapacityKgPerM3Water: 0,
    suspendedSedimentKg: 0, downstream: downstream || []
  }, overrides || {});
}
function force(ids, rain) {
  return { cells: ids.map(id => ({ id, precipitationM3: rain[id] || 0, evaporationDemandM3: 0 })) };
}
const basin = Landscape.createLandscape({ cells: [basinCell('basin', 0)] });
const basinNext = Landscape.advanceLandscape(basin, force(['basin'], { basin: 5 }));
ok(basinNext.cells[0].surfaceWaterM3 === 5, 'closed basin retains runoff when no outlet is defined');

const outletCell = basinCell('outlet-source', 1, [{ to: null, weight: 1, distanceM: 1 }], {
  surfaceWaterM3: 4, suspendedSedimentKg: 3,
  sedimentTransportCapacityKgPerM3Water: 1
});
const outletStart = Landscape.createLandscape({ cells: [outletCell] });
const outletNext = Landscape.advanceLandscape(outletStart, force(['outlet-source'], {}));
ok(outletNext.ledger.cumulativeOutletWaterM3 === 4, 'explicit outlet records exported water');
ok(outletNext.ledger.cumulativeOutletSedimentKg === 3, 'explicit outlet records exported sediment');

const saturated = Landscape.createLandscape({ cells: [basinCell('saturated', 0, [], {
  soilWaterM3: 5, soilWaterCapacityM3: 5, infiltrationCapacityM3PerStep: 10
})] });
const saturatedNext = Landscape.advanceLandscape(saturated, force(['saturated'], { saturated: 2 }));
ok(saturatedNext.cells[0].soilWaterM3 === 5 && saturatedNext.cells[0].surfaceWaterM3 === 2,
  'saturated soil rejects additional infiltration without losing surface water');

const split = Landscape.createLandscape({ cells: [
  basinCell('source', 10, [
    { to: 'lower-a', weight: 0.25, distanceM: 1 },
    { to: 'lower-b', weight: 0.75, distanceM: 1 }
  ]),
  basinCell('lower-a', 0, [], { runoffFraction: 0 }),
  basinCell('lower-b', 5, [], { runoffFraction: 0 })
] });
const splitNext = Landscape.advanceLandscape(split, force(['source', 'lower-a', 'lower-b'], { source: 4 }));
ok(splitNext.cells.find(cell => cell.id === 'lower-a').surfaceWaterM3 === 1 &&
  splitNext.cells.find(cell => cell.id === 'lower-b').surfaceWaterM3 === 3,
  'weighted downstream routing conserves and partitions water');

const chain = Landscape.createLandscape({ cells: [
  basinCell('chain-a', 10, [{ to: 'chain-b', weight: 1, distanceM: 1 }]),
  basinCell('chain-b', 5, [{ to: 'chain-c', weight: 1, distanceM: 1 }]),
  basinCell('chain-c', 0, [], { runoffFraction: 0 })
] });
const chainOne = Landscape.advanceLandscape(chain, force(['chain-a', 'chain-b', 'chain-c'], { 'chain-a': 4 }));
ok(chainOne.cells.find(cell => cell.id === 'chain-b').surfaceWaterM3 === 4 &&
  chainOne.cells.find(cell => cell.id === 'chain-c').surfaceWaterM3 === 0,
  'routing transfers only one downstream edge per process step');
const chainTwo = Landscape.advanceLandscape(chainOne, force(['chain-a', 'chain-b', 'chain-c'], {}));
ok(chainTwo.cells.find(cell => cell.id === 'chain-b').surfaceWaterM3 === 0 &&
  chainTwo.cells.find(cell => cell.id === 'chain-c').surfaceWaterM3 === 4,
  'a later process step advances previously received water to the next cell');

console.log('landscape boundary cases: 7 checks passed');
