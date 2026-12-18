/* Validated save envelope tying world entities, journal, and persistent minds together. */
(function (root) {
  'use strict';

  const Core = typeof module !== 'undefined' && module.exports
    ? require('./core.js') : root.WorldSimulationCore;
  const Minds = typeof module !== 'undefined' && module.exports
    ? require('./minds.js') : root.WorldSimulationMinds;
  const Spatial = typeof module !== 'undefined' && module.exports
    ? require('./spatial-state.js') : root.WorldSimulationSpatialState;
  const DecisionLedger = typeof module !== 'undefined' && module.exports
    ? require('./decision-ledger.js') : root.WorldSimulationDecisionLedger;
  const ResourceLedger = typeof module !== 'undefined' && module.exports
    ? require('./resource-ledger.js') : root.WorldSimulationResourceLedger;

  function clone(value) { return JSON.parse(JSON.stringify(value)); }

  function createSnapshot(input) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('snapshot input is required');
    const clock = input.clock;
    if (!clock || clock.running !== false || !Number.isSafeInteger(clock.elapsedMs) || typeof clock.fractionalMs !== 'number') {
      throw new Error('frozen clock snapshot is required');
    }
    const snapshot = {
      format: Core.SAVE_FORMAT,
      schemaVersion: Core.SAVE_SCHEMA_VERSION,
      worldId: input.worldId,
      worldRevision: input.worldRevision == null ? 0 : input.worldRevision,
      canonRevision: input.canonRevision,
      engineVersion: input.engineVersion,
      worldElapsedMs: clock.elapsedMs,
      worldFractionalMs: clock.fractionalMs,
      randomState: input.randomState,
      lastEventSequence: input.lastEventSequence,
      entities: clone(input.entities || []),
      relationships: clone(input.relationships || []),
      processes: clone(input.processes || []),
      journal: clone(input.journal || []),
      mindBibles: (input.mindBibles || []).map(mind => Minds.createMindBible(mind)),
      pendingSkip: input.pendingSkip == null ? null : clone(input.pendingSkip),
      decisionLedger: input.decisionLedger == null ? DecisionLedger.createLedger() : DecisionLedger.createLedger(input.decisionLedger),
      resourceLedger: input.resourceLedger == null ? ResourceLedger.createLedger() : ResourceLedger.createLedger(input.resourceLedger),
      deedExecutions: clone(input.deedExecutions || [])
    };
    if (input.spatialState != null) snapshot.spatialState = clone(input.spatialState);
    const result = validateSnapshot(snapshot);
    if (!result.ok) throw new Error('invalid simulation snapshot: ' + result.errors.join('; '));
    return snapshot;
  }

  function validateSnapshot(snapshot) {
    const errors = [];
    const base = Core.validateSaveEnvelope(snapshot);
    if (!base.ok) errors.push.apply(errors, base.errors);
    if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot)) {
      return { ok: false, errors: errors.length ? errors : ['snapshot must be an object'] };
    }
    if (snapshot.worldRevision != null && (!Number.isSafeInteger(snapshot.worldRevision) || snapshot.worldRevision < 0)) errors.push('world revision must be a non-negative safe integer');
    if (snapshot.spatialState != null) {
      try {
        Spatial.validateState(snapshot.spatialState);
        if (snapshot.spatialState.worldId !== snapshot.worldId) errors.push('spatial state belongs to a different world');
        if (snapshot.spatialState.canonRevision !== snapshot.canonRevision) errors.push('spatial state canon revision does not match the save');
        if (snapshot.spatialState.worldTimeMs !== snapshot.worldElapsedMs) errors.push('spatial state world time does not match the saved clock');
        if (snapshot.spatialState.lastEventSequence !== snapshot.lastEventSequence) errors.push('spatial state event cursor does not match the journal');
      } catch (error) { errors.push('spatial state: ' + error.message); }
    }
    if (snapshot.deedExecutions != null) {
      if (!Array.isArray(snapshot.deedExecutions)) errors.push('deedExecutions must be an array');
      else {
        const executionIds = new Set();
        snapshot.deedExecutions.forEach((execution, index) => {
          if (!execution || typeof execution !== 'object' || Array.isArray(execution) ||
              execution.schemaVersion !== 1 || typeof execution.executionId !== 'string' ||
              !execution.executionId.trim() || typeof execution.deedId !== 'string' ||
              !execution.deedId.trim() || !['ready', 'running', 'paused', 'completed', 'cancelled', 'failed'].includes(execution.status) ||
              !Number.isSafeInteger(execution.revision) || execution.revision < 0) {
            errors.push('Deed execution ' + index + ' has an invalid lifecycle envelope');
          } else if (executionIds.has(execution.executionId)) errors.push('duplicate Deed execution ID: ' + execution.executionId);
          else executionIds.add(execution.executionId);
        });
      }
    }
    if (snapshot.resourceLedger != null) {
      const ledger = ResourceLedger.validateLedger(snapshot.resourceLedger);
      if (!ledger.ok) errors.push.apply(errors, ledger.errors.map(error => 'resource ledger: ' + error));
    }
    if (snapshot.decisionLedger != null) {
      const ledger = DecisionLedger.validateLedger(snapshot.decisionLedger);
      if (!ledger.ok) errors.push.apply(errors, ledger.errors.map(error => 'decision ledger: ' + error));
    }
    if (snapshot.pendingSkip != null) {
      const skip = snapshot.pendingSkip;
      if (!skip || typeof skip !== 'object' || Array.isArray(skip)) errors.push('pendingSkip must be an object or null');
      else {
        if (!Number.isSafeInteger(skip.targetWorldTimeMs) || skip.targetWorldTimeMs < (snapshot.worldElapsedMs || 0)) errors.push('pending skip target must be later than the saved world time');
        if (!Number.isSafeInteger(skip.startedAtMs) || skip.startedAtMs < 0 || skip.startedAtMs > (snapshot.worldElapsedMs || 0)) errors.push('pending skip start time is invalid');
        if (!Number.isSafeInteger(skip.processedCount) || skip.processedCount < 0) errors.push('pending skip process count is invalid');
        if (!Number.isSafeInteger(skip.batchCount) || skip.batchCount < 0) errors.push('pending skip batch count is invalid');
      }
    }
    if (!Array.isArray(snapshot.mindBibles)) errors.push('mindBibles must be an array');
    else {
      const entityIds = new Set((Array.isArray(snapshot.entities) ? snapshot.entities : []).map(entity => entity && entity.id));
      const mindIds = new Set();
      snapshot.mindBibles.forEach((mind, index) => {
        try {
          const valid = Minds.createMindBible(mind);
          if (mindIds.has(valid.entityId)) errors.push('duplicate Mind Bible for entity: ' + valid.entityId);
          mindIds.add(valid.entityId);
          if (!entityIds.has(valid.entityId)) errors.push('Mind Bible has no matching world entity: ' + valid.entityId);
        } catch (error) {
          errors.push('Mind Bible ' + index + ': ' + error.message);
        }
      });
    }
    return { ok: errors.length === 0, errors };
  }

  function saveSnapshot(store, snapshot) {
    const result = validateSnapshot(snapshot);
    if (!result.ok) throw new Error('refusing to save invalid snapshot: ' + result.errors.join('; '));
    return store.save(snapshot);
  }

  function loadSnapshot(store) {
    const loaded = store.load();
    if (!loaded.ok) return loaded;
    const result = validateSnapshot(loaded.state);
    if (!result.ok) return { ok: false, state: null, generation: loaded.generation, recovered: loaded.recovered, errors: result.errors };
    return loaded;
  }

  const API = { createSnapshot, validateSnapshot, saveSnapshot, loadSnapshot };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationSnapshots = API;
})(typeof window !== 'undefined' ? window : this);
