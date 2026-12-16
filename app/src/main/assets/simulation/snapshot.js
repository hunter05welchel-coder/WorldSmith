/* Validated save envelope tying world entities, journal, and persistent minds together. */
(function (root) {
  'use strict';

  const Core = typeof module !== 'undefined' && module.exports
    ? require('./core.js') : root.WorldSimulationCore;
  const Minds = typeof module !== 'undefined' && module.exports
    ? require('./minds.js') : root.WorldSimulationMinds;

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
      mindBibles: (input.mindBibles || []).map(mind => Minds.createMindBible(mind))
    };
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
