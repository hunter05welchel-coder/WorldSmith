// Full save snapshot validation binds persistent minds to stable world entities.
const assert = require('assert');
const Core = require('../app/src/main/assets/simulation/core.js');
const Persistence = require('../app/src/main/assets/simulation/persistence.js');
const Snapshots = require('../app/src/main/assets/simulation/snapshot.js');
const DecisionLedger = require('../app/src/main/assets/simulation/decision-ledger.js');
const ResourceLedger = require('../app/src/main/assets/simulation/resource-ledger.js');
let checks = 0;
function ok(value, message) { assert.ok(value, message); checks++; }

const input = {
  worldId: 'marrow-snapshot-test',
  canonRevision: 'canon-test',
  engineVersion: '0.1.0',
  clock: { elapsedMs: 500, fractionalMs: 0.25, running: false },
  randomState: 12345,
  lastEventSequence: 1,
  entities: [{ id: 'miller-001', type: 'person', location: 'Frosthold' }],
  relationships: [],
  processes: [],
  journal: [{ id: 'marrow-snapshot-test:1', sequence: 1, worldTimeMs: 400 }],
  mindBibles: [{
    entityId: 'miller-001',
    cognitionMode: 'mortal',
    identity: { name: 'Miller' },
    memories: [{ id: 'm1', eventId: 'marrow-snapshot-test:1', worldTimeMs: 400, source: 'direct-experience', content: 'The mill wheel stopped.' }]
  }]
};
const snapshot = Snapshots.createSnapshot(input);
ok(snapshot.format === Core.SAVE_FORMAT && snapshot.worldElapsedMs === 500, 'snapshot maps frozen clock into the canonical save envelope');
ok(snapshot.decisionLedger && snapshot.decisionLedger.schemaVersion === DecisionLedger.SCHEMA_VERSION, 'new snapshots initialize a validated empty decision ledger');
ok(snapshot.resourceLedger && snapshot.resourceLedger.schemaVersion === 1, 'new snapshots initialize a validated empty resource ledger');
ok(Snapshots.validateSnapshot(snapshot).ok, 'complete snapshot validates');
const pendingSkipSnapshot = Object.assign({}, snapshot, {
  pendingSkip: { targetWorldTimeMs: 600, startedAtMs: 500, processedCount: 4, batchCount: 2 }
});
ok(Snapshots.validateSnapshot(pendingSkipSnapshot).ok, 'snapshot validates a durable in-progress skip cursor');
const invalidPendingSkip = Object.assign({}, pendingSkipSnapshot, {
  pendingSkip: { targetWorldTimeMs: 400, startedAtMs: 500, processedCount: 4, batchCount: 2 }
});
ok(!Snapshots.validateSnapshot(invalidPendingSkip).ok, 'snapshot rejects a skip target earlier than committed world time');
ok(snapshot.mindBibles[0].entityId === snapshot.entities[0].id, 'Mind Bible remains bound to its stable world entity');

const lifecycleFixture = { schemaVersion: 1, executionId: 'snapshot-exec', deedId: 'deed-fixture', status: 'ready', revision: 0 }; 
const deedSnapshot = Object.assign({}, snapshot, { deedExecutions: [lifecycleFixture] });
ok(Snapshots.validateSnapshot(deedSnapshot).ok, 'snapshot accepts a well-formed persisted Deed lifecycle record');
ok(!Snapshots.validateSnapshot(Object.assign({}, snapshot, { deedExecutions: [lifecycleFixture, lifecycleFixture] })).ok, 'snapshot rejects duplicate Deed execution identities');

const resourceLedger = ResourceLedger.transact(snapshot.resourceLedger, { transactionId: 'snapshot-open-account', expectedRevision: 0, action: 'open-account', account: { id: 'snapshot-account', owner: 'test-owner', resource: 'grain', unit: 'sacks', balance: 7, sourceReference: 'tests/snapshot.test.js#fixture' } }).ledger;
const resourceSnapshot = Object.assign({}, snapshot, { resourceLedger });
ok(Snapshots.validateSnapshot(resourceSnapshot).ok, 'snapshot validates explicitly sourced resource accounts');

const pendingEnvelope = { schemaVersion: 1, decisionId: 'decision-1', entityId: 'miller-001', worldRevision: 0, mindRevision: 0, contextSchemaVersion: 'mind-context-v1', providerConfigVersion: 'provider-config-v1', idempotencyKey: 'idem-1', context: { entity: { id: 'self', memories: [] }, situation: { eligibleActions: [] } } };
const ledgerSnapshot = Object.assign({}, snapshot, { decisionLedger: DecisionLedger.issue(null, pendingEnvelope) });
ok(Snapshots.validateSnapshot(ledgerSnapshot).ok, 'snapshot accepts a valid pending decision ledger');
const corruptLedgerSnapshot = Object.assign({}, ledgerSnapshot, { decisionLedger: { schemaVersion: 1, entries: [{ envelope: pendingEnvelope, status: 'accepted', response: null }] } });
ok(!Snapshots.validateSnapshot(corruptLedgerSnapshot).ok, 'snapshot rejects a completed decision without a response record');
const duplicateMind = Object.assign({}, snapshot, { mindBibles: [snapshot.mindBibles[0], snapshot.mindBibles[0]] });
ok(!Snapshots.validateSnapshot(duplicateMind).ok, 'duplicate minds for one entity are rejected');
const orphanMind = Object.assign({}, snapshot, { mindBibles: [Object.assign({}, snapshot.mindBibles[0], { entityId: 'missing-entity' })] });
ok(!Snapshots.validateSnapshot(orphanMind).ok, 'orphan Mind Bibles are rejected');
const malformed = Object.assign({}, snapshot, { worldFractionalMs: 1 });
ok(!Snapshots.validateSnapshot(malformed).ok, 'invalid clock remainder rejects the entire snapshot');
assert.throws(() => Snapshots.createSnapshot(Object.assign({}, input, { clock: { elapsedMs: 500, fractionalMs: 0, running: true } })), /frozen clock/); checks++;

const files = Object.create(null);
const store = Persistence.createSaveStore({
  readFile(name) { return files[name] || ''; },
  writeFile(name, value) { files[name] = value; return true; }
}, { prefix: 'snapshot-test' });
const saved = Snapshots.saveSnapshot(store, snapshot);
ok(saved.generation === 1, 'validated world and mind snapshot is committed through the durable save store');
const restored = Snapshots.loadSnapshot(store);
ok(restored.ok && restored.state.mindBibles[0].memories[0].content === 'The mill wheel stopped.', 'save and restore preserve mind continuity with the world state');
const ledgerSaved = Snapshots.saveSnapshot(store, ledgerSnapshot);
const ledgerRestored = Snapshots.loadSnapshot(store);
ok(ledgerSaved.generation === 2 && ledgerRestored.ok && ledgerRestored.state.decisionLedger.entries[0].status === 'pending', 'save and restore preserve pending decision envelopes in the durable ledger');
const resourceSaved = Snapshots.saveSnapshot(store, resourceSnapshot);
const resourceRestored = Snapshots.loadSnapshot(store);
ok(resourceSaved.generation === 3 && resourceRestored.ok && resourceRestored.state.resourceLedger.accounts[0].balance === 7, 'resource accounts survive durable snapshot recovery');


assert.throws(() => Snapshots.saveSnapshot(store, orphanMind), /refusing to save invalid snapshot/); checks++;
console.log('simulation snapshots: ' + checks + ' checks passed');
