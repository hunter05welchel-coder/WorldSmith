/* Frosthold household simulation slice.
   Pure deterministic runtime model. Scenario quantities are test inputs, not Marrow canon.
   No clock, DOM, storage, AI, or network dependency. */
(function (root) {
  'use strict';

  const VERSION = '0.2.0';
  const SCENARIO_CLASS = 'runtime-generated-test-scenario';

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function integer(value, name, min) {
    if (!Number.isSafeInteger(value) || value < (min == null ? 0 : min)) {
      throw new Error(name + ' must be a safe integer of at least ' + (min == null ? 0 : min));
    }
    return value;
  }
  function nonEmpty(value, name) {
    if (typeof value !== 'string' || !value.trim()) throw new Error(name + ' must be a non-empty string');
    return value;
  }
  function validateState(state) {
    if (!state || state.schema !== 1 || state.scenarioClass !== SCENARIO_CLASS) throw new Error('unsupported household state');
    nonEmpty(state.worldId, 'world id');
    nonEmpty(state.householdId, 'household id');
    integer(state.day, 'day');
    integer(state.eventSequence, 'event sequence');
    integer(state.members, 'members', 1);
    ['food', 'fuel'].forEach(k => integer(state.stores && state.stores[k], k + ' store'));
    ['foodPerMemberPerDay', 'fuelPerMemberPerDay'].forEach(k => integer(state.assumptions && state.assumptions[k], k, 1));
    integer(state.needs && state.needs.foodShortfallDays, 'food shortfall days');
    integer(state.needs && state.needs.coldExposureDays, 'cold exposure days');
    if (!Array.isArray(state.events)) throw new Error('events must be an array');
    if (!Array.isArray(state.jobs)) throw new Error('jobs must be an array');
    state.jobs.forEach(job => {
      nonEmpty(job.id, 'work id');
      if (!['food', 'fuel'].includes(job.resource)) throw new Error('work resource must be food or fuel');
      integer(job.amount, 'work output amount', 1);
      integer(job.durationDays, 'work duration', 1);
      integer(job.elapsedDays, 'work elapsed days');
      if (job.elapsedDays >= job.durationDays) throw new Error('active work cannot already be complete');
      if (!job.reservedInputs || typeof job.reservedInputs !== 'object' || Array.isArray(job.reservedInputs)) throw new Error('reserved inputs must be an object');
      ['food', 'fuel'].forEach(k => integer(job.reservedInputs[k], 'reserved ' + k));
    });
    return state;
  }

  function createHousehold(options) {
    const o = options || {};
    const assumptions = o.assumptions || {};
    const state = {
      schema: 1,
      engineVersion: VERSION,
      scenarioClass: SCENARIO_CLASS,
      provenance: {
        location: 'Frosthold',
        household: 'unnamed runtime-generated household',
        canonReferences: ['world/04_locations-and-important-places.md#Frosthold'],
        note: 'All household identity, member count, stores, consumption rates, and starting conditions are scenario inputs. They are not established canon.'
      },
      worldId: nonEmpty(o.worldId || 'marrow-frosthold-slice', 'world id'),
      householdId: nonEmpty(o.householdId || 'runtime-household-001', 'household id'),
      day: integer(o.startDay == null ? 0 : o.startDay, 'start day'),
      members: integer(o.members == null ? 4 : o.members, 'members', 1),
      stores: {
        food: integer(o.food == null ? 24 : o.food, 'food'),
        fuel: integer(o.fuel == null ? 18 : o.fuel, 'fuel')
      },
      assumptions: {
        foodPerMemberPerDay: integer(assumptions.foodPerMemberPerDay == null ? 2 : assumptions.foodPerMemberPerDay, 'food per member per day', 1),
        fuelPerMemberPerDay: integer(assumptions.fuelPerMemberPerDay == null ? 1 : assumptions.fuelPerMemberPerDay, 'fuel per member per day', 1),
        severeColdFuelMultiplier: integer(assumptions.severeColdFuelMultiplier == null ? 2 : assumptions.severeColdFuelMultiplier, 'severe cold multiplier', 1)
      },
      needs: { foodShortfallDays: 0, coldExposureDays: 0 },
      jobs: [],
      events: [],
      eventSequence: 1
    };
    return clone(state);
  }

  function append(state, type, details) {
    state.events.push({
      id: state.worldId + ':' + state.eventSequence,
      sequence: state.eventSequence++,
      day: state.day,
      type,
      householdId: state.householdId,
      details: clone(details || {})
    });
  }

  function beginProvisioning(inputState, request) {
    const state = clone(validateState(inputState));
    const o = request || {};
    const id = nonEmpty(o.id, 'work id');
    if (state.jobs.some(job => job.id === id)) throw new Error('duplicate work id: ' + id);
    if (!['food', 'fuel'].includes(o.resource)) throw new Error('work resource must be food or fuel');
    const amount = integer(o.amount, 'work output amount', 1);
    const durationDays = integer(o.durationDays, 'work duration', 1);
    const inputs = o.inputs == null ? {} : o.inputs;
    if (!inputs || typeof inputs !== 'object' || Array.isArray(inputs)) throw new Error('work inputs must be an object');
    Object.keys(inputs).forEach(k => { if (!['food', 'fuel'].includes(k)) throw new Error('unsupported work input: ' + k); });
    const reservedInputs = {
      food: integer(inputs.food == null ? 0 : inputs.food, 'reserved food'),
      fuel: integer(inputs.fuel == null ? 0 : inputs.fuel, 'reserved fuel')
    };
    ['food', 'fuel'].forEach(k => {
      if (reservedInputs[k] > state.stores[k]) throw new Error('insufficient ' + k + ' to reserve for work');
      state.stores[k] -= reservedInputs[k];
    });
    state.jobs.push({ id, resource: o.resource, amount, durationDays, elapsedDays: 0, reservedInputs });
    append(state, 'provisioning-started', { workId: id, resource: o.resource, amount, durationDays, reservedInputs });
    return clone(state);
  }

  function cancelProvisioning(inputState, workId) {
    const state = clone(validateState(inputState));
    const id = nonEmpty(workId, 'work id');
    const index = state.jobs.findIndex(job => job.id === id);
    if (index < 0) throw new Error('active work not found: ' + id);
    const job = state.jobs[index];
    ['food', 'fuel'].forEach(k => {
      if (state.stores[k] > Number.MAX_SAFE_INTEGER - job.reservedInputs[k]) throw new Error(k + ' store overflow');
      state.stores[k] += job.reservedInputs[k];
    });
    state.jobs.splice(index, 1);
    append(state, 'provisioning-cancelled', { workId: id, returnedInputs: job.reservedInputs });
    return clone(state);
  }

  function advanceDay(inputState, conditions) {
    const state = clone(validateState(inputState));
    const c = conditions || {};
    const severeCold = c.severeCold === true;
    const foodDemand = state.members * state.assumptions.foodPerMemberPerDay;
    const fuelBaseDemand = state.members * state.assumptions.fuelPerMemberPerDay;
    const fuelDemand = fuelBaseDemand * (severeCold ? state.assumptions.severeColdFuelMultiplier : 1);
    state.day += 1;

    const foodUsed = Math.min(state.stores.food, foodDemand);
    const fuelUsed = Math.min(state.stores.fuel, fuelDemand);
    state.stores.food -= foodUsed;
    state.stores.fuel -= fuelUsed;
    const foodShortfall = foodDemand - foodUsed;
    const fuelShortfall = fuelDemand - fuelUsed;

    if (foodShortfall > 0) {
      state.needs.foodShortfallDays += 1;
      append(state, 'food-shortfall', { demand: foodDemand, supplied: foodUsed, missing: foodShortfall });
    } else {
      state.needs.foodShortfallDays = 0;
      append(state, 'food-consumed', { amount: foodUsed });
    }
    if (fuelShortfall > 0) {
      state.needs.coldExposureDays += 1;
      append(state, 'fuel-shortfall', { demand: fuelDemand, supplied: fuelUsed, missing: fuelShortfall, severeCold });
    } else {
      state.needs.coldExposureDays = 0;
      append(state, 'fuel-consumed', { amount: fuelUsed, severeCold });
    }
    append(state, 'household-day-advanced', {
      severeCold,
      foodDemand,
      foodUsed,
      fuelDemand,
      fuelUsed,
      foodRemaining: state.stores.food,
      fuelRemaining: state.stores.fuel
    });

    const interruptedIds = c.interruptedWorkIds == null ? [] : c.interruptedWorkIds;
    if (!Array.isArray(interruptedIds)) throw new Error('interrupted work ids must be an array');
    const interrupted = new Set(interruptedIds.map(id => nonEmpty(id, 'interrupted work id')));
    const remainingJobs = [];
    state.jobs.forEach(job => {
      if (interrupted.has(job.id)) {
        append(state, 'provisioning-interrupted', { workId: job.id, elapsedDays: job.elapsedDays, durationDays: job.durationDays });
        remainingJobs.push(job);
        return;
      }
      const progressed = Object.assign({}, job, { elapsedDays: job.elapsedDays + 1 });
      if (progressed.elapsedDays >= progressed.durationDays) {
        if (state.stores[progressed.resource] > Number.MAX_SAFE_INTEGER - progressed.amount) throw new Error(progressed.resource + ' store overflow');
        state.stores[progressed.resource] += progressed.amount;
        append(state, 'provisioning-completed', {
          workId: progressed.id,
          resource: progressed.resource,
          amount: progressed.amount,
          reservedInputs: progressed.reservedInputs
        });
      } else {
        append(state, 'provisioning-progress', {
          workId: progressed.id,
          elapsedDays: progressed.elapsedDays,
          durationDays: progressed.durationDays
        });
        remainingJobs.push(progressed);
      }
    });
    state.jobs = remainingJobs;
    return clone(state);
  }

  function runDays(inputState, count, conditionsByDay) {
    integer(count, 'day count');
    if (count > 10000) throw new Error('day count exceeds bounded slice limit');
    let state = clone(validateState(inputState));
    for (let i = 0; i < count; i++) {
      const conditions = Array.isArray(conditionsByDay) ? conditionsByDay[i] : conditionsByDay;
      state = advanceDay(state, conditions);
    }
    return state;
  }

  function snapshot(state) {
    return clone(validateState(state));
  }

  function restore(save) {
    const state = clone(validateState(save));
    if (state.engineVersion !== VERSION) throw new Error('unsupported household engine version');
    return state;
  }

  function saveHousehold(store, state) {
    if (!store || typeof store.save !== 'function') throw new Error('household save store must provide save');
    return store.save(snapshot(state));
  }

  function loadHousehold(store) {
    if (!store || typeof store.load !== 'function') throw new Error('household save store must provide load');
    const loaded = store.load();
    if (!loaded || loaded.ok !== true) return loaded || { ok: false, state: null };
    return Object.assign({}, loaded, { state: restore(loaded.state) });
  }

  returnRoot();
  function returnRoot() {
    const api = { VERSION, SCENARIO_CLASS, createHousehold, beginProvisioning, cancelProvisioning, advanceDay, runDays, snapshot, restore, saveHousehold, loadHousehold, validateState };
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    else root.FrostholdHouseholdSimulation = api;
  }
})(typeof window !== 'undefined' ? window : this);
