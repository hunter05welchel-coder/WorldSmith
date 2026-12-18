/* Durable orchestration-only provider budget store.
   Reuses the verified two-slot save mechanism; never stores provider credentials. */
(function (root) {
  'use strict';
  const Budget = typeof module !== 'undefined' && module.exports ? require('./provider-budget.js') : root.WorldSimulationProviderBudget;
  const Persistence = typeof module !== 'undefined' && module.exports ? require('./persistence.js') : root.WorldSimulationPersistence;
  function createStore(adapter, options) {
    if (!Budget || !Persistence) throw new Error('provider budget and persistence modules must be loaded');
    const config = options || {};
    const storage = Persistence.createSaveStore(adapter, { prefix: config.prefix || 'worldsmith-provider-budget' });
    function load() {
      const result = storage.load();
      if (!result.ok) return { ok: false, budget: null, generation: 0, recovered: result.recovered };
      const valid = Budget.validate(result.state);
      if (!valid.ok) return { ok: false, budget: null, generation: result.generation, recovered: result.recovered, errors: valid.errors };
      return { ok: true, budget: Budget.create(result.state), generation: result.generation, recovered: result.recovered };
    }
    function save(input) {
      const budget = Budget.create(input);
      return { budget, ...storage.save(budget) };
    }
    function requireBudget() {
      const current = load();
      if (!current.ok) throw new Error('provider budget store is uninitialized or invalid');
      return current.budget;
    }
    function persist(budget) {
      const saved = save(budget);
      return { budget: saved.budget, generation: saved.generation, slot: saved.slot };
    }
    return Object.freeze({
      initialize(period, limitMicros) {
        if (storage.load().ok) throw new Error('provider budget store is already initialized');
        return persist(Budget.create({ period, limitMicros, currency: 'USD', reservations: [] }));
      },
      load,
      save,
      reserve(request) {
        const result = Budget.reserve(requireBudget(), request);
        if (result.reused) return { budget: result.budget, reservation: result.reservation, reused: true, generation: load().generation };
        const saved = persist(result.budget);
        return { budget: saved.budget, reservation: result.reservation, reused: false, generation: saved.generation };
      },
      markUncertain(reservationId, reason) {
        return persist(Budget.markUncertain(requireBudget(), reservationId, reason));
      },
      settle(reservationId, actualCostMicros, usage) {
        return persist(Budget.settle(requireBudget(), reservationId, actualCostMicros, usage));
      },
      release(reservationId, reason) {
        return persist(Budget.release(requireBudget(), reservationId, reason));
      },
      inspect() { return storage.inspect(); }
    });
  }
  const API = { createStore };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationProviderBudgetStore = API;
})(typeof window !== 'undefined' ? window : this);
