/* Committed-event presentation adapter.
   Projects journal facts for views; it never creates or mutates world outcomes. */
(function (root) {
  'use strict';

  function clone(value) { return value == null ? value : JSON.parse(JSON.stringify(value)); }
  function object(value, label) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(label + ' must be an object');
    return value;
  }
  function text(value, label) {
    if (typeof value !== 'string' || !value.trim()) throw new Error(label + ' must be a non-empty string');
    return value.trim();
  }
  function ids(value, label) {
    if (value == null) return [];
    if (!Array.isArray(value)) throw new Error(label + ' must be an array');
    const seen = new Set();
    return value.map(item => {
      const id = text(item, label + ' entry');
      if (seen.has(id)) throw new Error(label + ' contains a duplicate ID');
      seen.add(id);
      return id;
    });
  }
  function presentation(payload) {
    const raw = payload && payload.presentation;
    if (raw == null) return null;
    object(raw, 'event presentation');
    const result = {};
    if (raw.action != null) result.action = text(raw.action, 'presentation action');
    if (raw.phase != null) result.phase = text(raw.phase, 'presentation phase');
    if (raw.summary != null) result.summary = text(raw.summary, 'presentation summary');
    if (raw.durationMs != null) {
      if (!Number.isSafeInteger(raw.durationMs) || raw.durationMs < 0) throw new Error('presentation duration must be a non-negative integer');
      result.durationMs = raw.durationMs;
    }
    if (raw.path != null) {
      if (!Array.isArray(raw.path)) throw new Error('presentation path must be an array');
      result.path = raw.path.map((point, index) => {
        object(point, 'presentation path point ' + index);
        if (typeof point.x !== 'number' || !Number.isFinite(point.x) || typeof point.y !== 'number' || !Number.isFinite(point.y)) {
          throw new Error('presentation path coordinates must be finite numbers');
        }
        return { x: point.x, y: point.y };
      });
    }
    if (raw.effects != null) {
      if (!Array.isArray(raw.effects)) throw new Error('presentation effects must be an array');
      result.effects = raw.effects.map((item, index) => {
        object(item, 'presentation effect ' + index);
        const effect = { kind: text(item.kind, 'effect kind') };
        if (item.intensity != null) {
          if (typeof item.intensity !== 'number' || !Number.isFinite(item.intensity) || item.intensity < 0) throw new Error('effect intensity must be a finite non-negative number');
          effect.intensity = item.intensity;
        }
        if (item.durationMs != null) {
          if (!Number.isSafeInteger(item.durationMs) || item.durationMs < 0) throw new Error('effect duration must be a non-negative integer');
          effect.durationMs = item.durationMs;
        }
        if (item.targetId != null) effect.targetId = text(item.targetId, 'effect target ID');
        return effect;
      });
    }
    if (raw.dialogue != null) {
      if (!Array.isArray(raw.dialogue)) throw new Error('presentation dialogue must be an array');
      result.dialogue = raw.dialogue.map((item, index) => {
        object(item, 'presentation dialogue item ' + index);
        const line = {
          speakerId: text(item.speakerId, 'dialogue speaker ID'),
          text: text(item.text, 'dialogue text')
        };
        if (item.language != null) line.language = text(item.language, 'dialogue language');
        if (item.subtitle != null) line.subtitle = text(item.subtitle, 'dialogue subtitle');
        return line;
      });
    }
    return result;
  }

  function projectEvent(input) {
    const event = object(input, 'journal event');
    const id = text(event.id, 'event ID');
    const type = text(event.type, 'event type');
    if (!Number.isSafeInteger(event.sequence) || event.sequence < 1) throw new Error('event sequence must be a positive integer');
    if (!Number.isSafeInteger(event.worldTimeMs) || event.worldTimeMs < 0) throw new Error('event world time must be a non-negative integer');
    const recordClass = event.recordClass || 'objective';
    if (!['objective', 'report', 'rumor', 'interpretation'].includes(recordClass)) throw new Error('unknown event record class');
    const location = event.location == null ? null : clone(object(event.location, 'event location'));
    const payload = event.payload == null ? {} : object(event.payload, 'event payload');
    const visual = presentation(payload);
    return {
      eventId: id,
      sequence: event.sequence,
      worldTimeMs: event.worldTimeMs,
      type,
      recordClass,
      actorIds: ids(event.actorIds, 'actor IDs'),
      targetIds: ids(event.targetIds, 'target IDs'),
      causeIds: ids(event.causeIds, 'cause IDs'),
      location,
      presentation: visual,
      renderability: visual ? 'described' : 'data-only'
    };
  }

  function projectBatch(events, afterSequence) {
    if (!Array.isArray(events)) throw new Error('journal events must be an array');
    const cursor = afterSequence == null ? 0 : afterSequence;
    if (!Number.isSafeInteger(cursor) || cursor < 0) throw new Error('event cursor must be a non-negative integer');
    let previous = cursor;
    const output = [];
    events.forEach(event => {
      const projected = projectEvent(event);
      if (projected.sequence <= previous) throw new Error('journal batch must be strictly ordered after its cursor');
      previous = projected.sequence;
      output.push(projected);
    });
    return output;
  }

  const API = { projectEvent, projectBatch };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationEventProjection = API;
})(typeof window !== 'undefined' ? window : this);
