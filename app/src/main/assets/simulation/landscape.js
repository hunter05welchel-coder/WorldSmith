/* Coupled surface-water and hillslope sediment process kernel.
   Pure deterministic model. Every physical coefficient and forcing is explicit input;
   this module supplies no Earth-derived defaults and does not create Marrow canon. */
(function (root) {
  'use strict';

  const VERSION = '0.1.0';
  const EPSILON = 1e-9;

  function finite(value, label, min) {
    if (typeof value !== 'number' || !Number.isFinite(value) || (min != null && value < min)) {
      throw new Error(label + ' must be a finite number' + (min == null ? '' : ' >= ' + min));
    }
    return value;
  }
  function nonEmpty(value, label) {
    if (typeof value !== 'string' || !value.trim()) throw new Error(label + ' must be a non-empty string');
    return value;
  }
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function bounded(value, label, min, max) {
    finite(value, label);
    if (value < min || value > max) throw new Error(label + ' must be between ' + min + ' and ' + max);
    return value;
  }

  function normalizeCell(input) {
    const cell = clone(input);
    nonEmpty(cell.id, 'cell id');
    finite(cell.areaM2, cell.id + '.areaM2', Number.MIN_VALUE);
    finite(cell.bedrockElevationM, cell.id + '.bedrockElevationM');
    finite(cell.soilDepthM, cell.id + '.soilDepthM', 0);
    finite(cell.soilBulkDensityKgM3, cell.id + '.soilBulkDensityKgM3', Number.MIN_VALUE);
    cell.elevationM = cell.bedrockElevationM + cell.soilDepthM;
    finite(cell.surfaceWaterM3, cell.id + '.surfaceWaterM3', 0);
    finite(cell.soilWaterM3, cell.id + '.soilWaterM3', 0);
    finite(cell.soilWaterCapacityM3, cell.id + '.soilWaterCapacityM3', 0);
    if (cell.soilWaterM3 > cell.soilWaterCapacityM3 + EPSILON) throw new Error(cell.id + ' soil water exceeds capacity');
    finite(cell.infiltrationCapacityM3PerStep, cell.id + '.infiltrationCapacityM3PerStep', 0);
    finite(cell.evaporationCapacityM3PerStep, cell.id + '.evaporationCapacityM3PerStep', 0);
    bounded(cell.runoffFraction, cell.id + '.runoffFraction', 0, 1);
    finite(cell.erosionCoefficientKgPerM3PerSlope, cell.id + '.erosionCoefficientKgPerM3PerSlope', 0);
    finite(cell.sedimentTransportCapacityKgPerM3Water, cell.id + '.sedimentTransportCapacityKgPerM3Water', 0);
    finite(cell.suspendedSedimentKg, cell.id + '.suspendedSedimentKg', 0);
    if (!Array.isArray(cell.downstream)) throw new Error(cell.id + '.downstream must be an array');
    let weight = 0;
    const edgeIds = new Set();
    cell.downstream.forEach((edge, index) => {
      if (!edge || typeof edge !== 'object') throw new Error(cell.id + ' downstream edge ' + index + ' is invalid');
      if (edge.to !== null) nonEmpty(edge.to, cell.id + ' downstream target');
      if (edge.to != null && edge.to === cell.id) throw new Error(cell.id + ' cannot drain into itself');
      finite(edge.weight, cell.id + ' edge weight', 0);
      finite(edge.distanceM, cell.id + ' edge distance', Number.MIN_VALUE);
      if (edge.weight <= 0) throw new Error(cell.id + ' edge weight must be positive');
      const key = edge.to === null ? 'outlet' : edge.to;
      if (edgeIds.has(key)) throw new Error(cell.id + ' has duplicate downstream edge: ' + key);
      edgeIds.add(key);
      weight += edge.weight;
    });
    if (weight > 1 + EPSILON) throw new Error(cell.id + ' downstream edge weights must sum to at most one');
    cell.downstream.sort((a, b) => String(a.to).localeCompare(String(b.to)));
    return cell;
  }

  function waterTotal(cells) {
    return cells.reduce((sum, cell) => sum + cell.surfaceWaterM3 + cell.soilWaterM3, 0);
  }
  function sedimentTotal(cells) {
    return cells.reduce((sum, cell) => sum + cell.soilDepthM * cell.areaM2 * cell.soilBulkDensityKgM3 + cell.suspendedSedimentKg, 0);
  }
  function assertClose(actual, expected, label) {
    const tolerance = Math.max(1e-7, Math.abs(expected) * 1e-10);
    if (Math.abs(actual - expected) > tolerance) throw new Error(label + ' conservation failure: expected ' + expected + ', got ' + actual);
  }

  function validateLandscapeState(state) {
    if (!state || state.schemaVersion !== 1 || state.modelVersion !== VERSION ||
        !Number.isSafeInteger(state.stepIndex) || state.stepIndex < 0 || !Array.isArray(state.cells) || !state.cells.length) {
      throw new Error('unsupported landscape state');
    }
    const cells = state.cells.map(normalizeCell);
    const ids = new Set();
    cells.forEach(cell => {
      if (ids.has(cell.id)) throw new Error('duplicate landscape cell: ' + cell.id);
      ids.add(cell.id);
    });
    cells.forEach(cell => cell.downstream.forEach(edge => {
      if (edge.to !== null && !ids.has(edge.to)) throw new Error(cell.id + ' drains to unknown cell: ' + edge.to);
    }));
    const ledger = state.ledger;
    if (!ledger || typeof ledger !== 'object') throw new Error('landscape ledger is required');
    ['initialWaterM3', 'cumulativePrecipitationM3', 'cumulativeEvaporationM3',
      'cumulativeOutletWaterM3', 'initialSedimentKg', 'cumulativeOutletSedimentKg']
      .forEach(key => finite(ledger[key], 'ledger.' + key, 0));
    assertClose(ledger.initialWaterM3 + ledger.cumulativePrecipitationM3,
      waterTotal(cells) + ledger.cumulativeEvaporationM3 + ledger.cumulativeOutletWaterM3, 'saved water');
    assertClose(ledger.initialSedimentKg,
      sedimentTotal(cells) + ledger.cumulativeOutletSedimentKg, 'saved sediment');
    return cells;
  }

  function createLandscape(input) {
    if (!input || typeof input !== 'object' || !Array.isArray(input.cells) || !input.cells.length) {
      throw new Error('landscape requires a non-empty cell array');
    }
    const cells = input.cells.map(normalizeCell);
    const ids = new Set();
    cells.forEach(cell => {
      if (ids.has(cell.id)) throw new Error('duplicate landscape cell: ' + cell.id);
      ids.add(cell.id);
    });
    cells.forEach(cell => cell.downstream.forEach(edge => {
      if (edge.to !== null && !ids.has(edge.to)) throw new Error(cell.id + ' drains to unknown cell: ' + edge.to);
    }));
    const initialWaterM3 = waterTotal(cells);
    const initialSedimentKg = sedimentTotal(cells);
    return {
      schemaVersion: 1,
      modelVersion: VERSION,
      stepIndex: 0,
      cells: cells.sort((a, b) => a.id.localeCompare(b.id)),
      ledger: {
        initialWaterM3,
        cumulativePrecipitationM3: 0,
        cumulativeEvaporationM3: 0,
        cumulativeOutletWaterM3: 0,
        initialSedimentKg,
        cumulativeOutletSedimentKg: 0
      }
    };
  }

  function advanceLandscape(state, forcing) {
    if (!forcing || typeof forcing !== 'object' || !Array.isArray(forcing.cells)) {
      throw new Error('one forcing record per cell is required');
    }
    const cells = validateLandscapeState(state);
    const beforeWater = waterTotal(cells);
    const beforeSediment = sedimentTotal(cells);
    const byId = new Map(cells.map(cell => [cell.id, cell]));
    const forcingById = new Map();
    forcing.cells.forEach(item => {
      if (!item || typeof item !== 'object') throw new Error('forcing entry must be an object');
      nonEmpty(item.id, 'forcing cell id');
      if (forcingById.has(item.id)) throw new Error('duplicate forcing cell: ' + item.id);
      forcingById.set(item.id, item);
    });
    if (forcingById.size !== cells.length || cells.some(cell => !forcingById.has(cell.id))) {
      throw new Error('forcing must contain exactly one entry for every landscape cell');
    }

    let precipitation = 0, evaporation = 0, outletWater = 0, outletSediment = 0;
    const transfers = new Map(cells.map(cell => [cell.id, { water: 0, sediment: 0 }]));

    // Local water balance: precipitation, infiltration, and evaporation.
    cells.forEach(cell => {
      const input = forcingById.get(cell.id);
      const rain = finite(input.precipitationM3, cell.id + '.precipitationM3', 0);
      const demand = finite(input.evaporationDemandM3, cell.id + '.evaporationDemandM3', 0);
      precipitation += rain;
      cell.surfaceWaterM3 += rain;
      const infiltration = Math.min(
        cell.surfaceWaterM3,
        cell.infiltrationCapacityM3PerStep,
        Math.max(0, cell.soilWaterCapacityM3 - cell.soilWaterM3)
      );
      cell.surfaceWaterM3 -= infiltration;
      cell.soilWaterM3 += infiltration;
      const evaporatedSurface = Math.min(cell.surfaceWaterM3, demand, cell.evaporationCapacityM3PerStep);
      cell.surfaceWaterM3 -= evaporatedSurface;
      const remainingDemand = demand - evaporatedSurface;
      const evaporatedSoil = Math.min(cell.soilWaterM3, remainingDemand,
        Math.max(0, cell.evaporationCapacityM3PerStep - evaporatedSurface));
      cell.soilWaterM3 -= evaporatedSoil;
      evaporation += evaporatedSurface + evaporatedSoil;
    });

    // Erosion and routing are computed from the same pre-routing state so cell iteration
    // order cannot change outcomes. Only downhill links can receive internal flow.
    cells.forEach(cell => {
      const wetEdges = cell.downstream.filter(edge => edge.to !== null &&
        cell.elevationM > byId.get(edge.to).elevationM);
      const slope = wetEdges.reduce((max, edge) =>
        Math.max(max, (cell.elevationM - byId.get(edge.to).elevationM) / edge.distanceM), 0);
      const runoff = cell.surfaceWaterM3 * cell.runoffFraction;
      const soilMass = cell.soilDepthM * cell.areaM2 * cell.soilBulkDensityKgM3;
      const eroded = Math.min(soilMass, runoff * cell.erosionCoefficientKgPerM3PerSlope * slope);
      if (eroded > 0) {
        cell.soilDepthM -= eroded / (cell.areaM2 * cell.soilBulkDensityKgM3);
        cell.elevationM = cell.bedrockElevationM + cell.soilDepthM;
        cell.suspendedSedimentKg += eroded;
      }
      const totalWeight = cell.downstream.reduce((sum, edge) => sum + edge.weight, 0);
      const availableWater = cell.surfaceWaterM3;
      const availableSediment = cell.suspendedSedimentKg;
      let routedWater = 0, routedSediment = 0;
      cell.downstream.forEach(edge => {
        if (edge.to !== null && cell.elevationM <= byId.get(edge.to).elevationM) return;
        const share = cell.runoffFraction * edge.weight;
        const water = availableWater * share;
        if (water <= 0) return;
        const sediment = Math.min(
          availableSediment * share,
          water * cell.sedimentTransportCapacityKgPerM3Water
        );
        routedWater += water;
        routedSediment += sediment;
        if (edge.to === null) {
          outletWater += water;
          outletSediment += sediment;
        } else {
          const received = transfers.get(edge.to);
          received.water += water;
          received.sediment += sediment;
        }
      });
      cell.surfaceWaterM3 -= routedWater;
      cell.suspendedSedimentKg -= routedSediment;
      // Unused edge weight and uphill links retain their water in the source cell.
      if (totalWeight < 0) throw new Error('invalid routing weights');
    });

    cells.forEach(cell => {
      const incoming = transfers.get(cell.id);
      cell.surfaceWaterM3 += incoming.water;
      cell.suspendedSedimentKg += incoming.sediment;
      const carryingCapacity = cell.surfaceWaterM3 * cell.sedimentTransportCapacityKgPerM3Water;
      const deposited = Math.max(0, cell.suspendedSedimentKg - carryingCapacity);
      if (deposited > 0) {
        cell.suspendedSedimentKg -= deposited;
        cell.soilDepthM += deposited / (cell.areaM2 * cell.soilBulkDensityKgM3);
        cell.elevationM = cell.bedrockElevationM + cell.soilDepthM;
      }
      // Guard against floating-point residue below zero.
      ['surfaceWaterM3', 'soilWaterM3', 'suspendedSedimentKg', 'soilDepthM'].forEach(key => {
        if (cell[key] < -EPSILON) throw new Error(cell.id + '.' + key + ' became negative');
        if (cell[key] < 0) cell[key] = 0;
      });
    });

    const afterWater = waterTotal(cells);
    const afterSediment = sedimentTotal(cells);
    assertClose(beforeWater + precipitation, afterWater + evaporation + outletWater, 'water');
    assertClose(beforeSediment, afterSediment + outletSediment, 'sediment');

    const ledger = Object.assign({}, state.ledger, {
      cumulativePrecipitationM3: state.ledger.cumulativePrecipitationM3 + precipitation,
      cumulativeEvaporationM3: state.ledger.cumulativeEvaporationM3 + evaporation,
      cumulativeOutletWaterM3: state.ledger.cumulativeOutletWaterM3 + outletWater,
      cumulativeOutletSedimentKg: state.ledger.cumulativeOutletSedimentKg + outletSediment
    });
    assertClose(ledger.initialWaterM3 + ledger.cumulativePrecipitationM3,
      afterWater + ledger.cumulativeEvaporationM3 + ledger.cumulativeOutletWaterM3, 'cumulative water');
    assertClose(ledger.initialSedimentKg, afterSediment + ledger.cumulativeOutletSedimentKg, 'cumulative sediment');

    return {
      schemaVersion: 1,
      modelVersion: VERSION,
      stepIndex: state.stepIndex + 1,
      cells: cells.sort((a, b) => a.id.localeCompare(b.id)),
      ledger
    };
  }

  const API = { VERSION, createLandscape, advanceLandscape, validateLandscapeState, waterTotal, sedimentTotal };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationLandscape = API;
})(typeof window !== 'undefined' ? window : this);
