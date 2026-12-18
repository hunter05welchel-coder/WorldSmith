const assert = require('assert');
const Decisions = require('../app/src/main/assets/simulation/decisions.js');
const Persistence = require('../app/src/main/assets/simulation/persistence.js');
const BudgetStore = require('../app/src/main/assets/simulation/provider-budget-store.js');
const Gateway = require('../app/src/main/assets/simulation/provider-gateway.js');

function createBudgetStore(prefix) {
  const files = {};
  return BudgetStore.createStore({
    readFile: name => files[name] || '',
    writeFile: (name, value) => { files[name] = value; return true; }
  }, { prefix });
}
function envelope(decisionId, entityId, worldRevision, key) {
  return Decisions.createEnvelope({
    decisionId, entityId, worldRevision, mindRevision: 0,
    contextSchemaVersion: 'mind-context-v1', providerConfigVersion: 'provider-config-v1',
    idempotencyKey: key,
    context: {
      entity: { id: 'self', memories: [], knowledge: [] },
      situation: { eligibleActions: [{ id: 'work', type: 'work', targetIds: ['self'], requiresTarget: true, parameterRules: {} }] }
    }
  });
}
function response(e, actionId) {
  return {
    decisionId: e.decisionId, entityId: e.entityId, worldRevision: e.worldRevision,
    mindRevision: e.mindRevision, contextSchemaVersion: e.contextSchemaVersion,
    providerConfigVersion: e.providerConfigVersion, idempotencyKey: e.idempotencyKey,
    proposal: { intention: 'perform work', action: { id: actionId, targetId: 'self' } }
  };
}
(async () => {
  const budget = createBudgetStore('gateway-budget');
  budget.initialize('2026-12', 50_000_000);
  const gateway = Gateway.createGateway({ enabled: true, budgetStore: budget, maxConcurrency: 2, timeoutMs: 1000 });
  let primaryCalls = 0, fallbackCalls = 0;
  gateway.registerAdapter({
    providerId: 'primary', modelId: 'reasoner-a', capabilities: ['structured-output'],
    async send(e) {
      primaryCalls++;
      return { response: response(e, 'not-eligible'), actualCostMicros: 2_000_000, usage: { inputTokens: 500, outputTokens: 100 } };
    }
  });
  gateway.registerAdapter({
    providerId: 'fallback', modelId: 'reasoner-b', capabilities: ['structured-output'],
    async send(e) {
      fallbackCalls++;
      return { response: response(e, 'work'), actualCostMicros: 3_000_000, usage: { inputTokens: 400, outputTokens: 80 } };
    }
  });
  const first = envelope('decision-1', 'person-1', 4, 'key-1');
  const route = {
    requiredCapabilities: ['structured-output'],
    providers: [
      { providerId: 'primary', maxCostMicros: 5_000_000 },
      { providerId: 'fallback', maxCostMicros: 5_000_000 }
    ]
  };
  const result = await gateway.dispatch(first, route);
  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.providerId, 'fallback');
  assert.strictEqual(result.response.proposal.action.id, 'work');
  assert.strictEqual(Object.prototype.hasOwnProperty.call(result, 'rawResponse'), false);
  assert.strictEqual(primaryCalls, 1);
  assert.strictEqual(fallbackCalls, 1);
  assert.strictEqual(budget.load().budget.reservations.length, 2);
  assert.strictEqual(budget.load().budget.reservations.every(item => item.status === 'settled'), true);
  assert.strictEqual(budget.load().budget.reservations.reduce((sum, item) => sum + item.actualCostMicros, 0), 5_000_000);

  const cached = await gateway.dispatch(first, route);
  assert.strictEqual(cached.ok, true);
  assert.strictEqual(primaryCalls, 1);
  assert.strictEqual(fallbackCalls, 1);
  await assert.rejects(() => gateway.dispatch(first, {
    providers: [{ providerId: 'fallback', maxCostMicros: 5_000_000 }]
  }), /different decision or route/);

  const disabled = Gateway.createGateway({ enabled: false, budgetStore: budget });
  await assert.rejects(() => disabled.dispatch(first, route), /dispatch is disabled/);

  const incapable = Gateway.createGateway({ enabled: true, budgetStore: budget });
  incapable.registerAdapter({
    providerId: 'text-only', modelId: 'text-a', capabilities: ['plain-text'],
    async send(e) { return { response: response(e, 'work'), actualCostMicros: 1, usage: {} }; }
  });
  const noCapability = await incapable.dispatch(envelope('decision-2', 'person-2', 4, 'key-2'), {
    requiredCapabilities: ['structured-output'],
    providers: [{ providerId: 'text-only', maxCostMicros: 1000 }]
  });
  assert.strictEqual(noCapability.ok, false);
  assert.strictEqual(budget.load().budget.reservations.length, 2);

  const timeoutBudget = createBudgetStore('gateway-timeout-budget');
  timeoutBudget.initialize('2026-12', 10_000);
  const timeoutGateway = Gateway.createGateway({ enabled: true, budgetStore: timeoutBudget, maxConcurrency: 1, timeoutMs: 10 });
  timeoutGateway.registerAdapter({
    providerId: 'slow', modelId: 'slow-model', capabilities: ['structured-output'],
    send() { return new Promise(() => {}); }
  });
  timeoutGateway.registerAdapter({
    providerId: 'recovery', modelId: 'recovery-model', capabilities: ['structured-output'],
    async send(e) { return { response: response(e, 'work'), actualCostMicros: 1000, usage: { inputTokens: 1, outputTokens: 1 } }; }
  });
  const timeoutResult = await timeoutGateway.dispatch(envelope('decision-timeout', 'person-timeout', 2, 'key-timeout'), {
    providers: [
      { providerId: 'slow', maxCostMicros: 5000 },
      { providerId: 'recovery', maxCostMicros: 5000 }
    ]
  });
  assert.strictEqual(timeoutResult.ok, true);
  assert.strictEqual(timeoutResult.providerId, 'recovery');
  const timeoutTotals = require('../app/src/main/assets/simulation/provider-budget.js').totals(timeoutBudget.load().budget);
  assert.strictEqual(timeoutTotals.reservedMicros, 5000, 'unknown timeout charge remains reserved rather than being released');
  assert.strictEqual(timeoutTotals.spentMicros, 1000, 'successful failover usage is reconciled');
  const batchGateway = Gateway.createGateway({ enabled: true, budgetStore: budget, maxConcurrency: 2 });
  let concurrent = 0, peak = 0;
  batchGateway.registerAdapter({
    providerId: 'batch', modelId: 'batch-model', capabilities: ['structured-output'],
    async send(e) {
      concurrent++; peak = Math.max(peak, concurrent);
      await new Promise(resolve => setTimeout(resolve, 10));
      concurrent--;
      return { response: response(e, 'work'), actualCostMicros: 1000, usage: { inputTokens: 1, outputTokens: 1 } };
    }
  });
  const batch = await batchGateway.dispatchBatch([
    { envelope: envelope('decision-z', 'person-z', 4, 'key-z'), route: { providers: [{ providerId: 'batch', maxCostMicros: 2000 }] } },
    { envelope: envelope('decision-a', 'person-a', 4, 'key-a'), route: { providers: [{ providerId: 'batch', maxCostMicros: 2000 }] } }
  ]);
  assert.deepStrictEqual(batch.map(item => item.response.decisionId), ['decision-a', 'decision-z']);
  assert.strictEqual(peak <= 2, true);
  assert.strictEqual(batch.every(item => item.ok), true);
  console.log('provider gateway: all checks passed');
})().catch(error => { console.error(error); process.exitCode = 1; });
