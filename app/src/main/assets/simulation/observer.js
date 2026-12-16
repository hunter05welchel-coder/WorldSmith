/* Observer interaction primitives.
   Unrestricted focus is read-only. Thought planting is a journaled intervention.
   This module is isolated: it is not loaded by the app and does not advance world time. */
(function (root) {
  'use strict';

  const OBSERVER_ID = 'observer';
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function requireId(value, label) {
    if (typeof value !== 'string' || !value.trim()) throw new Error((label || 'id') + ' must be a non-empty string');
    return value;
  }

  function inspect(registry, journal, targetId) {
    if (!registry || typeof registry.get !== 'function') throw new Error('entity registry is required');
    const id = requireId(targetId, 'target id');
    const entity = registry.get(id);
    if (!entity) throw new Error('unknown entity: ' + id);
    const events = journal && typeof journal.list === 'function'
      ? journal.list().filter(event =>
          (event.actorIds || []).includes(id) ||
          (event.targetIds || []).includes(id) ||
          (event.causeIds || []).includes(id))
      : [];
    return clone({
      entity,
      history: events,
      access: 'observer-only',
      readOnly: true
    });
  }

  function plantThought(registry, journal, input) {
    if (!registry || typeof registry.get !== 'function' || typeof registry.update !== 'function') throw new Error('mutable entity registry is required');
    if (!journal || typeof journal.append !== 'function') throw new Error('event journal is required');
    if (!input || typeof input !== 'object') throw new Error('thought planting input is required');
    const targetId = requireId(input.targetId, 'target id');
    const thought = requireId(input.thought, 'thought');
    if (!Number.isSafeInteger(input.worldTimeMs) || input.worldTimeMs < 0) throw new Error('world time must be a non-negative safe integer');
    const target = registry.get(targetId);
    if (!target) throw new Error('unknown entity: ' + targetId);
    if (target.observerThoughts != null && !Array.isArray(target.observerThoughts)) throw new Error('target observerThoughts must be an array when present');

    const event = journal.append({
      type: 'observer-thought-planted',
      worldTimeMs: input.worldTimeMs,
      recordClass: 'objective',
      actorIds: [OBSERVER_ID],
      targetIds: [targetId],
      causeIds: input.causeIds || [],
      location: target.location == null ? null : target.location,
      payload: { source: OBSERVER_ID, thought }
    });
    const planted = {
      id: event.id,
      source: OBSERVER_ID,
      content: thought,
      worldTimeMs: event.worldTimeMs,
      eventId: event.id,
      status: 'planted'
    };
    const nextThoughts = (target.observerThoughts || []).concat([planted]);
    const updated = registry.update(targetId, { observerThoughts: nextThoughts });
    return clone({ event, target: updated, note: 'The thought is an input to later simulation, not a forced action.' });
  }

  const API = { OBSERVER_ID, inspect, plantThought };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationObserver = API;
})(typeof window !== 'undefined' ? window : this);
