const assert = require('assert');
const Decisions = require('../app/src/main/assets/simulation/decisions.js');
const Persistence = require('../app/src/main/assets/simulation/persistence.js');
const ResponseStore = require('../app/src/main/assets/simulation/provider-response-store.js');
function makeEnvelope() {
  return Decisions.createEnvelope({
    decisionId: 'response-1', entityId: 'person-1', worldRevision: 2, mindRevision: 1,
    contextSchemaVersion: 'mind-context-v1', providerConfigVersion: 'provider-config-v1',
    idempotencyKey: 'response-key-1',
    context: { entity: { id: 'self', memories: [] }, situation: {
      eligibleActions: [{ id: 'work', type: 'work', targetIds: ['self'], requiresTarget: true, parameterRules: {} }]
    } }
  });
}
function response(e) {
  return {
    decisionId: e.decisionId, entityId: e.entityId, worldRevision: e.worldRevision,
    mindRevision: e.mindRevision, contextSchemaVersion: e.contextSchemaVersion,
    providerConfigVersion: e.providerConfigVersion, idempotencyKey: e.idempotencyKey,
    proposal: { intention: 'work', action: { id: 'work', targetId: 'self' } }
  };
}
const files = {};
const adapter = { readFile: name => files[name] || '', writeFile: (name, value) => { files[name] = value; return true; } };
const store = ResponseStore.createStore(adapter, { prefix: 'response-journal-test' });
const envelope = makeEnvelope();
const record = {
  envelope, response: response(envelope), providerId: 'provider-a', modelId: 'model-a',
  reservationId: 'reservation-1', actualCostMicros: 1000, usage: { inputTokens: 20, outputTokens: 10 }
};
const put = store.put(record);
assert.strictEqual(put.reused, false);
assert.strictEqual(put.generation, 1);
const recovered = ResponseStore.createStore(adapter, { prefix: 'response-journal-test' }).get(envelope.idempotencyKey);
assert.strictEqual(recovered.response.proposal.action.id, 'work');
assert.strictEqual(recovered.actualCostMicros, 1000);
assert.strictEqual(Object.prototype.hasOwnProperty.call(recovered, 'rawResponse'), false);
assert.strictEqual(store.put(record).reused, true);
assert.throws(() => store.put(Object.assign({}, record, { actualCostMicros: 2000 })), /idempotency key collision/);
assert.throws(() => store.put(Object.assign({}, record, { usage: { rawResponse: 'secret' }, idempotencyKey: 'ignored' })), /unsupported provider usage field/);
assert.strictEqual(store.load().state.records.length, 1);
console.log('provider response journal: all checks passed');
