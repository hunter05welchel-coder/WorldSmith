const assert = require('assert');
const Contracts = require('../app/src/main/assets/simulation/deed-contracts.js');
const ProcessResolvers = require('../app/src/main/assets/simulation/process-resolvers.js');
const Lifecycle = require('../app/src/main/assets/simulation/deed-lifecycle.js');
const source = 'tests/deed-lifecycle.test.js#contract-fixture';
const contract = {
  schemaVersion: 1, deedId: 'deed:lifecycle-fixture', sourceReferences: [source],
  actorEligibility: [{ rule: 'fixture eligibility', sourceReference: source }],
  prerequisites: [], resourceReservations: [],
  resourceSettlement: { onComplete: 'none', onCancel: 'none', onFailure: 'none', sourceReference: source },
  duration: { minimumMs: 10, maximumMs: 100, sourceReference: source },
  interruption: { policy: 'pause', sourceReference: source },
  failureModes: [{ condition: 'fixture failure', outcome: 'fail safely', sourceReference: source }],
  effects: [{ operation: 'emit-event', target: 'fixture', value: {}, sourceReference: source }],
  atomicity: { boundary: 'single-transaction', rollbackComplete: true,
    rollbackOperations: [{ operation: 'undo-fixture', target: 'fixture', sourceReference: source }] },
  resolver: { type: 'fixture-deed', version: '1.0.0', sourceReferences: [source] }
};
const registry = ProcessResolvers.createRegistry([{
  type: 'fixture-deed', version: '1.0.0', sourceReferences: [source],
  determinismContract: 'replay-verified-v1', resolve() { return { events: [] }; }
}]);
const auth = Contracts.authorize({ id: contract.deedId }, contract, registry);
assert.strictEqual(auth.authorized, true);
let state = Lifecycle.create({ deedId: contract.deedId, executionId: 'exec:1', authorization: auth, createdAtMs: 0 });
assert.strictEqual(state.status, 'ready');
state = Lifecycle.transition(state, { action: 'start', worldTimeMs: 10, expectedRevision: 0 });
state = Lifecycle.transition(state, { action: 'pause', worldTimeMs: 20, expectedRevision: 1 });
state = Lifecycle.transition(state, { action: 'resume', worldTimeMs: 30, expectedRevision: 2 });
assert.strictEqual(state.accumulatedPauseMs, 10);
assert.throws(() => Lifecycle.transition(state, { action: 'complete', worldTimeMs: 29, expectedRevision: 3 }), /minimum duration/);
state = Lifecycle.transition(state, { action: 'complete', worldTimeMs: 50, expectedRevision: 3 });
assert.strictEqual(state.status, 'completed');
assert.throws(() => Lifecycle.transition(state, { action: 'cancel', worldTimeMs: 51, expectedRevision: 4 }), /terminal/);
const cancelContract = JSON.parse(JSON.stringify(contract));
cancelContract.interruption.policy = 'cancel';
const cancelAuth = Contracts.authorize({ id: cancelContract.deedId }, cancelContract, registry);
let cancelState = Lifecycle.create({ deedId: cancelContract.deedId, executionId: 'exec:2', authorization: cancelAuth, createdAtMs: 0 });
cancelState = Lifecycle.transition(cancelState, { action: 'start', worldTimeMs: 1, expectedRevision: 0 });
assert.throws(() => Lifecycle.transition(cancelState, { action: 'pause', worldTimeMs: 2, expectedRevision: 1 }), /does not permit pausing/);
cancelState = Lifecycle.transition(cancelState, { action: 'cancel', worldTimeMs: 2, expectedRevision: 1 });
assert.strictEqual(cancelState.status, 'cancelled');
assert.throws(() => Lifecycle.transition(cancelState, { action: 'start', worldTimeMs: 3, expectedRevision: 2 }), /terminal/);
assert.throws(() => Lifecycle.transition(state, { action: 'cancel', worldTimeMs: 60, expectedRevision: 2 }), /revision conflict/);
console.log('Deed lifecycle: all checks passed');
