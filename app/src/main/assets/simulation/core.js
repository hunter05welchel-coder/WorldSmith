/* Worldsmith simulation primitives.
   Pure JavaScript: no DOM, network, storage, timers, or provider dependencies.
   The Stillness-seeded runtime uses these foundations, but they do not approve activation or start the world clock. */
(function (root) {
  'use strict';

  const SAVE_FORMAT = 'worldsmith-save';
  const SAVE_SCHEMA_VERSION = 1;
  const DAY_HOURS = 26;
  const YEAR_DAYS = 388;
  const DAY_MS = DAY_HOURS * 60 * 60 * 1000;

  function requireId(value, label) {
    if (typeof value !== 'string' || !value.trim()) throw new Error((label || 'id') + ' must be a non-empty string');
    return value;
  }
  function requireTime(value, label) {
    if (!Number.isSafeInteger(value) || value < 0) throw new Error((label || 'time') + ' must be a non-negative safe integer');
    return value;
  }
  function clone(value) {
    return value == null ? value : JSON.parse(JSON.stringify(value));
  }

  function createWorldClock(initialElapsedMs, initialFractionalMs) {
    let elapsedMs = requireTime(initialElapsedMs == null ? 0 : initialElapsedMs, 'initial elapsed time');
    let fractionalMs = initialFractionalMs == null ? 0 : initialFractionalMs;
    if (typeof fractionalMs !== 'number' || !Number.isFinite(fractionalMs) || fractionalMs < 0 || fractionalMs >= 1) throw new Error('fractional milliseconds must be between zero and one');
    let active = false;
    let lastMonotonicMs = null;

    function projectedElapsedMs(monotonicMs) {
      if (!active) throw new Error('world clock is not active');
      if (typeof monotonicMs !== 'number' || !Number.isFinite(monotonicMs)) throw new Error('monotonic time must be finite');
      if (monotonicMs < lastMonotonicMs) throw new Error('monotonic time moved backwards');
      return requireTime(elapsedMs + Math.floor((monotonicMs - lastMonotonicMs) + fractionalMs), 'projected world elapsed time');
    }

    function previewAdvanceToBounded(monotonicMs, maximumWorldTimeMs) {
      const projected = projectedElapsedMs(monotonicMs);
      const maximum = requireTime(maximumWorldTimeMs, 'maximum world time');
      if (maximum < elapsedMs || maximum > projected) throw new Error('bounded world time must be between current and projected time');
      const requestedDelta = maximum - elapsedMs;
      const effectiveDelta = requestedDelta > 0 ? requestedDelta - fractionalMs : 0;
      const effectiveMonotonicMs = lastMonotonicMs + effectiveDelta;
      const accumulated = (effectiveMonotonicMs - lastMonotonicMs) + fractionalMs;
      const wholeMs = Math.floor(accumulated);
      return {
        elapsedMs: requireTime(elapsedMs + wholeMs, 'bounded world elapsed time'),
        fractionalMs: accumulated - wholeMs,
        monotonicMs: effectiveMonotonicMs,
        projectedElapsedMs: projected
      };
    }

    function advanceToBounded(monotonicMs, maximumWorldTimeMs) {
      const preview = previewAdvanceToBounded(monotonicMs, maximumWorldTimeMs);
      const advanced = advanceTo(preview.monotonicMs);
      return {
        elapsedMs: advanced,
        fractionalMs,
        monotonicMs: lastMonotonicMs,
        projectedElapsedMs: preview.projectedElapsedMs
      };
    }

    function advanceTo(monotonicMs) {
      if (!active) throw new Error('world clock is not active');
      if (typeof monotonicMs !== 'number' || !Number.isFinite(monotonicMs)) throw new Error('monotonic time must be finite');
      if (monotonicMs < lastMonotonicMs) throw new Error('monotonic time moved backwards');
      const accumulated = (monotonicMs - lastMonotonicMs) + fractionalMs;
      const wholeMs = Math.floor(accumulated);
      fractionalMs = accumulated - wholeMs;
      elapsedMs = requireTime(elapsedMs + wholeMs, 'world elapsed time');
      lastMonotonicMs = monotonicMs;
      return elapsedMs;
    }

    return {
      resume(monotonicMs) {
        if (active) throw new Error('world clock is already active');
        if (typeof monotonicMs !== 'number' || !Number.isFinite(monotonicMs)) throw new Error('monotonic time must be finite');
        active = true;
        lastMonotonicMs = monotonicMs;
        return elapsedMs;
      },
      advanceTo,
      projectedElapsedMs,
      previewAdvanceToBounded,
      advanceToBounded,
      suspend(monotonicMs) {
        if (!active) return elapsedMs;
        advanceTo(monotonicMs);
        active = false;
        lastMonotonicMs = null;
        return elapsedMs;
      },
      advanceSkip(deltaMs) {
        if (active) throw new Error('a time skip can only advance a suspended clock');
        requireTime(deltaMs, 'skip duration');
        elapsedMs = requireTime(elapsedMs + deltaMs, 'world elapsed time');
        return elapsedMs;
      },
      elapsedMs() { return elapsedMs; },
      isActive() { return active; },
      checkpoint() {
        // Capture the last committed world-time position without advancing or suspending an active clock.
        return { elapsedMs, fractionalMs, running: false };
      },
      snapshot() {
        if (active) throw new Error('suspend the world clock before saving');
        return { elapsedMs, fractionalMs, running: false };
      }
    };
  }

  function createScheduler(initialSequence) {
    let sequence = requireTime(initialSequence == null ? 1 : initialSequence, 'initial scheduler sequence');
    const jobs = new Map();

    return {
      schedule(job) {
        if (!job || typeof job !== 'object') throw new Error('scheduled job must be an object');
        const id = requireId(job.id, 'job id');
        requireTime(job.dueAtMs, 'job due time');
        if (jobs.has(id)) throw new Error('duplicate scheduled job: ' + id);
        const priority = job.priority == null ? 0 : job.priority;
        if (typeof priority !== 'number' || !Number.isFinite(priority)) throw new Error('job priority must be finite');
        const stored = { id, dueAtMs: job.dueAtMs, priority, sequence: sequence++, type: requireId(job.type, 'job type'), payload: clone(job.payload || {}) };
        jobs.set(id, stored);
        return clone(stored);
      },
      cancel(id) { return jobs.delete(requireId(id, 'job id')); },
      takeDue(untilMs, limit) {
        requireTime(untilMs, 'scheduler target time');
        const max = limit == null ? 1000 : limit;
        if (!Number.isSafeInteger(max) || max < 1) throw new Error('scheduler limit must be a positive integer');
        const due = Array.from(jobs.values()).filter(j => j.dueAtMs <= untilMs)
          .sort((a, b) => a.dueAtMs - b.dueAtMs || b.priority - a.priority || a.sequence - b.sequence)
          .slice(0, max);
        due.forEach(j => jobs.delete(j.id));
        return clone(due);
      },
      pending() {
        return clone(Array.from(jobs.values()).sort((a, b) => a.dueAtMs - b.dueAtMs || b.priority - a.priority || a.sequence - b.sequence));
      },
      snapshot() { return { nextSequence: sequence, jobs: this.pending() }; }
    };
  }

  function createEventJournal(worldId, nextSequence) {
    requireId(worldId, 'world id');
    let sequence = requireTime(nextSequence == null ? 1 : nextSequence, 'event sequence');
    let lastWorldTime = 0;
    const events = [];
    const eventIds = new Set();
    const classes = ['objective', 'report', 'rumor', 'interpretation'];

    return {
      append(input) {
        if (!input || typeof input !== 'object') throw new Error('event must be an object');
        const type = requireId(input.type, 'event type');
        const worldTimeMs = requireTime(input.worldTimeMs, 'event world time');
        if (worldTimeMs < lastWorldTime) throw new Error('event time cannot move backwards');
        const recordClass = input.recordClass || 'objective';
        if (!classes.includes(recordClass)) throw new Error('unknown event record class');
        const actorIds = clone(input.actorIds || []), targetIds = clone(input.targetIds || []), causeIds = clone(input.causeIds || []);
        if (![actorIds, targetIds, causeIds].every(Array.isArray)) throw new Error('event entity and cause references must be arrays');
        const payload = clone(input.payload || {});
        const event = {
          id: worldId + ':' + sequence,
          sequence: sequence++,
          worldTimeMs,
          type,
          recordClass,
          actorIds,
          targetIds,
          causeIds,
          location: input.location == null ? null : clone(input.location),
          payload
        };
        lastWorldTime = worldTimeMs;
        events.push(event);
        eventIds.add(event.id);
        return clone(event);
      },
      list() { return clone(events); },
      has(eventId) { return eventIds.has(requireId(eventId, 'event id')); },
      lastSequence() { return sequence - 1; },
      snapshot() { return { nextSequence: sequence, events: clone(events) }; }
    };
  }

  function createEntityRegistry(initialEntities) {
    const entities = new Map();
    (initialEntities || []).forEach(entity => {
      requireId(entity && entity.id, 'entity id');
      requireId(entity.type, 'entity type');
      if (entities.has(entity.id)) throw new Error('duplicate entity id: ' + entity.id);
      entities.set(entity.id, clone(entity));
    });

    return {
      add(entity) {
        if (!entity || typeof entity !== 'object') throw new Error('entity must be an object');
        const id = requireId(entity.id, 'entity id');
        requireId(entity.type, 'entity type');
        if (entities.has(id)) throw new Error('duplicate entity id: ' + id);
        entities.set(id, clone(entity));
        return clone(entity);
      },
      get(id) {
        const entity = entities.get(requireId(id, 'entity id'));
        return entity ? clone(entity) : null;
      },
      update(id, changes) {
        id = requireId(id, 'entity id');
        const current = entities.get(id);
        if (!current) throw new Error('unknown entity: ' + id);
        if (!changes || typeof changes !== 'object' || Array.isArray(changes)) throw new Error('entity changes must be an object');
        if (Object.prototype.hasOwnProperty.call(changes, 'id') && changes.id !== current.id) throw new Error('entity identity is immutable');
        if (Object.prototype.hasOwnProperty.call(changes, 'type') && changes.type !== current.type) throw new Error('entity type is immutable');
        const next = Object.assign({}, current, clone(changes), { id: current.id, type: current.type });
        entities.set(id, next);
        return clone(next);
      },
      list() { return clone(Array.from(entities.values()).sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0)); },
      snapshot() { return this.list(); }
    };
  }

  function createDeterministicRandom(seed) {
    if (!Number.isSafeInteger(seed)) throw new Error('random seed must be a safe integer');
    let state = seed >>> 0;
    if (state === 0) state = 0x6d2b79f5;
    return {
      nextUint32() {
        let x = state;
        x ^= x << 13;
        x ^= x >>> 17;
        x ^= x << 5;
        state = x >>> 0;
        return state;
      },
      next() {
        let x = state;
        x ^= x << 13;
        x ^= x >>> 17;
        x ^= x << 5;
        state = x >>> 0;
        return state / 4294967296;
      },
      snapshot() { return state; }
    };
  }

  function validateSaveEnvelope(save) {
    const errors = [];
    if (!save || typeof save !== 'object' || Array.isArray(save)) return { ok: false, errors: ['save must be an object'] };
    if (save.format !== SAVE_FORMAT) errors.push('unsupported save format');
    if (save.schemaVersion !== SAVE_SCHEMA_VERSION) errors.push('unsupported save schema version');
    if (typeof save.worldId !== 'string' || !save.worldId.trim()) errors.push('world id is required');
    if (!Number.isSafeInteger(save.worldElapsedMs) || save.worldElapsedMs < 0) errors.push('world elapsed time is invalid');
    if (typeof save.worldFractionalMs !== 'number' || !Number.isFinite(save.worldFractionalMs) || save.worldFractionalMs < 0 || save.worldFractionalMs >= 1) errors.push('world fractional milliseconds are invalid');
    if (typeof save.canonRevision !== 'string' || !save.canonRevision.trim()) errors.push('canon revision is required');
    if (typeof save.engineVersion !== 'string' || !save.engineVersion.trim()) errors.push('engine version is required');
    if (!Number.isSafeInteger(save.randomState) || save.randomState < 0 || save.randomState > 0xffffffff) errors.push('deterministic random state is invalid');
    if (!Number.isSafeInteger(save.lastEventSequence) || save.lastEventSequence < 0) errors.push('last event sequence is invalid');
    ['entities', 'relationships', 'processes', 'journal'].forEach(key => {
      if (!Array.isArray(save[key])) errors.push(key + ' must be an array');
    });
    if (Array.isArray(save.entities)) {
      const ids = new Set();
      save.entities.forEach((entity, i) => {
        if (!entity || typeof entity.id !== 'string' || !entity.id.trim()) errors.push('entity ' + i + ' has no stable id');
        else if (ids.has(entity.id)) errors.push('duplicate entity id: ' + entity.id);
        else ids.add(entity.id);
        if (!entity || typeof entity.type !== 'string' || !entity.type.trim()) errors.push('entity ' + i + ' has no type');
      });
    }
    if (Array.isArray(save.relationships)) {
      const ids = new Set();
      save.relationships.forEach((relationship, i) => {
        if (!relationship || typeof relationship.id !== 'string' || !relationship.id.trim()) errors.push('relationship ' + i + ' has no stable id');
        else if (ids.has(relationship.id)) errors.push('duplicate relationship id: ' + relationship.id);
        else ids.add(relationship.id);
        if (!relationship || typeof relationship.type !== 'string' || !relationship.type.trim()) errors.push('relationship ' + i + ' has no type');
        if (!relationship || !Array.isArray(relationship.participantIds)) errors.push('relationship ' + i + ' has no participant list');
      });
    }
    if (Array.isArray(save.processes)) {
      const ids = new Set();
      save.processes.forEach((process, i) => {
        if (!process || typeof process.id !== 'string' || !process.id.trim()) errors.push('process ' + i + ' has no stable id');
        else if (ids.has(process.id)) errors.push('duplicate process id: ' + process.id);
        else ids.add(process.id);
        if (!process || typeof process.type !== 'string' || !process.type.trim()) errors.push('process ' + i + ' has no type');
        if (!process || !Number.isSafeInteger(process.dueAtMs) || process.dueAtMs < 0) errors.push('process ' + i + ' has an invalid due time');
      });
    }
    if (Array.isArray(save.journal)) {
      let previous = 0;
      save.journal.forEach((event, i) => {
        if (!event || !Number.isSafeInteger(event.sequence) || event.sequence <= previous) errors.push('journal sequence is invalid at event ' + i);
        else previous = event.sequence;
        if (!event || typeof event.id !== 'string' || !event.id.trim()) errors.push('journal event ' + i + ' has no stable id');
        if (!event || !Number.isSafeInteger(event.worldTimeMs) || event.worldTimeMs < 0 || event.worldTimeMs > (save.worldElapsedMs || 0)) errors.push('journal event ' + i + ' has an invalid world time');
      });
      if (previous > (save.lastEventSequence || 0)) errors.push('journal is ahead of the save event cursor');
    }
    return { ok: errors.length === 0, errors };
  }

  const Core = {
    SAVE_FORMAT, SAVE_SCHEMA_VERSION, DAY_HOURS, YEAR_DAYS, DAY_MS,
    createWorldClock, createScheduler, createEventJournal, createEntityRegistry,
    createDeterministicRandom, validateSaveEnvelope
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Core;
  else root.WorldSimulationCore = Core;
})(typeof window !== 'undefined' ? window : this);
