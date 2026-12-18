/* Provider-neutral hard-budget accounting.
   Amounts use integer microdollars; no credentials or world-facing data belong here. */
(function (root) {
  'use strict';
  const SCHEMA_VERSION = 1;
  const ACTIVE = new Set(['reserved', 'uncertain']);
  const STATUSES = new Set(['reserved', 'uncertain', 'settled', 'released']);
  const clone = value => value == null ? value : JSON.parse(JSON.stringify(value));
  function text(value, label) {
    if (typeof value !== 'string' || !value.trim()) throw new Error((label || 'value') + ' must be a non-empty string');
    return value.trim();
  }
  function money(value, label, allowZero) {
    if (!Number.isSafeInteger(value) || value < (allowZero ? 0 : 1)) throw new Error((label || 'amount') + ' must be a safe integer number of microdollars');
    return value;
  }
  function create(input) {
    const source = input == null ? {} : input;
    if (!source || typeof source !== 'object' || Array.isArray(source)) throw new Error('provider budget must be an object');
    if (source.reservations != null && !Array.isArray(source.reservations)) throw new Error('budget reservations must be an array');
    const budget = {
      schemaVersion: SCHEMA_VERSION,
      period: text(source.period, 'budget period'),
      currency: source.currency == null ? 'USD' : source.currency,
      limitMicros: money(source.limitMicros, 'budget limit', true),
      reservations: source.reservations == null ? [] : clone(source.reservations)
    };
    const result = validate(budget);
    if (!result.ok) throw new Error('invalid provider budget: ' + result.errors.join('; '));
    return budget;
  }
  function totals(input) {
    const budget = create(input);
    const result = budget.reservations.reduce((sum, item) => {
      if (item.status === 'settled') sum.spentMicros += item.actualCostMicros;
      if (ACTIVE.has(item.status)) sum.reservedMicros += item.maxCostMicros;
      return sum;
    }, { spentMicros: 0, reservedMicros: 0 });
    result.availableMicros = budget.limitMicros - result.spentMicros - result.reservedMicros;
    return result;
  }
  function validate(input) {
    const errors = [];
    if (!input || typeof input !== 'object' || Array.isArray(input)) return { ok: false, errors: ['provider budget must be an object'] };
    if (input.schemaVersion !== SCHEMA_VERSION) errors.push('unsupported provider budget schema');
    if (typeof input.period !== 'string' || !input.period.trim()) errors.push('budget period is required');
    if (input.currency !== 'USD') errors.push('provider budget currency must be USD');
    if (!Number.isSafeInteger(input.limitMicros) || input.limitMicros < 0) errors.push('budget limit must be a non-negative safe integer');
    if (!Array.isArray(input.reservations)) errors.push('budget reservations must be an array');
    const ids = new Set(), keys = new Set();
    let spent = 0, reserved = 0;
    (Array.isArray(input.reservations) ? input.reservations : []).forEach((item, index) => {
      try {
        if (!item || typeof item !== 'object' || Array.isArray(item)) throw new Error('reservation must be an object');
        const reservationId = text(item.reservationId, 'reservation ID');
        const idempotencyKey = text(item.idempotencyKey, 'reservation idempotency key');
        text(item.providerId, 'provider ID');
        money(item.maxCostMicros, 'maximum reservation', false);
        if (!STATUSES.has(item.status)) throw new Error('invalid reservation status');
        if (ids.has(reservationId)) errors.push('duplicate reservation ID: ' + reservationId);
        if (keys.has(idempotencyKey)) errors.push('duplicate reservation idempotency key: ' + idempotencyKey);
        ids.add(reservationId); keys.add(idempotencyKey);
        if (item.status === 'settled') {
          money(item.actualCostMicros, 'actual cost', true);
          if (item.actualCostMicros > item.maxCostMicros) errors.push('actual cost exceeds reservation: ' + reservationId);
          spent += item.actualCostMicros;
        } else if (item.actualCostMicros != null) errors.push('unsettled reservation cannot contain actual cost: ' + reservationId);
        if (item.usage != null) {
          if (!item.usage || typeof item.usage !== 'object' || Array.isArray(item.usage)) throw new Error('usage must be an object');
          const allowedUsage = ['inputTokens', 'outputTokens', 'cachedInputTokens', 'reasoningTokens'];
          Object.keys(item.usage).forEach(key => {
            if (!allowedUsage.includes(key)) throw new Error('unsupported provider usage field: ' + key);
            money(item.usage[key], 'usage ' + key, true);
          });
        }
        if (item.uncertaintyReason != null && (typeof item.uncertaintyReason !== 'string' || item.uncertaintyReason.length > 240)) throw new Error('uncertainty reason is invalid');
        if (item.releaseReason != null && (typeof item.releaseReason !== 'string' || item.releaseReason.length > 240)) throw new Error('release reason is invalid');
        if (ACTIVE.has(item.status)) reserved += item.maxCostMicros;
      } catch (error) { errors.push('reservation ' + index + ': ' + error.message); }
    });
    if (!Number.isSafeInteger(spent) || !Number.isSafeInteger(reserved)) errors.push('budget totals exceed safe integer precision');
    if (spent + reserved > input.limitMicros) errors.push('spent and reserved budget exceeds the hard limit');
    return { ok: errors.length === 0, errors, spentMicros: spent, reservedMicros: reserved, availableMicros: Math.max(0, input.limitMicros - spent - reserved) };
  }
  function reserve(input, request) {
    const budget = create(input);
    if (!request || typeof request !== 'object' || Array.isArray(request)) throw new Error('reservation request is required');
    const reservationId = text(request.reservationId, 'reservation ID');
    const idempotencyKey = text(request.idempotencyKey, 'reservation idempotency key');
    const providerId = text(request.providerId, 'provider ID');
    const maxCostMicros = money(request.maxCostMicros, 'maximum reservation', false);
    const prior = budget.reservations.find(item => item.idempotencyKey === idempotencyKey);
    if (prior) {
      if (prior.reservationId !== reservationId || prior.providerId !== providerId || prior.maxCostMicros !== maxCostMicros) {
        throw new Error('idempotency key was reused with different reservation details');
      }
      return { budget, reservation: clone(prior), reused: true };
    }
    if (budget.reservations.some(item => item.reservationId === reservationId)) throw new Error('reservation ID already exists');
    const current = validate(budget);
    if (maxCostMicros > current.availableMicros) throw new Error('provider budget hard limit would be exceeded');
    const reservation = { reservationId, idempotencyKey, providerId, maxCostMicros, status: 'reserved', actualCostMicros: null };
    budget.reservations.push(reservation);
    return { budget, reservation: clone(reservation), reused: false };
  }
  function markUncertain(input, reservationId, reason) {
    const budget = create(input);
    const item = budget.reservations.find(value => value.reservationId === text(reservationId, 'reservation ID'));
    if (!item) throw new Error('unknown provider reservation: ' + reservationId);
    if (item.status !== 'reserved') throw new Error('only a reserved request can become uncertain');
    item.status = 'uncertain';
    item.uncertaintyReason = text(reason, 'uncertainty reason').slice(0, 240);
    return budget;
  }
  function settle(input, reservationId, actualCostMicros, usage) {
    const budget = create(input);
    const item = budget.reservations.find(value => value.reservationId === text(reservationId, 'reservation ID'));
    if (!item) throw new Error('unknown provider reservation: ' + reservationId);
    if (!ACTIVE.has(item.status)) throw new Error('only an active reservation can be settled');
    const actual = money(actualCostMicros, 'actual cost', true);
    if (actual > item.maxCostMicros) throw new Error('actual provider cost exceeds its reserved maximum');
    const other = budget.reservations.reduce((sum, value) => {
      if (value !== item && value.status === 'settled') sum.spent += value.actualCostMicros;
      else if (value !== item && ACTIVE.has(value.status)) sum.reserved += value.maxCostMicros;
      return sum;
    }, { spent: 0, reserved: 0 });
    if (other.spent + other.reserved + actual > budget.limitMicros) throw new Error('settlement would exceed provider budget hard limit');
    item.status = 'settled';
    item.actualCostMicros = actual;
    if (usage != null) {
      if (!usage || typeof usage !== 'object' || Array.isArray(usage)) throw new Error('usage must be a structured token-count object');
      const allowed = ['inputTokens', 'outputTokens', 'cachedInputTokens', 'reasoningTokens'];
      Object.keys(usage).forEach(key => { if (!allowed.includes(key)) throw new Error('unsupported provider usage field: ' + key); });
      Object.keys(usage).forEach(key => money(usage[key], 'usage ' + key, true));
      item.usage = clone(usage);
    } else item.usage = null;
    delete item.uncertaintyReason;
    return budget;
  }
  function release(input, reservationId, reason) {
    const budget = create(input);
    const item = budget.reservations.find(value => value.reservationId === text(reservationId, 'reservation ID'));
    if (!item) throw new Error('unknown provider reservation: ' + reservationId);
    if (item.status !== 'reserved') throw new Error('only a definitely unsent reservation can be released');
    item.status = 'released';
    item.releaseReason = text(reason, 'release reason').slice(0, 240);
    return budget;
  }
  const API = { SCHEMA_VERSION, create, validate, totals, reserve, markUncertain, settle, release };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationProviderBudget = API;
})(typeof window !== 'undefined' ? window : this);
