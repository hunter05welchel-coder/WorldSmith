/* Durable, validated decision-envelope ledger.
   This module stores orchestration state separately from Mind Bibles and world events.
   It does not dispatch providers or authorize world mutations. */
(function (root) {
  'use strict';

  const SCHEMA_VERSION = 1;
  const STATUSES = new Set(['pending', 'accepted', 'rejected', 'expired', 'committed']);
  const clone = value => value == null ? value : JSON.parse(JSON.stringify(value));

  function object(value, label) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error((label || 'value') + ' must be an object');
    return value;
  }
  function text(value, label) {
    if (typeof value !== 'string' || !value.trim()) throw new Error((label || 'value') + ' must be a non-empty string');
    return value;
  }
  function revision(value, label) {
    if (!Number.isSafeInteger(value) || value < 0) throw new Error((label || 'revision') + ' must be a non-negative safe integer');
    return value;
  }
  function validateEnvelope(envelope) {
    object(envelope, 'decision envelope');
    if (envelope.schemaVersion !== 1) throw new Error('unsupported decision envelope schema');
    ['decisionId', 'entityId', 'contextSchemaVersion', 'providerConfigVersion', 'idempotencyKey']
      .forEach(key => text(envelope[key], 'decision envelope ' + key));
    revision(envelope.worldRevision, 'world revision');
    revision(envelope.mindRevision, 'mind revision');
    const context = object(envelope.context, 'decision context');
    if (!context.entity || context.entity.id !== 'self' || !Array.isArray(context.entity.memories) || !context.situation) {
      throw new Error('decision envelope context violates the private mind boundary');
    }
    return envelope;
  }
  function createLedger(input) {
    const source = input == null ? {} : object(input, 'decision ledger');
    if (source.entries != null && !Array.isArray(source.entries)) throw new Error('decision ledger entries must be an array');
    const ledger = {
      schemaVersion: SCHEMA_VERSION,
      entries: source.entries == null ? [] : clone(source.entries)
    };
    validateLedger(ledger);
    return ledger;
  }
  function validateLedger(input) {
    const errors = [];
    if (!input || typeof input !== 'object' || Array.isArray(input)) return { ok: false, errors: ['decision ledger must be an object'] };
    if (input.schemaVersion !== SCHEMA_VERSION) errors.push('unsupported decision ledger schema');
    if (!Array.isArray(input.entries)) errors.push('decision ledger entries must be an array');
    const ids = new Set(), keys = new Set();
    (Array.isArray(input.entries) ? input.entries : []).forEach((entry, index) => {
      try {
        object(entry, 'decision ledger entry ' + index);
        validateEnvelope(entry.envelope);
        const id = entry.envelope.decisionId;
        const key = entry.envelope.idempotencyKey;
        if (ids.has(id)) errors.push('duplicate decision ledger ID: ' + id);
        if (keys.has(key)) errors.push('duplicate decision idempotency key: ' + key);
        ids.add(id); keys.add(key);
        if (!STATUSES.has(entry.status)) errors.push('invalid decision ledger status for ' + id);
        if (entry.status === 'pending' && entry.response != null) errors.push('pending decision cannot contain a response: ' + id);
        if (entry.status !== 'pending' && entry.status !== 'expired' && entry.response == null) {
          errors.push('completed decision requires its response record: ' + id);
        }
        if (entry.status === 'expired' && entry.response != null) errors.push('expired decision cannot contain a response: ' + id);
        if (entry.status === 'committed' && (!entry.commit || typeof entry.commit !== 'object' || Array.isArray(entry.commit))) errors.push('committed decision requires a commit record: ' + id);
        if (entry.status !== 'committed' && entry.commit != null) errors.push('only committed decisions may contain a commit record: ' + id);
        if (entry.createdAtWorldRevision != null) revision(entry.createdAtWorldRevision, 'created world revision');
      } catch (error) { errors.push(error.message); }
    });
    return { ok: errors.length === 0, errors };
  }
  function issue(input, envelope) {
    const ledger = createLedger(input);
    validateEnvelope(envelope);
    const id = envelope.decisionId, key = envelope.idempotencyKey;
    if (ledger.entries.some(entry => entry.envelope.decisionId === id)) throw new Error('decision ID already exists: ' + id);
    if (ledger.entries.some(entry => entry.envelope.idempotencyKey === key)) throw new Error('decision idempotency key already exists: ' + key);
    ledger.entries.push({
      envelope: clone(envelope),
      status: 'pending',
      response: null,
      createdAtWorldRevision: envelope.worldRevision
    });
    return ledger;
  }
  function settle(input, decisionId, status, response) {
    if (!['accepted', 'rejected'].includes(status)) throw new Error('decision settlement must be accepted or rejected');
    const ledger = createLedger(input);
    const entry = ledger.entries.find(item => item.envelope.decisionId === text(decisionId, 'decision ID'));
    if (!entry) throw new Error('unknown decision ID: ' + decisionId);
    if (entry.status !== 'pending') throw new Error('decision is already settled: ' + decisionId);
    object(response, 'decision response record');
    entry.status = status;
    entry.response = clone(response);
    return ledger;
  }
  function commit(input, decisionId, commitRecord) {
    const ledger = createLedger(input);
    const entry = ledger.entries.find(item => item.envelope.decisionId === text(decisionId, 'decision ID'));
    if (!entry) throw new Error('unknown decision ID: ' + decisionId);
    if (entry.status !== 'accepted') throw new Error('only accepted decisions can be committed: ' + decisionId);
    object(commitRecord, 'decision commit record');
    text(commitRecord.eventId, 'decision commit event ID');
    revision(commitRecord.worldRevision, 'committed world revision');
    revision(commitRecord.mindRevision, 'committed mind revision');
    entry.status = 'committed';
    entry.commit = clone(commitRecord);
    return ledger;
  }

  function expire(input, decisionId) {
    const ledger = createLedger(input);
    const entry = ledger.entries.find(item => item.envelope.decisionId === text(decisionId, 'decision ID'));
    if (!entry) throw new Error('unknown decision ID: ' + decisionId);
    if (entry.status !== 'pending') throw new Error('only pending decisions can expire: ' + decisionId);
    entry.status = 'expired';
    return ledger;
  }
  function pending(input) {
    const ledger = createLedger(input);
    return ledger.entries.filter(entry => entry.status === 'pending').map(entry => clone(entry));
  }

  const API = { SCHEMA_VERSION, createLedger, validateLedger, validateEnvelope, issue, settle, commit, expire, pending };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationDecisionLedger = API;
})(typeof window !== 'undefined' ? window : this);
