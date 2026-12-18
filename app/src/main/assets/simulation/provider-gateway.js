/* Provider-neutral proposal transport. It never commits world state.
   Production use remains disabled until explicit gateway configuration and real adapters exist. */
(function (root) {
  'use strict';
  const Decisions = typeof module !== 'undefined' && module.exports ? require('./decisions.js') : root.WorldSimulationDecisions;
  const Ledger = typeof module !== 'undefined' && module.exports ? require('./decision-ledger.js') : root.WorldSimulationDecisionLedger;
  const clone = value => value == null ? value : JSON.parse(JSON.stringify(value));
  function text(value, label) {
    if (typeof value !== 'string' || !value.trim()) throw new Error((label || 'value') + ' must be a non-empty string');
    return value.trim();
  }
  function integer(value, label) {
    if (!Number.isSafeInteger(value) || value < 1) throw new Error((label || 'value') + ' must be a positive safe integer');
    return value;
  }
  function createGateway(config) {
    if (!Decisions || !Ledger) throw new Error('decision validation modules must be loaded');
    const options = config || {};
    const maxConcurrency = options.maxConcurrency == null ? 2 : integer(options.maxConcurrency, 'maximum concurrency');
    if (maxConcurrency > 16) throw new Error('maximum concurrency cannot exceed 16');
    const timeoutMs = options.timeoutMs == null ? 30000 : integer(options.timeoutMs, 'provider timeout');
    const budgetStore = options.budgetStore;
    const responseStore = options.responseStore;
    if (!budgetStore || typeof budgetStore.reserve !== 'function' ||
        typeof budgetStore.markUncertain !== 'function' || typeof budgetStore.settle !== 'function' || typeof budgetStore.load !== 'function') {
      throw new Error('a durable provider budget store is required before dispatch');
    }
    if (!responseStore || typeof responseStore.get !== 'function' || typeof responseStore.put !== 'function') {
      throw new Error('a durable normalized response journal is required before dispatch');
    }
    const adapters = new Map();
    const inFlight = new Map();
    const completed = new Map();
    const signatures = new Map();
    let dispatchStarted = false;

    function registerAdapter(adapter) {
      if (dispatchStarted) throw new Error('provider adapters cannot change after dispatch begins');
      if (!adapter || typeof adapter !== 'object' || Array.isArray(adapter)) throw new Error('provider adapter is invalid');
      const providerId = text(adapter.providerId, 'provider ID');
      const modelId = text(adapter.modelId, 'model ID');
      if (!Array.isArray(adapter.capabilities) || adapter.capabilities.some(item => typeof item !== 'string' || !item.trim())) {
        throw new Error('provider adapter must declare capabilities');
      }
      if (typeof adapter.send !== 'function') throw new Error('provider adapter requires a send function');
      if (adapters.has(providerId)) throw new Error('duplicate provider adapter: ' + providerId);
      adapters.set(providerId, Object.freeze({
        providerId, modelId, capabilities: adapter.capabilities.map(item => item.trim()).sort(),
        send: adapter.send
      }));
      return { providerId, modelId, capabilities: adapter.capabilities.slice().sort() };
    }

    function withTimeout(promise, timeoutMs, controller) {
      let timeout;
      const expired = new Promise((resolve, reject) => {
        timeout = setTimeout(() => {
          if (controller) controller.abort();
          const error = new Error('provider request timed out');
          error.code = 'timeout';
          reject(error);
        }, timeoutMs);
      });
      return Promise.race([promise, expired]).finally(() => clearTimeout(timeout));
    }

    async function execute(envelope, route) {
      Ledger.validateEnvelope(envelope);
      if (!route || typeof route !== 'object' || Array.isArray(route) || !Array.isArray(route.providers) || !route.providers.length) {
        throw new Error('an explicit ordered provider route is required');
      }
      if (route.requiredCapabilities != null && !Array.isArray(route.requiredCapabilities)) throw new Error('required capabilities must be an array');
      const required = route.requiredCapabilities || [];
      if (required.some(capability => typeof capability !== 'string' || !capability.trim())) throw new Error('required capability names must be non-empty strings');
      const failures = [];
      const cached = responseStore.get(envelope.idempotencyKey);
      if (cached) {
        if (JSON.stringify(cached.envelope) !== JSON.stringify(envelope)) throw new Error('durable response journal envelope does not match this decision');
        const currentBudget = budgetStore.load();
        if (!currentBudget.ok) throw new Error('provider budget store cannot be recovered');
        const reservation = currentBudget.budget.reservations.find(item => item.reservationId === cached.reservationId);
        if (!reservation) throw new Error('durable response has no matching budget reservation');
        if (reservation.status === 'reserved' || reservation.status === 'uncertain') {
          budgetStore.settle(cached.reservationId, cached.actualCostMicros, cached.usage);
        } else if (reservation.status !== 'settled' || reservation.actualCostMicros !== cached.actualCostMicros) {
          throw new Error('durable response and provider budget settlement disagree');
        }
        return { ok: true, providerId: cached.providerId, modelId: cached.modelId, response: clone(cached.response), failures, recovered: true };
      }
      for (const candidate of route.providers) {
        const providerId = text(candidate && candidate.providerId, 'route provider ID');
        const maxCostMicros = integer(candidate.maxCostMicros, 'provider maximum request cost');
        const adapter = adapters.get(providerId);
        if (!adapter) { failures.push('provider unavailable'); continue; }
        if (required.some(capability => !adapter.capabilities.includes(capability))) {
          failures.push('provider lacks required capability');
          continue;
        }
        const reservationId = 'decision:' + envelope.decisionId + ':' + providerId;
        const reservationKey = envelope.idempotencyKey + ':' + providerId;
        let reservation;
        try {
          const reserved = budgetStore.reserve({
            reservationId, idempotencyKey: reservationKey, providerId, maxCostMicros
          });
          reservation = reserved.reservation;
          if (reserved.reused && reservation.status !== 'reserved') {
            failures.push('prior provider attempt has an unresolved or settled reservation');
            continue;
          }
          budgetStore.markUncertain(reservationId, 'dispatch started; provider outcome requires reconciliation');
          const controller = typeof AbortController === 'function' ? new AbortController() : null;
          const result = await withTimeout(Promise.resolve().then(() => adapter.send(clone(envelope), {
            signal: controller ? controller.signal : null,
            providerId, modelId: adapter.modelId
          })), timeoutMs, controller);
          if (!result || typeof result !== 'object' || Array.isArray(result)) throw new Error('provider adapter returned an invalid result');
          if (!result.response) throw new Error('provider adapter omitted its response');
          const actualCostMicros = result.actualCostMicros;
          if (!Number.isSafeInteger(actualCostMicros) || actualCostMicros < 0) throw new Error('provider usage cost is unavailable');
          const checked = Decisions.validateEnvelopeResponse(envelope, result.response);
          if (!checked.ok) {
            budgetStore.settle(reservationId, actualCostMicros, result.usage || null);
            failures.push('provider response failed proposal validation');
            continue;
          }
          let journaled;
          try {
            journaled = responseStore.put({
              envelope, response: result.response, providerId, modelId: adapter.modelId,
              reservationId, actualCostMicros, usage: result.usage || null
            });
          } catch (error) {
            error.code = 'durable_journal';
            throw error;
          }
          try { budgetStore.settle(reservationId, actualCostMicros, result.usage || null); }
          catch (error) { error.code = 'budget_reconcile'; throw error; }
          return { ok: true, providerId, modelId: adapter.modelId, response: clone(journaled.record.response), failures };
        } catch (error) {
          failures.push(error && error.code === 'timeout' ? 'provider timeout; reservation held for reconciliation' : 'provider attempt failed; reservation held for reconciliation');
          if (error && (error.code === 'durable_journal' || error.code === 'budget_reconcile')) break;
        }
      }
      return { ok: false, decisionId: envelope.decisionId, failures };
    }

    function dispatch(envelope, route) {
      if (options.enabled !== true) return Promise.reject(new Error('provider dispatch is disabled'));
      const key = text(envelope && envelope.idempotencyKey, 'decision idempotency key');
      const signature = JSON.stringify({ envelope, route });
      if (signatures.has(key) && signatures.get(key) !== signature) return Promise.reject(new Error('idempotency key was reused with a different decision or route'));
      if (completed.has(key)) return Promise.resolve(clone(completed.get(key)));
      if (inFlight.has(key)) return inFlight.get(key);
      signatures.set(key, signature);
      dispatchStarted = true;
      const promise = execute(envelope, route).then(result => {
        if (result.ok) completed.set(key, clone(result));
        return result;
      }).finally(() => inFlight.delete(key));
      inFlight.set(key, promise);
      return promise;
    }

    async function dispatchBatch(items) {
      if (!Array.isArray(items)) throw new Error('decision batch must be an array');
      const ordered = Decisions.orderForArbitration(items.map(item => ({
        decisionId: item.envelope.decisionId,
        entityId: item.envelope.entityId,
        worldRevision: item.envelope.worldRevision
      })));
      const byId = new Map(items.map(item => [item.envelope.decisionId, item]));
      const results = new Array(ordered.length);
      let cursor = 0;
      async function worker() {
        while (true) {
          const index = cursor++;
          if (index >= ordered.length) return;
          const item = byId.get(ordered[index].decisionId);
          try { results[index] = await dispatch(item.envelope, item.route); }
          catch (error) { results[index] = { ok: false, decisionId: ordered[index].decisionId, failures: ['dispatch disabled or invalid'] }; }
        }
      }
      await Promise.all(Array.from({ length: Math.min(maxConcurrency, ordered.length) }, worker));
      return results;
    }

    return Object.freeze({
      registerAdapter,
      dispatch,
      dispatchBatch,
      diagnostics() {
        return {
          enabled: options.enabled === true,
          providerIds: Array.from(adapters.keys()).sort(),
          inFlightCount: inFlight.size,
          completedCount: completed.size,
          maxConcurrency,
          timeoutMs
        };
      }
    });
  }
  const API = { createGateway };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationProviderGateway = API;
})(typeof window !== 'undefined' ? window : this);
