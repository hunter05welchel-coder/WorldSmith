const assert = require('assert');
const Ledger = require('../app/src/main/assets/simulation/decision-ledger.js');

const envelope = (decisionId, key) => ({
  schemaVersion: 1, decisionId, entityId: 'person-1', worldRevision: 7, mindRevision: 3,
  contextSchemaVersion: 'mind-context-v1', providerConfigVersion: 'provider-config-v1',
  idempotencyKey: key, context: { entity: { id: 'self', memories: [] }, situation: { eligibleActions: [] } }
});
assert.throws(() => Ledger.createLedger({ entries: {} }), /entries must be an array/);
let ledger = Ledger.createLedger();
ledger = Ledger.issue(ledger, envelope('d-1', 'key-1'));
assert.strictEqual(Ledger.pending(ledger).length, 1);
assert.strictEqual(Ledger.validateLedger(ledger).ok, true);
assert.throws(() => Ledger.issue(ledger, envelope('d-1', 'key-2')), /decision ID already exists/);
assert.throws(() => Ledger.issue(ledger, envelope('d-2', 'key-1')), /idempotency key already exists/);
assert.throws(() => Ledger.settle(ledger, 'd-1', 'accepted', []), /must be an object/);
ledger = Ledger.settle(ledger, 'd-1', 'accepted', { provider: 'fixture', resultHash: 'sha256:fixture' });
assert.strictEqual(Ledger.pending(ledger).length, 0);
assert.strictEqual(ledger.entries[0].status, 'accepted');
assert.throws(() => Ledger.settle(ledger, 'd-1', 'accepted', { provider: 'fixture' }), /already settled/);
assert.strictEqual(Ledger.validateLedger(ledger).ok, true);

let expired = Ledger.issue(null, envelope('d-2', 'key-2'));
expired = Ledger.expire(expired, 'd-2');
assert.strictEqual(expired.entries[0].status, 'expired');
assert.throws(() => Ledger.expire(expired, 'd-2'), /only pending decisions can expire/);

const duplicate = {
  schemaVersion: 1,
  entries: [
    { envelope: envelope('d-3', 'same-key'), status: 'pending', response: null },
    { envelope: envelope('d-4', 'same-key'), status: 'pending', response: null }
  ]
};
assert.strictEqual(Ledger.validateLedger(duplicate).ok, false);
const invalidBoundary = envelope('d-5', 'key-5');
invalidBoundary.context.entity.id = 'person-1';
assert.strictEqual(Ledger.validateLedger({
  schemaVersion: 1, entries: [{ envelope: invalidBoundary, status: 'pending', response: null }]
}).ok, false);
console.log('durable decision ledger: all checks passed');
