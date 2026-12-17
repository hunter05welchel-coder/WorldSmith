/* Creates a validated, frozen source-state snapshot. This does not start the world. */
(function (root) {
  'use strict';
  const Snapshots = typeof module !== 'undefined' && module.exports
    ? require('./snapshot.js') : root.WorldSimulationSnapshots;
  const Minds = typeof module !== 'undefined' && module.exports
    ? require('./minds.js') : root.WorldSimulationMinds;

  function deepFreeze(value) {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.keys(value).forEach(key => deepFreeze(value[key]));
      Object.freeze(value);
    }
    return value;
  }

  function createStillnessSnapshot(index, options) {
    if (!index || typeof index.all !== 'function' || typeof index.revision !== 'string') {
      throw new Error('canonical identity index is required');
    }
    if (!Snapshots || typeof Snapshots.createSnapshot !== 'function') throw new Error('snapshot module is required');
    if (!Minds || typeof Minds.createCanonMindBibles !== 'function') throw new Error('Mind Bible seeding module is required');
    const o = options || {};
    const worldId = typeof o.worldId === 'string' && o.worldId.trim() ? o.worldId.trim() : 'marrow';
    const engineVersion = typeof o.engineVersion === 'string' && o.engineVersion.trim() ? o.engineVersion.trim() : '0.1.0';
    const entities = index.all().map(entity => ({
      id: entity.id,
      type: entity.kind,
      name: entity.name,
      sourcePath: entity.sourcePath,
      sourceNumber: entity.sourceNumber,
      status: entity.status,
      active: entity.active,
      section: entity.section,
      fields: entity.fields,
      links: entity.links,
      mapPin: entity.mapPin,
      stateKind: 'canon-source'
    }));
    const mindBibles = Minds.createCanonMindBibles(index.all(), { sourceRevision: index.revision });
    const snapshot = Snapshots.createSnapshot({
      worldId,
      canonRevision: index.revision,
      engineVersion,
      clock: { running: false, elapsedMs: 0, fractionalMs: 0 },
      randomState: 1,
      lastEventSequence: 0,
      entities,
      relationships: [],
      processes: [],
      journal: [],
      mindBibles
    });
    snapshot.activationState = 'stillness';
    return deepFreeze(snapshot);
  }

  const API = { createStillnessSnapshot };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationStillnessSeed = API;
})(typeof window !== 'undefined' ? window : this);
