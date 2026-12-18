const assert = require('assert');
const Decisions = require('../app/src/main/assets/simulation/decisions.js');
const Persistence = require('../app/src/main/assets/simulation/persistence.js');
const BudgetStore = require('../app/src/main/assets/simulation/provider-budget-store.js');
const ResponseStore = require('../app/src/main/assets/simulation/provider-response-store.js');
const Gateway = require('../app/src/main/assets/simulation/provider-gateway.js');

function createResponseStore(prefix) {
  const files = {};
  return ResponseStore.createStore({
    readFile: name => files[name] || '',
    writeFile: (name, value) => { files[name] = value; return true; }
  }, { prefix });
}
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
  const responses = createResponseStore('gateway-responses');
  const gateway = Gateway.createGateway({ enabled: true, budgetStore: budget, responseStore: responses, maxConcurrency: 2, timeoutMs: 1000 });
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

  const recoveredGateway = Gateway.createGateway({ enabled: true, budgetStore: budget, responseStore: responses });
  const recoveredResult = await recoveredGateway.dispatch(first, route);
  assert.strictEqual(recoveredResult.ok, true);
  assert.strictEqual(recoveredResult.recovered, true, 'normalized provider response replays after gateway restart');
  assert.strictEqual(primaryCalls, 1);
  assert.strictEqual(fallbackCalls, 1);
  const cached = await gateway.dispatch(first, route);
  assert.strictEqual(cached.ok, true);
  assert.strictEqual(primaryCalls, 1);
  assert.strictEqual(fallbackCalls, 1);
  await assert.rejects(() => gateway.dispatch(first, {
    providers: [{ providerId: 'fallback', maxCostMicros: 5_000_000 }]
  }), /different decision or route/);

  const disabled = Gateway.createGateway({ enabled: false, budgetStore: budget, responseStore: responses });
  await assert.rejects(() => disabled.dispatch(first, route), /dispatch is disabled/);

  const incapable = Gateway.createGateway({ enabled: true, budgetStore: budget, responseStore: responses });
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

  const recoveryBudget = createBudgetStore('gateway-journal-recovery-budget');
  recoveryBudget.initialize('2026-12', 10_000);
  const recoveryResponses = createResponseStore('gateway-journal-recovery-responses');
  let failSettlement = true;
  const flakyBudget = {
    load: () => recoveryBudget.load(),
    reserve: request => recoveryBudget.reserve(request),
    markUncertain: (id, reason) => recoveryBudget.markUncertain(id, reason),
    settle: (id, cost, usage) => {
      if (failSettlement) { failSettlement = false; throw new Error('simulated settlement write failure'); }
      return recoveryBudget.settle(id, cost, usage);
    }
  };
  let journalProviderCalls = 0;
  const journalGateway = Gateway.createGateway({ enabled: true, budgetStore: flakyBudget, responseStore: recoveryResponses });
  journalGateway.registerAdapter({
    providerId: 'journal-provider', modelId: 'journal-model', capabilities: ['structured-output'],
    async send(e) {
      journalProviderCalls++;
      return { response: response(e, 'work'), actualCostMicros: 1000, usage: { inputTokens: 1, outputTokens: 1 } };
    }
  });
  const journalEnvelope = envelope('decision-journal', 'person-journal', 3, 'key-journal');
  const journalRoute = { providers: [{ providerId: 'journal-provider', maxCostMicros: 5000 }] };
  const interrupted = await journalGateway.dispatch(journalEnvelope, journalRoute);
  assert.strictEqual(interrupted.ok, false, 'gateway does not return a proposal before budget settlement is durable');
  const journalRecoveryGateway = Gateway.createGateway({ enabled: true, budgetStore: recoveryBudget, responseStore: recoveryResponses });
  const replayedJournal = await journalRecoveryGateway.dispatch(journalEnvelope, journalRoute);
  assert.strictEqual(replayedJournal.ok, true);
  assert.strictEqual(replayedJournal.recovered, true, 'journaled proposal reconciles budget and replays after a crash');
  assert.strictEqual(journalProviderCalls, 1, 'recovery does not repeat a billable provider request');
  assert.strictEqual(recoveryBudget.load().budget.reservations[0].status, 'settled');
  const timeoutBudget = createBudgetStore('gateway-timeout-budget');
  timeoutBudget.initialize('2026-12', 10_000);
  const timeoutResponses = createResponseStore('gateway-timeout-responses');
  const timeoutGateway = Gateway.createGateway({ enabled: true, budgetStore: timeoutBudget, responseStore: timeoutResponses, maxConcurrency: 1, timeoutMs: 10 });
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
  const batchGateway = Gateway.createGateway({ enabled: true, budgetStore: budget, responseStore: responses, maxConcurrency: 2 });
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
