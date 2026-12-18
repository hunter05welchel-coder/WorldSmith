const assert = require('assert');
const Contracts = require('../app/src/main/assets/simulation/deed-contracts.js');
const ProcessResolvers = require('../app/src/main/assets/simulation/process-resolvers.js');

const source = 'world/20_deeds.md#Build-a-Dock';
const valid = {
  schemaVersion: 1,
  deedId: 'deed:build-a-dock',
  sourceReferences: [source],
  actorEligibility: [{ rule: 'Actor is eligible under the cited source rule.', sourceReference: source }],
  prerequisites: [{ rule: 'Required materials and location are present.', sourceReference: source }],
  resourceSettlement: { onComplete: 'commit', onCancel: 'release', onFailure: 'release', sourceReference: source },
  resourceReservations: [{ resource: 'crowns', amount: 200, unit: 'crowns', payer: 'declared-builder', sourceReference: source }],
  duration: { minimumMs: 1000, maximumMs: 2000, sourceReference: source },
  interruption: { policy: 'pause', sourceReference: source },
  failureModes: [{ condition: 'A defined hazard occurs.', outcome: 'Apply only the cited outcome.', sourceReference: source }],
  effects: [{ operation: 'emit-event', target: 'dock-construction', value: { status: 'started' }, sourceReference: source }],
  atomicity: {
    boundary: 'single-transaction',
    rollbackComplete: true,
    rollbackOperations: [{ operation: 'release-reservation', target: 'reservation', sourceReference: source }]
  },
  resolver: { type: 'deed:build-a-dock', version: '1.0.0', sourceReferences: [source] }
};
const accepted = Contracts.validate(valid);
assert.strictEqual(accepted.valid, true, accepted.issues.join('; '));
assert.strictEqual(accepted.executable, false, 'contract validation alone never grants execution permission');
const registry = ProcessResolvers.createRegistry([{
  type: valid.resolver.type, version: valid.resolver.version,
  sourceReferences: valid.resolver.sourceReferences,
  determinismContract: 'replay-verified-v1',
  resolve() { return { events: [] }; }
}]);
const authorization = Contracts.authorize({ id: valid.deedId }, valid, registry);
assert.strictEqual(authorization.authorized, true, 'a valid contract binds only to its exact registered resolver version and provenance');
const wrongVersionRegistry = ProcessResolvers.createRegistry([{
  type: valid.resolver.type, version: '2.0.0',
  sourceReferences: valid.resolver.sourceReferences,
  determinismContract: 'replay-verified-v1', resolve() { return { events: [] }; }
}]);
assert.strictEqual(Contracts.authorize({ id: valid.deedId }, valid, wrongVersionRegistry).authorized, false,
  'a resolver version mismatch blocks execution authorization');
const wrongSourceRegistry = ProcessResolvers.createRegistry([{
  type: valid.resolver.type, version: valid.resolver.version,
  sourceReferences: ['unrelated/source.md'],
  determinismContract: 'replay-verified-v1', resolve() { return { events: [] }; }
}]);
assert.strictEqual(Contracts.authorize({ id: valid.deedId }, valid, wrongSourceRegistry).authorized, false,
  'a resolver provenance mismatch blocks execution authorization');


const noCosts = JSON.parse(JSON.stringify(valid));
delete noCosts.resourceReservations;
assert.ok(Contracts.validate(noCosts).issues.some(issue => issue.includes('resourceReservations')));
const vagueDuration = JSON.parse(JSON.stringify(valid));
vagueDuration.duration.maximumMs = 'weeks-to-months';
assert.ok(Contracts.validate(vagueDuration).issues.some(issue => issue.includes('duration')));
const missingRollback = JSON.parse(JSON.stringify(valid));
missingRollback.atomicity.rollbackComplete = false;
assert.ok(Contracts.validate(missingRollback).issues.some(issue => issue.includes('rollback')));
const ungrounded = JSON.parse(JSON.stringify(valid));
ungrounded.effects[0].sourceReference = '';
assert.ok(Contracts.validate(ungrounded).issues.some(issue => issue.includes('effects[0]')));
const arbitraryCode = JSON.parse(JSON.stringify(valid));
arbitraryCode.execute = 'run arbitrary code';
assert.ok(Contracts.validate(arbitraryCode).issues.some(issue => issue.includes('unsupported contract field')));

const deed = { id: 'deed:build-a-dock' };
assert.strictEqual(Contracts.readiness(deed, null).status, 'blocked');
assert.strictEqual(Contracts.readiness(deed, valid).status, 'contract-validated-awaiting-runtime-authorization');
const mismatched = JSON.parse(JSON.stringify(valid));
mismatched.deedId = 'deed:other';
assert.strictEqual(Contracts.readiness(deed, mismatched).status, 'blocked');
assert.strictEqual(Contracts.readiness(deed, mismatched).executable, false);

console.log('Deed execution contracts: all checks passed');
