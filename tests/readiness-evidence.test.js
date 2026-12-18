const assert = require('assert');
const Readiness = require('../app/src/main/assets/simulation/readiness-evidence.js');
assert.strictEqual(Readiness.REQUIRED.length, 23);
const audit = Readiness.audit();
assert.strictEqual(audit.ready, false, 'the current project has no complete production readiness verifiers');
assert.deepStrictEqual(audit.missing, Readiness.REQUIRED, 'every unverified production gate remains closed');
assert.strictEqual(Readiness.validateEvidence('worldRules', 'verified-by-someone').ok, false,
  'arbitrary strings are not readiness evidence');
assert.strictEqual(Readiness.validateEvidence('worldRules', { schemaVersion: 1, component: 'worldRules', passed: true }).ok, false,
  'a hand-written success object is not readiness evidence');
const evidence = Readiness.createTestEvidence('worldRules');
assert.strictEqual(Readiness.validateEvidence('worldRules', evidence).ok, true,
  'Node-only test fixtures can exercise runtime approval paths without entering the app build');
assert.strictEqual(Readiness.validateEvidence('deedResolvers', evidence).ok, false,
  'evidence is bound to one exact component');
assert.throws(() => Readiness.createTestEvidence('unknown'), /unknown readiness component/);
console.log('readiness evidence verifier: all checks passed');
