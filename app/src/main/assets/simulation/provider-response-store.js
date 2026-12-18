/* Durable journal for normalized provider proposals.
   Stores only validated envelope + proposal identity; never raw provider text or credentials. */
(function (root) {
  'use strict';
  const Decisions = typeof module !== 'undefined' && module.exports ? require('./decisions.js') : root.WorldSimulationDecisions;
  const Ledger = typeof module !== 'undefined' && module.exports ? require('./decision-ledger.js') : root.WorldSimulationDecisionLedger;
  const Persistence = typeof module !== 'undefined' && module.exports ? require('./persistence.js') : root.WorldSimulationPersistence;
  const SCHEMA_VERSION = 1;
  const clone = value => value == null ? value : JSON.parse(JSON.stringify(value));
  function text(value, label) {
    if (typeof value !== 'string' || !value.trim()) throw new Error((label || 'value') + ' must be a non-empty string');
    return value.trim();
  }
  function usage(value) {
    if (value == null) return null;
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('provider usage must be an object');
    const allowed = ['inputTokens', 'outputTokens', 'cachedInputTokens', 'reasoningTokens'];
    const result = {};
    Object.keys(value).forEach(key => {
      if (!allowed.includes(key)) throw new Error('unsupported provider usage field: ' + key);
      if (!Number.isSafeInteger(value[key]) || value[key] < 0) throw new Error('provider usage counts must be non-negative safe integers');
      result[key] = value[key];
    });
    return result;
  }
  function createRecord(input) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('provider response record must be an object');
    Ledger.validateEnvelope(input.envelope);
    const checked = Decisions.validateEnvelopeResponse(input.envelope, input.response);
    if (!checked.ok) throw new Error('provider response proposal is invalid: ' + (checked.errors || []).join('; '));
    if (!Number.isSafeInteger(input.actualCostMicros) || input.actualCostMicros < 0) throw new Error('provider response cost is invalid');
    const response = {
      decisionId: input.envelope.decisionId,
      entityId: input.envelope.entityId,
      worldRevision: input.envelope.worldRevision,
      mindRevision: input.envelope.mindRevision,
      contextSchemaVersion: input.envelope.contextSchemaVersion,
      providerConfigVersion: input.envelope.providerConfigVersion,
      idempotencyKey: input.envelope.idempotencyKey,
      proposal: clone(checked.proposal)
    };
    return {
      envelope: clone(input.envelope),
      response,
      idempotencyKey: input.envelope.idempotencyKey,
      decisionId: input.envelope.decisionId,
      providerId: text(input.providerId, 'provider ID'),
      modelId: text(input.modelId, 'model ID'),
      reservationId: text(input.reservationId, 'budget reservation ID'),
      actualCostMicros: input.actualCostMicros,
      usage: usage(input.usage)
    };
  }
  function validateState(input) {
    const errors = [];
    if (!input || typeof input !== 'object' || Array.isArray(input)) return { ok: false, errors: ['provider response journal must be an object'] };
    if (input.schemaVersion !== SCHEMA_VERSION) errors.push('unsupported provider response journal schema');
    if (!Array.isArray(input.records)) errors.push('provider response journal records must be an array');
    const keys = new Set(), ids = new Set();
    (Array.isArray(input.records) ? input.records : []).forEach((record, index) => {
      try {
        const normalized = createRecord(record);
        if (keys.has(normalized.idempotencyKey)) errors.push('duplicate provider response idempotency key: ' + normalized.idempotencyKey);
        if (ids.has(normalized.decisionId)) errors.push('duplicate provider response decision ID: ' + normalized.decisionId);
        keys.add(normalized.idempotencyKey); ids.add(normalized.decisionId);
      } catch (error) { errors.push('record ' + index + ': ' + error.message); }
    });
    return { ok: errors.length === 0, errors };
  }
  function createState(input) {
    const source = input == null ? {} : input;
    if (!source || typeof source !== 'object' || Array.isArray(source)) throw new Error('provider response journal must be an object');
    if (source.records != null && !Array.isArray(source.records)) throw new Error('provider response journal records must be an array');
    const state = { schemaVersion: SCHEMA_VERSION, records: source.records == null ? [] : clone(source.records) };
    const valid = validateState(state);
    if (!valid.ok) throw new Error('invalid provider response journal: ' + valid.errors.join('; '));
    return state;
  }
  function createStore(adapter, options) {
    const storage = Persistence.createSaveStore(adapter, { prefix: options && options.prefix || 'worldsmith-provider-responses' });
    function load() {
      const found = storage.load();
      if (!found.ok) return { ok: false, state: null, generation: 0, recovered: found.recovered };
      const valid = validateState(found.state);
      if (!valid.ok) return { ok: false, state: null, generation: found.generation, recovered: found.recovered, errors: valid.errors };
      return { ok: true, state: createState(found.state), generation: found.generation, recovered: found.recovered };
    }
    function save(input) {
      const state = createState(input);
      return { state, ...storage.save(state) };
    }
    function put(input) {
      const state = load().ok ? load().state : createState();
      const record = createRecord(input);
      const existing = state.records.find(item => item.idempotencyKey === record.idempotencyKey);
      if (existing) {
        if (JSON.stringify(existing) !== JSON.stringify(record)) throw new Error('provider response idempotency key collision');
        return { record: clone(existing), reused: true, generation: load().generation };
      }
      if (state.records.some(item => item.decisionId === record.decisionId)) throw new Error('provider response decision ID already exists');
      state.records.push(record);
      const saved = save(state);
      return { record: clone(record), reused: false, generation: saved.generation };
    }
    return Object.freeze({
      load,
      save,
      put,
      get(idempotencyKey) {
        const found = load();
        if (!found.ok) return null;
        const record = found.state.records.find(item => item.idempotencyKey === text(idempotencyKey, 'response idempotency key'));
        return record ? clone(record) : null;
      },
      inspect() { return storage.inspect(); }
    });
  }
  const API = { SCHEMA_VERSION, createRecord, validateState, createState, createStore };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationProviderResponseStore = API;
})(typeof window !== 'undefined' ? window : this);
