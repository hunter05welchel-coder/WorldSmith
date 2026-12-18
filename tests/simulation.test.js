// Deterministic tests for the isolated Marrow simulation primitives.
const assert = require('assert');
const Core = require('../app/src/main/assets/simulation/core.js');
let checks = 0;
const ok = (condition, message) => { assert.ok(condition, message); checks++; };

ok(Core.DAY_HOURS === 26 && Core.YEAR_DAYS === 388, 'clock constants match Marrow calendar');
ok(Core.DAY_MS === 26 * 60 * 60 * 1000, 'one Marrow day is 26 real-time hours');

const clock = Core.createWorldClock();
clock.resume(100);
ok(clock.advanceTo(1100) === 1000, 'foreground time advances 1:1');
ok(clock.suspend(1600) === 1500, 'suspension commits elapsed foreground time');
ok(!clock.isActive(), 'suspended clock is inactive');
assert.throws(() => clock.advanceTo(1700), /not active/); checks++;
clock.resume(100000);
ok(clock.advanceTo(100010) === 1510, 'reopening does not count time spent away');
ok(clock.suspend(100010) === 1510, 'suspending without elapsed time is stable');
ok(clock.advanceSkip(Core.DAY_MS) === 1510 + Core.DAY_MS, 'skip advances a full 26-hour day while suspended');
ok(clock.snapshot().running === false, 'suspended clock can be saved');
clock.resume(200000);
const liveCheckpoint = clock.checkpoint();
ok(liveCheckpoint.running === false && liveCheckpoint.elapsedMs === clock.elapsedMs() && clock.isActive(), 'active clock checkpoint captures the last committed position without pausing or advancing time');
assert.throws(() => clock.snapshot(), /suspend/); // ordinary snapshots still require an explicitly suspended clock
assert.throws(() => clock.advanceSkip(1000), /suspended clock/); checks++;
assert.throws(() => clock.advanceTo(199999), /backwards/); checks++;
clock.suspend(200000);
ok(clock.snapshot().running === false, 'save snapshot records a frozen clock after suspension');
assert.throws(() => Core.createWorldClock(-1), /non-negative/); checks++;

const fractionalClock = Core.createWorldClock();
fractionalClock.resume(0);
ok(fractionalClock.advanceTo(16.67) === 16, 'clock retains the whole-millisecond portion of fractional frames');
ok(fractionalClock.advanceTo(33.34) === 33, 'fractional frame time accumulates instead of being discarded');
fractionalClock.suspend(33.34);
const fractionalSave = fractionalClock.snapshot();
const restoredFractionalClock = Core.createWorldClock(fractionalSave.elapsedMs, fractionalSave.fractionalMs);
restoredFractionalClock.resume(100);
ok(restoredFractionalClock.advanceTo(100.67) === 34, 'fractional clock remainder survives save and restore');
restoredFractionalClock.suspend(100.67);
assert.throws(() => Core.createWorldClock(0, 1), /between zero and one/); checks++;

const boundedClock = Core.createWorldClock();
boundedClock.resume(1000);
ok(boundedClock.projectedElapsedMs(1010) === 10, 'bounded clock exposes projected elapsed world time without committing it');
const boundedFirst = boundedClock.advanceToBounded(1010, 4);
ok(boundedFirst.elapsedMs === 4 && boundedFirst.monotonicMs === 1004 && boundedFirst.projectedElapsedMs === 10,
  'bounded clock commits only the requested world-time prefix and retains elapsed monotonic backlog');
ok(boundedClock.projectedElapsedMs(1010) === 10, 'uncommitted monotonic time remains available to the next process batch');
const boundedSecond = boundedClock.advanceToBounded(1010, 10);
ok(boundedSecond.elapsedMs === 10 && boundedSecond.monotonicMs === 1010, 'bounded clock catches up exactly when the backlog limit is removed');
boundedClock.suspend(1010);

const previewClock = Core.createWorldClock();
previewClock.resume(500);
const preview = previewClock.previewAdvanceToBounded(510, 4);
ok(preview.elapsedMs === 4 && preview.monotonicMs === 504 && preview.fractionalMs === 0,
  'bounded clock preview calculates the exact commit point without mutating the clock');
ok(previewClock.elapsedMs() === 0 && previewClock.projectedElapsedMs(510) === 10,
  'preview leaves elapsed time and the outstanding monotonic backlog untouched');
const previewCommit = previewClock.advanceToBounded(510, 4);
ok(previewCommit.elapsedMs === preview.elapsedMs && previewCommit.monotonicMs === preview.monotonicMs &&
  previewCommit.fractionalMs === preview.fractionalMs,
  'bounded clock commit exactly matches its prior non-mutating preview');
previewClock.suspend(510);

const scheduler = Core.createScheduler();
scheduler.schedule({ id: 'late', type: 'routine', dueAtMs: 20 });
scheduler.schedule({ id: 'second', type: 'decision', dueAtMs: 10, priority: 2 });
scheduler.schedule({ id: 'first', type: 'decision', dueAtMs: 10, priority: 2 });
scheduler.schedule({ id: 'low', type: 'routine', dueAtMs: 10, priority: 0 });
const due = scheduler.takeDue(10);
ok(due.map(j => j.id).join(',') === 'second,first,low', 'scheduler orders by time, priority, then stable insertion');
ok(scheduler.pending().length === 1 && scheduler.pending()[0].id === 'late', 'scheduler preserves future work');
ok(scheduler.cancel('late') && scheduler.pending().length === 0, 'scheduler can cancel pending work');
assert.throws(() => scheduler.schedule({ id: 'bad', type: 'x', dueAtMs: -1 }), /non-negative/); checks++;

const journal = Core.createEventJournal('marrow-test');
const born = journal.append({ type: 'birth', worldTimeMs: 5, targetIds: ['person-1'], payload: { name: 'Test' } });
const learned = journal.append({ type: 'message-learned', worldTimeMs: 8, actorIds: ['person-2'], causeIds: [born.id], recordClass: 'report' });
ok(born.id === 'marrow-test:1' && learned.sequence === 2, 'journal assigns stable ordered event identities');
ok(learned.causeIds[0] === born.id && learned.recordClass === 'report', 'journal preserves causal and knowledge classification');
ok(journal.has(born.id) && journal.has(learned.id) && !journal.has('marrow-test:missing'), 'journal exposes constant-time event identity membership');
assert.throws(() => journal.append({ type: 'old', worldTimeMs: 4 }), /backwards/); checks++;
assert.throws(() => journal.append({ type: 'bad-shape', worldTimeMs: 9, actorIds: 'not-an-array' }), /must be arrays/); checks++;
const afterInvalid = journal.append({ type: 'after-invalid', worldTimeMs: 9 });
ok(afterInvalid.sequence === 3, 'rejected event does not consume a journal sequence');
ok(journal.snapshot().events.length === 3, 'journal snapshot preserves event history');

const registry = Core.createEntityRegistry();
registry.add({ id: 'person-1', type: 'person', lifecycle: 'alive', name: 'Test Person' });
ok(registry.get('person-1').lifecycle === 'alive', 'entity registry stores a stable entity');
registry.update('person-1', { lifecycle: 'dead' });
ok(registry.get('person-1').lifecycle === 'dead', 'entity state can change without changing identity');
assert.throws(() => registry.update('person-1', { id: 'person-2' }), /immutable/); checks++;
assert.throws(() => registry.add({ id: 'person-1', type: 'person' }), /duplicate/); checks++;
ok(registry.list().length === 1, 'entity registry does not duplicate records');

const randomA = Core.createDeterministicRandom(123456);
const randomB = Core.createDeterministicRandom(123456);
const sequenceA = [randomA.nextUint32(), randomA.nextUint32(), randomA.nextUint32()];
const sequenceB = [randomB.nextUint32(), randomB.nextUint32(), randomB.nextUint32()];
ok(sequenceA.join(',') === sequenceB.join(','), 'same seed produces the same random sequence');
ok(Core.createDeterministicRandom(123456).next() === Core.createDeterministicRandom(123456).next(), 'random state can be reproduced from its seed');

const validSave = {
  format: Core.SAVE_FORMAT,
  schemaVersion: Core.SAVE_SCHEMA_VERSION,
  worldId: 'marrow-test',
  canonRevision: 'abc123',
  engineVersion: '0.1.0',
  worldElapsedMs: 100,
  worldFractionalMs: 0.25,
  randomState: 12345,
  lastEventSequence: 1,
  entities: [{ id: 'person-1', type: 'person' }],
  relationships: [{ id: 'rel-1', type: 'residence', participantIds: ['person-1'] }],
  processes: [{ id: 'process-1', type: 'seasonal-check', dueAtMs: 100 }],
  journal: [{ sequence: 1, id: 'marrow-test:1', worldTimeMs: 50 }]
};
ok(Core.validateSaveEnvelope(validSave).ok, 'valid save envelope passes validation');
const invalidSave = Object.assign({}, validSave, { schemaVersion: 99 });
ok(!Core.validateSaveEnvelope(invalidSave).ok, 'unknown save schema is rejected');
const invalidFraction = Object.assign({}, validSave, { worldFractionalMs: 1 });
ok(!Core.validateSaveEnvelope(invalidFraction).ok, 'save rejects an invalid fractional clock remainder');
const duplicateSave = Object.assign({}, validSave, { entities: [{ id: 'x', type: 'person' }, { id: 'x', type: 'person' }] });
ok(!Core.validateSaveEnvelope(duplicateSave).ok, 'duplicate persistent entity IDs are rejected');
const futureJournal = Object.assign({}, validSave, { journal: [{ sequence: 2, id: 'future', worldTimeMs: 50 }] });
ok(!Core.validateSaveEnvelope(futureJournal).ok, 'journal cannot exceed the committed event cursor');
const futureEvent = Object.assign({}, validSave, { journal: [{ sequence: 1, id: 'future-time', worldTimeMs: 101 }] });
ok(!Core.validateSaveEnvelope(futureEvent).ok, 'journal cannot contain events from beyond the saved world time');
const invalidRelationship = Object.assign({}, validSave, { relationships: [{ id: 'r', type: 'bond' }] });
ok(!Core.validateSaveEnvelope(invalidRelationship).ok, 'relationship records require participants');

console.log('simulation core: ' + checks + ' checks passed');

require('./frosthold-household.test.js');
require('./native-adapter.test.js');
require('./canon-index.test.js');
require('./stillness-seed.test.js');
require('./observer.test.js');
require('./minds.test.js');
require('./decisions.test.js');
require('./persistence.test.js');
require('./snapshot.test.js');
require('./runtime.test.js');
require('./landscape.test.js');
require('./deeds.test.js');
require('./geography.test.js');
require('./time-lapse.test.js');
require('./map-quality.test.js');
require('./realm-repair.test.js');
require('./event-projection.test.js');
