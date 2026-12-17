const assert = require('assert');
const ProcessResolvers = require('../app/src/main/assets/simulation/process-resolvers.js');
const Core = require('../app/src/main/assets/simulation/core.js');

function contextFactory(seed) {
  return () => {
    const random = Core.createDeterministicRandom(seed);
    return {
      context: { random: () => random.next(), worldTimeMs: 25 },
      capture: () => ({ randomState: random.snapshot() })
    };
  };
}
const registry = ProcessResolvers.createRegistry([{
  type: 'fixture-deterministic',
  version: '1.0.0',
  sourceReferences: ['tests/process-resolvers.test.js'],
  determinismContract: 'replay-verified-v1',
  resolve(job, context) {
    return { updates: [], events: [], payload: { id: job.id, roll: context.random(), time: context.worldTimeMs } };
  }
}]);
assert.ok(ProcessResolvers.isRegistry(registry));
assert.ok(registry.has('fixture-deterministic'));
assert.deepStrictEqual(registry.descriptor('fixture-deterministic'), {
  type: 'fixture-deterministic', version: '1.0.0',
  sourceReferences: ['tests/process-resolvers.test.js'],
  determinismContract: 'replay-verified-v1'
});
const resolved = ProcessResolvers.resolve(registry,
  { id: 'fixture-1', type: 'fixture-deterministic' }, contextFactory(123));
assert.ok(resolved.transaction.payload.roll >= 0 && resolved.transaction.payload.roll < 1);
const expectedRandom = Core.createDeterministicRandom(123); expectedRandom.next();
assert.strictEqual(resolved.state.randomState, expectedRandom.snapshot(), 'resolver replay captures deterministic random consumption exactly');
assert.throws(() => ProcessResolvers.resolve(registry,
  { id: 'unknown', type: 'not-registered' }, contextFactory(1)), /no registered deterministic resolver/);
assert.throws(() => ProcessResolvers.createRegistry([{
  type: 'missing-provenance', version: '1', sourceReferences: [],
  determinismContract: 'replay-verified-v1', resolve: () => ({})
}]), /source references/);
assert.throws(() => ProcessResolvers.createRegistry([{
  type: 'missing-contract', version: '1', sourceReferences: ['source'],
  resolve: () => ({})
}]), /replay-verified-v1/);
assert.throws(() => ProcessResolvers.createRegistry([
  { type: 'duplicate', version: '1', sourceReferences: ['a'], determinismContract: 'replay-verified-v1', resolve: () => ({}) },
  { type: 'duplicate', version: '1', sourceReferences: ['b'], determinismContract: 'replay-verified-v1', resolve: () => ({}) }
]), /duplicate process resolver/);
let calls = 0;
const nonDeterministic = ProcessResolvers.createRegistry([{
  type: 'fixture-nondeterministic', version: '1', sourceReferences: ['tests'],
  determinismContract: 'replay-verified-v1',
  resolve() { calls++; return { updates: [], events: [], call: calls }; }
}]);
assert.throws(() => ProcessResolvers.resolve(nonDeterministic,
  { id: 'unstable', type: 'fixture-nondeterministic' }, contextFactory(4)), /different transactions/);
const randomDivergence = ProcessResolvers.createRegistry([{
  type: 'fixture-random-divergence', version: '1', sourceReferences: ['tests'],
  determinismContract: 'replay-verified-v1',
  resolve(job, context) { context.random(); return { updates: [], events: [] }; }
}]);
let invocation = 0;
assert.throws(() => ProcessResolvers.resolve(randomDivergence,
  { id: 'unstable-rng', type: 'fixture-random-divergence' }, () => {
    const random = Core.createDeterministicRandom(++invocation);
    return { context: { random: () => random.next() }, capture: () => ({ randomState: random.snapshot() }) };
  }), /different transactions|different deterministic state/);
assert.strictEqual(ProcessResolvers.canResolve(registry), true);

const unsupportedTransaction = ProcessResolvers.createRegistry([{
  type: 'fixture-unsupported-field', version: '1.0.0',
  sourceReferences: ['tests/process-resolvers.test.js'],
  determinismContract: 'replay-verified-v1',
  resolve() { return { updates: [], events: [], executeArbitraryCode: true }; }
}]);
assert.throws(() => ProcessResolvers.resolve(unsupportedTransaction,
  { id: 'unsupported-1', type: 'fixture-unsupported-field' }, contextFactory(1)),
/unsupported field: executeArbitraryCode/);

const malformedTransaction = ProcessResolvers.createRegistry([{
  type: 'fixture-malformed-list', version: '1.0.0',
  sourceReferences: ['tests/process-resolvers.test.js'],
  determinismContract: 'replay-verified-v1',
  resolve() { return { updates: {}, events: [] }; }
}]);
assert.throws(() => ProcessResolvers.resolve(malformedTransaction,
  { id: 'malformed-1', type: 'fixture-malformed-list' }, contextFactory(1)),
/field must be an array: updates/);

const malformedPayload = ProcessResolvers.createRegistry([{
  type: 'fixture-malformed-payload', version: '1.0.0',
  sourceReferences: ['tests/process-resolvers.test.js'],
  determinismContract: 'replay-verified-v1',
  resolve() { return { updates: [], events: [], payload: [] }; }
}]);
assert.throws(() => ProcessResolvers.resolve(malformedPayload,
  { id: 'malformed-payload-1', type: 'fixture-malformed-payload' }, contextFactory(1)),
/payload must be an object/);

console.log('process resolver registry: all checks passed');
