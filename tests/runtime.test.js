const assert = require('assert');
const fs = require('fs');
const path = require('path');
const World = require('../app/src/main/assets/world.js');
const CanonIndex = require('../app/src/main/assets/simulation/canon-index.js');
const Seed = require('../app/src/main/assets/simulation/stillness-seed.js');
const Runtime = require('../app/src/main/assets/simulation/runtime.js');
const Readiness = require('../app/src/main/assets/simulation/readiness-evidence.js');
const ProcessResolvers = require('../app/src/main/assets/simulation/process-resolvers.js');
const Core = require('../app/src/main/assets/simulation/core.js');
const Persistence = require('../app/src/main/assets/simulation/persistence.js');
let checks = 0;
function ok(value, message) { assert.ok(value, message); checks++; }

const docs = fs.readdirSync(path.join(__dirname, '..', 'world'))
  .filter(name => /^\d\d_.*\.md$/.test(name)).sort()
  .map(name => World.parse('world/' + name, fs.readFileSync(path.join(__dirname, '..', 'world', name), 'utf8')));
const index = CanonIndex.build(docs, World);
const seed = Seed.createStillnessSnapshot(index, { worldId: 'runtime-test', engineVersion: '0.1.0' });
const files = {};
const store = Persistence.createSaveStore({
  readFile: name => files[name] || '',
  writeFile: (name, value) => { files[name] = value; return true; }
}, { prefix: 'runtime-test' });
const target = seed.entities.find(e => e.id === index.idFor('08', 'Mara Venn'));
const fixtureId = 'test:unseeded-person';
const testSeed = JSON.parse(JSON.stringify(seed));
testSeed.entities.push({
  id: fixtureId, type: 'test-fixture', name: 'Test Inhabitant',
  sourcePath: 'tests/fixture.md', sourceNumber: '08', status: 'CANON',
  active: true, section: 'Minor NPCs', fields: [], links: [], mapPin: null,
  stateKind: 'test-fixture'
});
const runtime = Runtime.createRuntime(testSeed, { saveStore: store });
ok(runtime.lifecycle() === 'stillness', 'runtime hydrates without starting the world');
const registryRuntime = Runtime.createRuntime(testSeed, {
  processResolvers: ProcessResolvers.createRegistry([{
    type: 'registry-fixture',
    version: '1.0.0',
    sourceReferences: ['tests/runtime.test.js'],
    determinismContract: 'replay-verified-v1',
    resolve(job, context) {
      return {
        updates: [{ id: target.id, changes: { registryFixture: context.random() } }],
        events: [{ type: 'registry-fixture-resolved', worldTimeMs: context.worldTimeMs, actorIds: [], targetIds: [], causeIds: [], payload: { jobId: job.id } }]
      };
    }
  }])
});
Runtime.REQUIRED_READINESS.forEach(component => registryRuntime.markReady(component, Readiness.createTestEvidence(component)));
registryRuntime.activate(true, 10);
registryRuntime.enterMarrow(10);
registryRuntime.schedule({ id: 'registry-job', type: 'registry-fixture', dueAtMs: 1 });
const registryAdvance = registryRuntime.advance(11);
ok(registryAdvance.processed[0] === 'registry-job', 'runtime resolves registered process types without accepting a caller callback');
ok(registryRuntime.journal().some(event => event.type === 'registry-fixture-resolved'), 'registered resolver output commits through the authoritative event journal');
registryRuntime.leaveMarrow(11);

const parityRuntime = Runtime.createRuntime(testSeed);
Runtime.REQUIRED_READINESS.forEach(component => parityRuntime.markReady(component, Readiness.createTestEvidence(component)));
parityRuntime.activate(true, 20);
parityRuntime.enterMarrow(20);
parityRuntime.schedule({ id: 'ordinary-parent', type: 'ordinary-parent', dueAtMs: 1 });
parityRuntime.schedule({ id: 'ordinary-cancelled', type: 'ordinary-cancelled', dueAtMs: 2 });
const parityAdvance = parityRuntime.advance(22, job => {
  if (job.id === 'ordinary-parent') return {
    updates: [{ id: target.id, changes: { ordinaryTransaction: 1 } }],
    events: [{ type: 'ordinary-parent-resolved', worldTimeMs: 1, actorIds: [], targetIds: [], causeIds: [], payload: { jobId: job.id } }],
    schedule: [{ id: 'ordinary-child', type: 'ordinary-child', dueAtMs: 2 }],
    cancel: ['ordinary-cancelled']
  };
  return {
    updates: [{ id: target.id, changes: { ordinaryTransaction: 2 } }],
    events: [{ type: 'ordinary-child-resolved', worldTimeMs: 2, actorIds: [], targetIds: [], causeIds: [], payload: { jobId: job.id } }]
  };
});
ok(parityAdvance.processed.join(',') === 'ordinary-parent,ordinary-child', 'ordinary advancement processes newly scheduled due work in deterministic order');
ok(!parityRuntime.journal().some(event => event.type === 'ordinary-cancelled-resolved'), 'ordinary advancement applies process cancellation before the cancelled job executes');
ok(parityRuntime.getEntity(target.id).ordinaryTransaction === 2, 'ordinary parent and child transactions commit their entity updates in sequence');
ok(parityRuntime.journal().some(event => event.type === 'ordinary-child-resolved' && event.worldTimeMs === 2), 'ordinary child event retains its scheduled world timestamp');
parityRuntime.leaveMarrow(22);


const cancellationAtomicRuntime = Runtime.createRuntime(testSeed);
Runtime.REQUIRED_READINESS.forEach(component => cancellationAtomicRuntime.markReady(component, Readiness.createTestEvidence(component)));
cancellationAtomicRuntime.activate(true, 5);
cancellationAtomicRuntime.enterMarrow(5);
cancellationAtomicRuntime.schedule({ id: 'cancel-invalid-parent', type: 'cancel-fixture', dueAtMs: 1 });
cancellationAtomicRuntime.schedule({ id: 'cancel-still-pending', type: 'cancel-fixture', dueAtMs: 2 });
const beforeInvalidCancellation = cancellationAtomicRuntime.diagnostics();
assert.throws(() => cancellationAtomicRuntime.advance(6, job => ({
  cancel: ['process-that-does-not-exist'],
  events: [{ type: 'invalid-cancel-attempt', worldTimeMs: 1, actorIds: [], targetIds: [], causeIds: [], payload: {} }]
})), /cannot cancel a process that is not pending/); checks++;
ok(cancellationAtomicRuntime.diagnostics().worldTimeMs === beforeInvalidCancellation.worldTimeMs &&
  cancellationAtomicRuntime.diagnostics().pendingProcessCount === 2 &&
  !cancellationAtomicRuntime.journal().some(event => event.type === 'invalid-cancel-attempt'),
  'an invalid cancellation rolls back the parent process, clock, event, and every staged mutation together');
assert.throws(() => cancellationAtomicRuntime.advance(6, job => ({
  cancel: ['cancel-still-pending', 'cancel-still-pending'],
  events: [{ type: 'duplicate-cancel-attempt', worldTimeMs: 1, actorIds: [], targetIds: [], causeIds: [], payload: {} }]
})), /same process more than once/); checks++;
ok(cancellationAtomicRuntime.diagnostics().pendingProcessCount === 2 &&
  !cancellationAtomicRuntime.journal().some(event => event.type === 'duplicate-cancel-attempt'),
  'duplicate cancellation cannot partially consume a pending process or commit its causal event');
cancellationAtomicRuntime.leaveMarrow(6, job => ({
  events: [{ type: 'drain-cancel-test', worldTimeMs: job.dueAtMs, actorIds: [], targetIds: [], causeIds: [], payload: {} }]
}));

const boundedRuntime = Runtime.createRuntime(testSeed);
Runtime.REQUIRED_READINESS.forEach(component => boundedRuntime.markReady(component, Readiness.createTestEvidence(component)));
boundedRuntime.activate(true, 50);
boundedRuntime.enterMarrow(50);
boundedRuntime.schedule({ id: 'bounded-first', type: 'bounded-fixture', dueAtMs: 1 });
boundedRuntime.schedule({ id: 'bounded-second', type: 'bounded-fixture', dueAtMs: 2 });
const boundedResolver = job => ({
  events: [{ type: 'bounded-process', worldTimeMs: job.dueAtMs, actorIds: [], targetIds: [], causeIds: [], payload: { jobId: job.id } }]
});
const boundedFirst = boundedRuntime.advance(52, boundedResolver, 1);
ok(boundedFirst.worldTimeMs === 1 && boundedFirst.targetWorldTimeMs === 2 && boundedFirst.pendingDueCount === 1,
  'ordinary advancement holds world time at the last committed process when its deterministic batch is bounded');
const boundedSecond = boundedRuntime.advance(52, boundedResolver, 1);
ok(boundedSecond.worldTimeMs === 2 && boundedSecond.pendingDueCount === 0,
  'the next batch reuses retained monotonic time and catches up without losing or duplicating elapsed time');
boundedRuntime.leaveMarrow(52);

const boundedExitRuntime = Runtime.createRuntime(testSeed);
Runtime.REQUIRED_READINESS.forEach(component => boundedExitRuntime.markReady(component, Readiness.createTestEvidence(component)));
boundedExitRuntime.activate(true, 60);
boundedExitRuntime.enterMarrow(60);
boundedExitRuntime.schedule({ id: 'exit-first', type: 'exit-fixture', dueAtMs: 1 });
boundedExitRuntime.schedule({ id: 'exit-second', type: 'exit-fixture', dueAtMs: 2 });
boundedExitRuntime.advance(62, boundedResolver, 1);
boundedExitRuntime.leaveMarrow(62, boundedResolver);
ok(boundedExitRuntime.diagnostics().worldTimeMs === 2 && boundedExitRuntime.diagnostics().pendingProcessCount === 0,
  'map exit drains every due deterministic process before suspending and checkpointing the world');

const ordinaryParity = Runtime.createRuntime(testSeed);
Runtime.REQUIRED_READINESS.forEach(component => ordinaryParity.markReady(component, Readiness.createTestEvidence(component)));
ordinaryParity.activate(true, 70);
ordinaryParity.enterMarrow(70);
ordinaryParity.schedule({ id: 'parity-parent', type: 'parity-parent', dueAtMs: 1 });
const parityResolver = (job, context) => job.id === 'parity-parent' ? ({
  events: [{ type: 'parity-parent-event', worldTimeMs: context.worldTimeMs, actorIds: [], targetIds: [], causeIds: [], payload: {} }],
  schedule: [{ id: 'parity-child', type: 'parity-child', dueAtMs: 2 }]
}) : ({
  updates: [{ id: target.id, changes: { parityResult: 1 } }],
  events: [{ type: 'parity-child-event', worldTimeMs: context.worldTimeMs, actorIds: [], targetIds: [target.id], causeIds: [], payload: {} }]
});
ordinaryParity.advance(72, parityResolver);
ordinaryParity.leaveMarrow(72);

const skipParityFiles = {};
const skipParityStore = Persistence.createSaveStore({
  readFile: name => skipParityFiles[name] || '',
  writeFile: (name, value) => { skipParityFiles[name] = value; return true; }
}, { prefix: 'skip-parity' });
const skipParity = Runtime.createRuntime(testSeed, { saveStore: skipParityStore });
Runtime.REQUIRED_READINESS.forEach(component => skipParity.markReady(component, Readiness.createTestEvidence(component)));
skipParity.activate(true, 70);
skipParity.enterMarrow(70);
skipParity.schedule({ id: 'parity-parent', type: 'parity-parent', dueAtMs: 1 });
skipParity.leaveMarrow(70);
skipParity.beginSkip(2);
const skipParityResult = skipParity.advanceSkipBatch(parityResolver);
ok(skipParityResult.complete && skipParityResult.worldTimeMs === 2, 'time skip completes the same deterministic process interval');
const ordinaryParityEvents = ordinaryParity.journal().filter(event => event.type.indexOf('parity-') === 0);
const skipParityEvents = skipParity.journal().filter(event => event.type.indexOf('parity-') === 0);
ok(JSON.stringify(ordinaryParityEvents) === JSON.stringify(skipParityEvents) &&
  ordinaryParity.getEntity(target.id).parityResult === skipParity.getEntity(target.id).parityResult,
  'ordinary advancement and time skips produce identical causal events and entity state for the same process history');

const atomicRuntime = Runtime.createRuntime(testSeed);
atomicRuntime.addMindBible({
  entityId: fixtureId, cognitionMode: 'mortal', sourceRevision: index.revision,
  identity: { name: 'Transaction Witness' }, nature: {}, perception: {}, personality: {},
  drives: {}, capabilities: {}, voice: {}, relationships: [], memories: [],
  knowledge: [], activeIntentions: [], conditions: {}
});
Runtime.REQUIRED_READINESS.forEach(component => atomicRuntime.markReady(component, Readiness.createTestEvidence(component)));
atomicRuntime.activate(true, 30);
atomicRuntime.enterMarrow(30);
atomicRuntime.leaveMarrow(30);
const atomicSeedSnapshot = atomicRuntime.snapshot();
const atomicBible = atomicSeedSnapshot.mindBibles.find(item => item.entityId === fixtureId);
atomicRuntime.enterMarrow(31);
const nextAtomicBible = Object.assign({}, atomicBible, {
  nature: Object.assign({}, atomicBible.nature, { disposition: 'careful' }),
  revision: atomicBible.revision + 1,
  memories: atomicBible.memories.concat([{
    id: 'atomic-memory', eventId: 'runtime-test:2', content: 'I witnessed the event.',
    source: 'direct-experience', worldTimeMs: 1
  }])
});
atomicRuntime.schedule({ id: 'atomic-mind-event', type: 'atomic-fixture', dueAtMs: 1 });
atomicRuntime.advance(32, () => ({
  updates: [],
  events: [{ type: 'atomic-mind-event', worldTimeMs: 1, actorIds: [], targetIds: [fixtureId], causeIds: [], payload: {} }],
  mindUpdates: [{ entityId: fixtureId, bible: nextAtomicBible }]
}));
atomicRuntime.schedule({ id: 'atomic-invalid-memory', type: 'atomic-fixture', dueAtMs: 2 });
const beforeAtomicFailure = atomicRuntime.diagnostics();
assert.throws(() => atomicRuntime.advance(33, () => ({
  updates: [{ id: target.id, changes: { shouldNotCommit: true } }],
  events: [{ type: 'atomic-invalid-memory', worldTimeMs: 2, actorIds: [], targetIds: [], causeIds: [], payload: {} }],
  mindUpdates: [{ entityId: fixtureId, bible: Object.assign({}, nextAtomicBible, {
    revision: nextAtomicBible.revision + 1,
    memories: nextAtomicBible.memories.concat([{
      id: 'invalid-memory', eventId: 'missing:999', content: 'Orphaned memory.',
      source: 'direct-experience', worldTimeMs: 2
    }])
  }) }]
})), /outside the staged transaction history/); checks++;
ok(atomicRuntime.diagnostics().worldTimeMs === beforeAtomicFailure.worldTimeMs, 'invalid mind memory rolls back the entire world transaction and clock');
ok(!atomicRuntime.getEntity(target.id).shouldNotCommit, 'invalid mind memory cannot leak staged entity updates');
atomicRuntime.leaveMarrow(32);
const atomicSnapshot = atomicRuntime.snapshot();

const creationRuntime = Runtime.createRuntime(seed);
Runtime.REQUIRED_READINESS.forEach(component => creationRuntime.markReady(component, Readiness.createTestEvidence(component)));
creationRuntime.activate(true, 40);
creationRuntime.enterMarrow(40);
creationRuntime.schedule({ id: 'birth-process', type: 'birth-process', dueAtMs: 1 });
const newbornId = 'sim:birth:fixture-001';
creationRuntime.advance(41, (job, context) => ({
  createEntities: [{
    id: newbornId, type: 'person', name: 'Newborn', active: true,
    stateKind: 'simulation-generated',
    provenance: {
      processId: job.id, processType: job.type, resolverVersion: 'fixture-1',
      worldTimeMs: context.worldTimeMs, sourceReferences: ['tests/runtime.test.js']
    },
    fields: [], links: [], mapPin: null
  }],
  events: [{
    type: 'birth-recorded', worldTimeMs: context.worldTimeMs,
    actorIds: [], targetIds: [newbornId], causeIds: [], payload: { processId: job.id }
  }],
  createMinds: [{
    entityId: newbornId,
    bible: {
      entityId: newbornId, cognitionMode: 'mortal', sourceRevision: index.revision,
      identity: { name: 'Newborn' }, nature: {}, perception: {}, personality: {},
      drives: {}, capabilities: {}, voice: {}, relationships: [],
      memories: [{
        id: 'birth-memory', eventId: 'runtime-test:2',
        content: 'I have just entered the world.', source: 'direct-experience', worldTimeMs: 1
      }],
      knowledge: [], activeIntentions: [], conditions: {}
    }
  }],
  relationshipChanges: [{
    operation: 'add',
    relationship: {
      id: 'relationship:newborn-parent', type: 'parent-child',
      participantIds: [newbornId, target.id], status: 'current'
    }
  }]
}));
ok(creationRuntime.getEntity(newbornId).name === 'Newborn', 'deterministic process transaction creates a provenance-bound entity');

ok(creationRuntime.presentationFrame().relationships.some(item => item.id === 'relationship:newborn-parent'), 'new relationship is visible in the committed world state');
creationRuntime.schedule({ id: 'relationship-update', type: 'relationship-update', dueAtMs: 2 });
creationRuntime.schedule({ id: 'relationship-remove', type: 'relationship-remove', dueAtMs: 3 });
creationRuntime.advance(42, job => ({
  events: [{ type: 'relationship-updated', worldTimeMs: 2, actorIds: [], targetIds: [newbornId], causeIds: [], payload: {} }],
  relationshipChanges: [{ operation: 'update', id: 'relationship:newborn-parent', changes: { status: 'ended' } }]
}), 1);
ok(creationRuntime.presentationFrame().relationships.find(item => item.id === 'relationship:newborn-parent').status === 'ended', 'relationship update is applied transactionally');
creationRuntime.advance(43, job => ({
  events: [{ type: 'relationship-removed', worldTimeMs: 3, actorIds: [], targetIds: [newbornId], causeIds: [], payload: {} }],
  relationshipChanges: [{ operation: 'remove', id: 'relationship:newborn-parent' }]
}), 1);
ok(!creationRuntime.presentationFrame().relationships.some(item => item.id === 'relationship:newborn-parent'), 'relationship removal is applied transactionally after its causal event');

creationRuntime.schedule({ id: 'invalid-relationship-create', type: 'invalid-relationship-create', dueAtMs: 4 });
const beforeInvalidCreate = creationRuntime.diagnostics();
assert.throws(() => creationRuntime.advance(44, job => ({
  createEntities: [{
    id: 'sim:invalid:fixture', type: 'test-fixture', name: 'Invalid',
    stateKind: 'simulation-generated',
    provenance: { processId: job.id, processType: job.type, resolverVersion: 'fixture-1', worldTimeMs: 4, sourceReferences: ['tests/runtime.test.js'] }
  }],
  events: [{ type: 'invalid-create-attempt', worldTimeMs: 4, actorIds: [], targetIds: ['sim:invalid:fixture'], causeIds: [], payload: {} }],
  relationshipChanges: [{
    operation: 'add',
    relationship: { id: 'relationship:invalid', type: 'test', participantIds: ['sim:invalid:fixture', 'missing-entity'] }
  }]
})), /unknown participant/); checks++;
ok(creationRuntime.diagnostics().worldTimeMs === beforeInvalidCreate.worldTimeMs &&
  !creationRuntime.getEntity('sim:invalid:fixture') &&
  !creationRuntime.journal().some(event => event.type === 'invalid-create-attempt'),
  'invalid relationship participants roll back the staged entity, event, and clock together');
creationRuntime.leaveMarrow(43);
const creationSnapshot = creationRuntime.snapshot();
ok(creationSnapshot.mindBibles.some(item => item.entityId === newbornId && item.memories.some(memory => memory.id === 'birth-memory')), 'entity creation and its new Mind Bible commit together');
ok(!creationSnapshot.relationships.some(item => item.id === 'relationship:newborn-parent'), 'relationship removal persists in the final world snapshot');
ok(creationSnapshot.journal.some(event => event.type === 'relationship-updated') && creationSnapshot.journal.some(event => event.type === 'relationship-removed'), 'relationship changes retain their causal event history');
ok(creationSnapshot.journal.some(event => event.type === 'birth-recorded' && event.targetIds.includes(newbornId)), 'created entity is immediately addressable by its causal event');
const committedAtomicBible = atomicSnapshot.mindBibles.find(item => item.entityId === fixtureId);
ok(committedAtomicBible.revision === 3 && committedAtomicBible.memories.some(memory => memory.id === 'atomic-memory'), 'mind memory and its causal event commit together');
ok(!atomicSnapshot.journal.some(event => event.type === 'atomic-invalid-memory'), 'failed mind/world transaction leaves no journal event behind');

assert.throws(() => Runtime.createRuntime(Object.assign({}, seed, {
  pendingSkip: { targetWorldTimeMs: 1, startedAtMs: 0, processedCount: 0, batchCount: 0 }
})), /Stillness cannot contain a pending time skip/); checks++;
ok(runtime.diagnostics().worldTimeMs === 0, 'world clock remains at zero in Stillness');
ok(runtime.diagnostics().entityCount === testSeed.entities.length, 'canonical source entities hydrate into one registry');
ok(runtime.readiness().missing.length === Runtime.REQUIRED_READINESS.length, 'no subsystem is assumed ready by existing module presence');
assert.throws(() => runtime.activate(true, 0), /gate is closed/); checks++;
assert.throws(() => runtime.activate(false, 0), /approval/); checks++;
assert.throws(() => runtime.plantThought(seed.entities[0].id, 'A thought'), /not active/); checks++;
ok(runtime.inspect(target.id).readOnly, 'Observer can inspect any hydrated identity without advancing time');
ok(runtime.inspect(target.id).access === 'observer-only', 'inspection is explicitly Observer-only');
const bible = runtime.addMindBible({
  entityId: fixtureId, cognitionMode: 'mortal', sourceRevision: index.revision,
  identity: { name: 'Test Inhabitant', people: 'Human' },
  nature: { mortal: true }, perception: { range: 'ordinary senses' },
  personality: { temperament: 'practical' }, drives: { primary: 'keep household safe' },
  capabilities: { actions: [] }, voice: { language: 'Varric' },
  relationships: [], memories: [], knowledge: [], activeIntentions: [], conditions: {}
});
ok(bible.entityId === fixtureId, 'a newly seeded Mind Bible attaches to a stable entity identity before activation');
ok(runtime.mindContext(target.id, { perceivedEntities: [], eligibleActions: [], immediateConditions: {} }).entity.identity.name === target.name, 'canon-seeded inhabitants already have their own Mind Bible before activation');
const preStartSnapshot = runtime.snapshot();
ok(preStartSnapshot.activationState === 'stillness' && !preStartSnapshot.activationEvidence, 'pre-start snapshot remains in Stillness without pretending the gate opened');
ok(preStartSnapshot.spatialState && preStartSnapshot.spatialState.lastEventSequence === 0, 'Stillness snapshots include a validated empty spatial state');
ok(Runtime.createRuntime(preStartSnapshot).lifecycle() === 'stillness', 'pre-start snapshot restores without starting the world');
assert.throws(() => runtime.save(), /source canon, not a live-world save/); checks++;

ok(runtime.mindContext(target.id, { perceivedEntities: [], eligibleActions: [], immediateConditions: {} }).entity.identity.name === target.name, 'mind context is built through the allowlisted mind module');
const selfTargetSituation = {
  perceivedEntities: [], immediateConditions: {},
  eligibleActions: [{ id: 'self-action', type: 'self-action', targetIds: [target.id], requiresTarget: true, parameterRules: {} }]
};
const selfTargetDecision = runtime.validateDecision(target.id, selfTargetSituation, {
  intention: 'act on myself', action: { id: 'self-action', targetId: 'self' }
});
ok(selfTargetDecision.ok && selfTargetDecision.proposal.entityId === target.id &&
  selfTargetDecision.proposal.action.targetId === target.id,
  'trusted runtime maps private self aliases back to canonical IDs only after validation');
const denied = runtime.validateDecision(target.id, { perceivedEntities: [], eligibleActions: [], immediateConditions: {} }, { intention: 'leave', action: { id: 'invented' } });
ok(!denied.ok, 'AI decision proposals are rejected unless the action is eligible');
assert.throws(() => runtime.markReady('mapProjection', 'ok'), /failed verification/); checks++;
assert.throws(() => runtime.markReady('worldRules', 'verified-test-evidence:worldRules'), /failed verification/); checks++;
Runtime.REQUIRED_READINESS.forEach(component => runtime.markReady(component, Readiness.createTestEvidence(component)));
ok(runtime.readiness().ready, 'activation requires evidence for every simulation and visual subsystem');
const resetGate = Runtime.createRuntime(testSeed);
Runtime.REQUIRED_READINESS.forEach(component => resetGate.markReady(component, Readiness.createTestEvidence(component)));
resetGate.addMindBible({
  entityId: fixtureId, cognitionMode: 'mortal', sourceRevision: index.revision,
  identity: { name: 'Test Inhabitant' }, nature: {}, perception: {}, personality: {},
  drives: {}, capabilities: {}, voice: {}, relationships: [], memories: [],
  knowledge: [], activeIntentions: [], conditions: {}
});
ok(resetGate.readiness().missing.includes('minds'), 'adding a new Mind Bible invalidates prior mind-system readiness evidence');

assert.throws(() => runtime.activate(true, -1), /finite monotonic/); checks++;
const approved = runtime.activate(true, 100);
ok(approved.lifecycle === 'paused' && !approved.insideMarrow && approved.worldTimeMs === 0, 'activation approval opens the gate without starting the world');
assert.throws(() => runtime.schedule({ id: 'outside-map', type: 'test-resolver', dueAtMs: 1 }), /not active/); checks++;
const entered = runtime.enterMarrow(100);
ok(entered.lifecycle === 'active' && entered.insideMarrow && runtime.insideMarrow(), 'entering the living map starts the integrated world clock');
const openingEvents = runtime.journal().filter(event => event.type === 'stillness-curse-dissolved');
ok(openingEvents.length === 1 && openingEvents[0].worldTimeMs === 0, 'the first-waking event commits exactly once before the world clock advances');
ok(openingEvents[0].targetIds.length === runtime.diagnostics().mindCount, 'every seeded waking mind is included in the opening event');
ok(runtime.mindContext(target.id, { perceivedEntities: [], eligibleActions: [], immediateConditions: {} }).entity.identity.name === undefined, 'waking minds do not retain their own remembered names through hidden canonical identity fields');
ok(runtime.mindContext(target.id, { perceivedEntities: [], eligibleActions: [], immediateConditions: {} }).entity.id === 'self', 'waking minds do not receive canonical IDs that encode their names');
assert.throws(() => runtime.snapshot(), /pause/); checks++;
assert.throws(() => runtime.addMindBible({}), /only be created in Stillness/); checks++;
const planted = runtime.plantThought(target.id, 'Check the north storehouse before the thaw.');
ok(planted.event.type === 'observer-thought-planted', 'Observer thought planting creates a world event');
ok(runtime.inspect(target.id).history.some(event => event.id === planted.event.id), 'Observer history links the planted thought to its target');
ok(runtime.mindContext(target.id, { perceivedEntities: [], eligibleActions: [], immediateConditions: {} }).entity.memories.some(memory => memory.eventId === planted.event.id), 'planted thought becomes persistent memory input without forcing an action');
const scheduled = runtime.schedule({ id: 'test-process', type: 'test-resolver', dueAtMs: 5, payload: { entityId: target.id } });
ok(scheduled.id === 'test-process', 'active runtime accepts a future scheduled process');
const advanced = runtime.advance(105, job => ({
  updates: [{ id: target.id, changes: { testCounter: 1 } }],
  events: [{ type: 'test-process-completed', worldTimeMs: 5, actorIds: [target.id], targetIds: [], causeIds: [planted.event.id], payload: { jobId: job.id, spatialMutation: { operation: 'add', feature: { id: 'sim:fixture:yard', name: 'Test Yard', layer: 'settlement', geometry: { type: 'Point', coordinates: [420, 515] }, validTime: { fromWorldTimeMs: 5, toWorldTimeMs: null }, provenance: { sourceType: 'simulation', references: ['event:runtime-test:2'] }, confidence: 1, status: 'simulation-generated', attributes: { geometryMeaning: 'test center point only' } } } } } ]
}));
ok(advanced.checkpoint && advanced.checkpoint.generation === 2,
  'active process transaction saves a durable recovery checkpoint before its staged state commits');
ok(advanced.worldTimeMs === 5 && advanced.processed[0] === 'test-process', 'scheduler processes due work against the committed world time');
ok(runtime.getEntity(target.id).testCounter === 1, 'validated process transaction updates authoritative entity state');
ok(runtime.journal().some(event => event.type === 'test-process-completed'), 'process outcome is committed to the event journal');
ok(runtime.journal().find(event => event.type === 'test-process-completed').causeIds[0] === planted.event.id, 'process event retains its actual causal event reference');
ok(runtime.presentationFrame().spatialState.features.some(feature => feature.id === 'sim:fixture:yard'), 'committed simulation event updates the spatial presentation state');
ok(runtime.presentationFrame().spatialState.lastEventSequence === runtime.journal().length, 'spatial cursor remains aligned with the committed journal');
runtime.schedule({ id: 'rejected-process', type: 'test-resolver', dueAtMs: 6 });
assert.throws(() => runtime.advance(110, () => ({ updates: [{ id: target.id, changes: { id: 'changed' } }], events: [] })), /identity and type are immutable/); checks++;
const randomStateBeforeRejected = runtime.diagnostics().randomState;
const clockBeforeRejected = runtime.diagnostics().worldTimeMs;
assert.throws(() => runtime.advance(110, (job, context) => { context.random(); throw new Error('resolver failure'); }), /resolver failure/); checks++;
ok(runtime.diagnostics().worldTimeMs === clockBeforeRejected, 'failed resolver does not advance the world clock');
ok(runtime.diagnostics().randomState === randomStateBeforeRejected, 'failed resolver does not consume deterministic random state');
ok(runtime.getEntity(target.id).id === target.id, 'rejected transaction cannot alter entity identity');
const paused = runtime.leaveMarrow(110, () => ({ updates: [], events: [] }));
ok(paused.lifecycle === 'paused' && !paused.insideMarrow && paused.worldTimeMs === 10, 'leaving the living map freezes elapsed world time');
ok(runtime.snapshot().spatialState.worldTimeMs === 10, 'durable spatial state tracks elapsed time even when no geometry event occurs');
ok(paused.checkpoint && paused.checkpoint.generation === 4, 'leaving Marrow commits a verified durable checkpoint');
const snapshot = runtime.snapshot();
ok(snapshot.mindBibles.every(item => item.memories.some(memory => memory.id.startsWith('stillness-awakening:') && !memory.id.includes(item.entityId)) && item.knowledge.length === 0), 'every waking mind retains only its new opening message and no pre-awakening acquired knowledge');
ok(snapshot.activationState === 'paused' && snapshot.worldElapsedMs === 10, 'paused runtime creates a frozen save snapshot');
ok(Runtime.REQUIRED_READINESS.every(component => snapshot.activationEvidence[component]), 'paused save preserves the evidence that opened the integrated gate');
ok(snapshot.journal.length === 3 && snapshot.mindBibles.length === seed.mindBibles.length + 1, 'snapshot preserves causal events and every canon-seeded Mind Bible');
const saved = runtime.save();
ok(saved.generation === 5, 'manual save advances the verified two-slot store after the exit checkpoint');
const loadedRuntime = Runtime.loadRuntime(store);
ok(loadedRuntime.ok && loadedRuntime.generation === 5 && !loadedRuntime.recovered, 'runtime restores through the durable snapshot store');
let restored = loadedRuntime.runtime;
assert.throws(() => restored.addMindBible({}), /only be created in Stillness/); checks++;
ok(restored.lifecycle() === 'paused' && restored.diagnostics().worldTimeMs === 10, 'paused snapshot restores without auto-resuming');
ok(restored.readiness().ready, 'restored runtime retains the original integrated readiness evidence');
ok(restored.journal().length === 3 && restored.getEntity(target.id).testCounter === 1, 'restored runtime preserves committed state and history');
restored.enterMarrow(100000);
ok(restored.lifecycle() === 'active' && restored.insideMarrow(), 'restored world resumes only on explicit map entry after recovering complete activation evidence');
ok(restored.journal().filter(event => event.type === 'stillness-curse-dissolved').length === 1, 'restoring and re-entering never repeats the first-waking message or memory wipe');
const afterReentry = restored.advance(100010, () => ({ updates: [], events: [] }));
ok(afterReentry.worldTimeMs === 20, 'time spent outside Marrow is excluded when the map is reopened');
restored.schedule({ id: 'skip-parent', type: 'seasonal-parent', dueAtMs: 30 });
restored.schedule({ id: 'skip-cancelled', type: 'seasonal-cancelled', dueAtMs: 35 });
restored.leaveMarrow(100010);
const resolveSkipProcess = (job, context) => {
  if (job.id === 'skip-parent') return {
    updates: [{ id: target.id, changes: { testCounter: 2 } }],
    events: [{ type: 'seasonal-parent-resolved', worldTimeMs: context.worldTimeMs, actorIds: [target.id], targetIds: [], causeIds: [planted.event.id], payload: { scheduledTimeMs: context.scheduledTimeMs, spatialMutation: { operation: 'add', feature: { id: 'sim:skip:site', name: 'Skip Site', layer: 'infrastructure', geometry: { type: 'Point', coordinates: [430, 525] }, validTime: { fromWorldTimeMs: context.worldTimeMs, toWorldTimeMs: null }, provenance: { sourceType: 'simulation', references: ['event:skip-parent'] }, confidence: 1, status: 'simulation-generated' } } } }],
    schedule: [{ id: 'skip-child', type: 'seasonal-child', dueAtMs: 40, payload: { entityId: target.id } }],
    cancel: ['skip-cancelled']
  };
  return {
    updates: [{ id: target.id, changes: { testCounter: 3 } }],
    events: [{ type: 'seasonal-child-resolved', worldTimeMs: context.worldTimeMs, actorIds: [target.id], targetIds: [], causeIds: ['runtime-test:4'], payload: { jobId: job.id } }]
  };
};
const firstSkipBatch = restored.skipTo(100, resolveSkipProcess, 1);
ok(!firstSkipBatch.complete && firstSkipBatch.worldTimeMs === 30 && firstSkipBatch.processed[0] === 'skip-parent', 'time skip commits a bounded first batch without jumping past unfinished scheduled work');
ok(firstSkipBatch.pendingSkip.targetWorldTimeMs === 100 && firstSkipBatch.checkpoint.generation === 8, 'partial skip target and cursor are durably checkpointed');
const resumedLoad = Runtime.loadRuntime(store);
ok(resumedLoad.ok && resumedLoad.runtime.pendingSkip().targetWorldTimeMs === 100, 'pending skip restores from the durable snapshot after reload');
restored = resumedLoad.runtime;
assert.throws(() => restored.enterMarrow(120000), /pending time skip/); checks++;
ok(restored.getEntity(target.id).testCounter === 2 && restored.journal().some(event => event.type === 'seasonal-parent-resolved'), 'restored partial skip preserves its committed first batch');
ok(restored.presentationFrame().spatialState.features.some(feature => feature.id === 'sim:skip:site'), 'time-skip events update the same authoritative spatial state');
const middleSkipBatch = restored.advanceSkipBatch(resolveSkipProcess, 1, 70);
ok(!middleSkipBatch.complete && middleSkipBatch.worldTimeMs === 70 && middleSkipBatch.processed[0] === 'skip-child', 'time-lapse batch advances the authoritative world through an intermediate timestamp while resolving causal work');
ok(middleSkipBatch.pendingSkip.targetWorldTimeMs === 100 && middleSkipBatch.progress === 0.625, 'intermediate visual progress retains the exact final target and reports fractional completion');
ok(middleSkipBatch.checkpoint.generation === 9, 'intermediate time-lapse state is durably checkpointed');
const skipped = restored.advanceSkipBatch(resolveSkipProcess, 1, 100);
ok(skipped.complete && skipped.worldTimeMs === 100 && skipped.processed.length === 0, 'final time-lapse batch reaches the exact destination after the intermediate batch');
ok(skipped.checkpoint.generation === 10 && restored.pendingSkip() === null, 'completed skip saves its final checkpoint and clears the pending target');
ok(restored.presentationFrame().spatialState.worldTimeMs === 100 && restored.presentationFrame().spatialState.lastEventSequence === restored.journal().length, 'completed skip persists spatial time and event cursor at the exact destination');
ok(restored.getEntity(target.id).testCounter === 3, 'time skip commits all process state changes to the authoritative entity registry');
ok(restored.journal().some(event => event.type === 'seasonal-child-resolved' && event.worldTimeMs === 40), 'time skip preserves each event at its actual scheduled world time');
ok(restored.diagnostics().pendingProcessCount === 0, 'time skip drains all scheduled work due before the target');
ok(!restored.journal().some(event => event.type === 'seasonal-cancelled-resolved'), 'time-skip transactions apply cancellation before the cancelled process becomes due');
assert.throws(() => restored.skipTo(99, () => ({ updates: [], events: [] })), /backwards/); checks++;
restored.enterMarrow(150000);
assert.throws(() => restored.skipTo(110, () => ({ updates: [], events: [] })), /suspended/); checks++;
restored.schedule({ id: 'skip-failure', type: 'failing-process', dueAtMs: 110 });
restored.leaveMarrow(150000);
const begunFailedSkip = restored.beginSkip(200);
ok(!begunFailedSkip.complete && restored.pendingSkip().targetWorldTimeMs === 200, 'a new skip target is saved before any world process is changed');
const beforeFailedSkip = restored.diagnostics();
const generationBeforeFailedSkip = store.inspect().manifest.currentGeneration;
assert.throws(() => restored.advanceSkipBatch((job, context) => { context.random(); throw new Error('skip resolver failure'); }, 1), /skip resolver failure/); checks++;
const afterFailedSkip = restored.diagnostics();
ok(afterFailedSkip.worldTimeMs === beforeFailedSkip.worldTimeMs && afterFailedSkip.randomState === beforeFailedSkip.randomState, 'failed time skip preserves clock and deterministic random state');
ok(afterFailedSkip.pendingProcessCount === beforeFailedSkip.pendingProcessCount && afterFailedSkip.eventCount === beforeFailedSkip.eventCount && afterFailedSkip.pendingSkip.targetWorldTimeMs === 200, 'failed time skip preserves pending processes, journal, and resumable target');
ok(store.inspect().manifest.currentGeneration === generationBeforeFailedSkip, 'failed time skip does not write a partial durable checkpoint');
const retriedSkip = restored.advanceSkipBatch((job, context) => ({
  updates: [{ id: target.id, changes: { testCounter: 4 } }],
  events: [{ type: 'skip-retried', worldTimeMs: context.worldTimeMs, actorIds: [target.id], targetIds: [], causeIds: [], payload: { jobId: job.id } }]
}), 1);
ok(retriedSkip.complete && retriedSkip.worldTimeMs === 200 && restored.getEntity(target.id).testCounter === 4, 'a failed skip batch can be retried and then commits its exact target');
assert.throws(() => Runtime.createRuntime(Object.assign({}, snapshot, { activationEvidence: {} })), /invalid activation evidence/); checks++;
const failedRuntime = Runtime.createRuntime(seed);
assert.throws(() => failedRuntime.markReady('worldRules', 'valid evidence'), /failed verification/); checks++;
assert.throws(() => failedRuntime.activate(true, 0), /gate is closed/); checks++;
const durableFiles = {};
const durableBaseStore = Persistence.createSaveStore({
  readFile: name => durableFiles[name] || '',
  writeFile: (name, value) => { durableFiles[name] = value; return true; }
}, { prefix: 'active-transaction-durability' });
let rejectDurableWrite = false;
const durableStore = {
  save(snapshot) {
    if (rejectDurableWrite) throw new Error('simulated durable write failure');
    return durableBaseStore.save(snapshot);
  },
  load() { return durableBaseStore.load(); },
  inspect() { return durableBaseStore.inspect(); }
};
const durableRuntime = Runtime.createRuntime(testSeed, { saveStore: durableStore });
Runtime.REQUIRED_READINESS.forEach(component => durableRuntime.markReady(component, Readiness.createTestEvidence(component)));
durableRuntime.activate(true, 500);
durableRuntime.enterMarrow(500);
durableRuntime.schedule({ id: 'durable-process', type: 'durable-fixture', dueAtMs: 5 });
const durableInitialJournalCount = durableRuntime.journal().length;
const durableInitialRevision = durableRuntime.diagnostics().worldRevision;
rejectDurableWrite = true;
assert.throws(() => durableRuntime.advance(510, () => ({
  updates: [{ id: target.id, changes: { durableWrite: 'committed' } }],
  events: [{ type: 'durable-process-committed', worldTimeMs: 5, actorIds: [], targetIds: [target.id], causeIds: [], payload: {} }]
})), /simulated durable write failure/); checks++;
ok(durableRuntime.diagnostics().worldTimeMs === 0, 'failed active checkpoint leaves the world clock unchanged');
ok(durableRuntime.diagnostics().pendingProcessCount === 1, 'failed active checkpoint retains the scheduled process for retry');
ok(!durableRuntime.getEntity(target.id).durableWrite, 'failed active checkpoint does not leak staged entity mutations');
ok(durableRuntime.journal().length === durableInitialJournalCount, 'failed active checkpoint does not publish a causal event');
ok(durableRuntime.diagnostics().worldRevision === durableInitialRevision, 'failed active checkpoint does not advance the authoritative world revision');
ok(durableBaseStore.inspect().manifest.currentGeneration === 1, 'failed active checkpoint leaves the prior durable generation intact');
rejectDurableWrite = false;
const durableAdvance = durableRuntime.advance(510, () => ({
  updates: [{ id: target.id, changes: { durableWrite: 'committed' } }],
  events: [{ type: 'durable-process-committed', worldTimeMs: 5, actorIds: [], targetIds: [target.id], causeIds: [], payload: {} }]
}));
ok(durableAdvance.checkpoint && durableAdvance.checkpoint.generation === 2,
  'successful active process transaction persists its complete paused recovery checkpoint before commit');
ok(durableRuntime.diagnostics().worldRevision === durableInitialRevision + 1 &&
  durableStore.load().state.worldRevision === durableInitialRevision + 1,
  'successful active transaction persists and commits the same next world revision');
const durableRestore = Runtime.loadRuntime(durableStore, { requirePaused: true });
ok(durableRestore.ok && durableRestore.runtime.getEntity(target.id).durableWrite === 'committed' &&
  durableRestore.runtime.journal().some(event => event.type === 'durable-process-committed'),
  'a process restart can recover the complete committed transaction from the active checkpoint');


const revisionSeedRuntime = Runtime.createRuntime(testSeed);
ok(revisionSeedRuntime.diagnostics().worldRevision === 0, 'legacy snapshots without a world revision hydrate at revision zero');
ok(revisionSeedRuntime.snapshot().worldRevision === 0, 'new snapshots persist the initialized authoritative world revision');
revisionSeedRuntime.addMindBible({
  entityId: fixtureId, cognitionMode: 'mortal', sourceRevision: index.revision,
  identity: { name: 'Revision Witness' }, nature: {}, perception: {}, personality: {},
  drives: {}, capabilities: {}, voice: {}, relationships: [], memories: [],
  knowledge: [], activeIntentions: [], conditions: {}
});
const afterBibleRevision = revisionSeedRuntime.diagnostics().worldRevision;
ok(afterBibleRevision === 1, 'adding a Mind Bible advances the authoritative world revision');
Runtime.REQUIRED_READINESS.forEach(component => revisionSeedRuntime.markReady(component, Readiness.createTestEvidence(component)));
revisionSeedRuntime.activate(true, 800);
revisionSeedRuntime.enterMarrow(800);
const envelopeSituation = {
  perceivedEntities: [], immediateConditions: {},
  eligibleActions: [{ id: 'revision-action', type: 'revision-action', targetIds: [fixtureId], requiresTarget: true, parameterRules: {} }]
};
const decisionEnvelope = revisionSeedRuntime.createDecisionEnvelope(fixtureId, envelopeSituation, {
  decisionId: 'decision:revision:1',
  contextSchemaVersion: 'mind-context-v1',
  providerConfigVersion: 'provider-config:1',
  idempotencyKey: 'idempotency:revision:1'
});
const responseIdentity = {
  decisionId: decisionEnvelope.decisionId,
  entityId: decisionEnvelope.entityId,
  worldRevision: decisionEnvelope.worldRevision,
  mindRevision: decisionEnvelope.mindRevision,
  contextSchemaVersion: decisionEnvelope.contextSchemaVersion,
  providerConfigVersion: decisionEnvelope.providerConfigVersion,
  idempotencyKey: decisionEnvelope.idempotencyKey
};
const acceptedDecision = revisionSeedRuntime.acceptDecisionResponse(decisionEnvelope, Object.assign({}, responseIdentity, {
  proposal: { intention: 'perform the eligible action', action: { id: 'revision-action', targetId: 'self' } }
}));
ok(acceptedDecision.ok && acceptedDecision.proposal.entityId === fixtureId &&
  acceptedDecision.proposal.action.targetId === fixtureId,
  'runtime accepts a matching response only after envelope identity and current revisions validate');
const replayedDecision = revisionSeedRuntime.acceptDecisionResponse(decisionEnvelope, Object.assign({}, responseIdentity, {
  proposal: { intention: 'perform the eligible action', action: { id: 'revision-action', targetId: 'self' } }
}));
ok(!replayedDecision.ok && replayedDecision.stale,
  'runtime consumes each decision response once and rejects duplicate delivery');
const staleEnvelope = revisionSeedRuntime.createDecisionEnvelope(fixtureId, envelopeSituation, {
  decisionId: 'decision:revision:2',
  contextSchemaVersion: 'mind-context-v1',
  providerConfigVersion: 'provider-config:1',
  idempotencyKey: 'idempotency:revision:2'
});
const staleIdentity = Object.assign({}, responseIdentity, {
  decisionId: staleEnvelope.decisionId,
  worldRevision: staleEnvelope.worldRevision,
  mindRevision: staleEnvelope.mindRevision,
  idempotencyKey: staleEnvelope.idempotencyKey
});
revisionSeedRuntime.schedule({ id: 'revision-change', type: 'revision-fixture', dueAtMs: 1 });
const staleDecision = revisionSeedRuntime.acceptDecisionResponse(staleEnvelope, Object.assign({}, staleIdentity, {
  proposal: { intention: 'perform the eligible action', action: { id: 'revision-action', targetId: 'self' } }
}));
ok(!staleDecision.ok && staleDecision.stale && staleDecision.reason === 'world revision changed',
  'runtime rejects a delayed decision response after authoritative world state changes');
const decisionFiles = {};
const decisionBaseStore = Persistence.createSaveStore({
  readFile: name => decisionFiles[name] || '',
  writeFile: (name, value) => { decisionFiles[name] = value; return true; }
}, { prefix: 'decision-ledger-runtime' });
const decisionRuntime = Runtime.createRuntime(testSeed, { saveStore: decisionBaseStore });
decisionRuntime.addMindBible({
  entityId: fixtureId, cognitionMode: 'mortal', sourceRevision: index.revision,
  identity: { name: 'Durable Decision Witness' }, nature: {}, perception: {}, personality: {},
  drives: {}, capabilities: {}, voice: {}, relationships: [], memories: [],
  knowledge: [], activeIntentions: [], conditions: {}
});
Runtime.REQUIRED_READINESS.forEach(component => decisionRuntime.markReady(component, Readiness.createTestEvidence(component)));
decisionRuntime.activate(true, 900);
decisionRuntime.enterMarrow(900);
const durableEnvelope = decisionRuntime.createDecisionEnvelope(fixtureId, envelopeSituation, {
  decisionId: 'decision:durable:1', contextSchemaVersion: 'mind-context-v1',
  providerConfigVersion: 'provider-config:1', idempotencyKey: 'idempotency:durable:1'
});
const pendingSaved = decisionBaseStore.load();
ok(pendingSaved.ok && pendingSaved.state.decisionLedger.entries.some(entry => entry.envelope.decisionId === durableEnvelope.decisionId && entry.status === 'pending'),
  'runtime durably writes a decision envelope before returning it to a provider');
const recoveredDecisionRuntime = Runtime.createRuntime(pendingSaved.state, { saveStore: decisionBaseStore });
recoveredDecisionRuntime.enterMarrow(901);
const durableResponseIdentity = {
  decisionId: durableEnvelope.decisionId, entityId: durableEnvelope.entityId,
  worldRevision: durableEnvelope.worldRevision, mindRevision: durableEnvelope.mindRevision,
  contextSchemaVersion: durableEnvelope.contextSchemaVersion,
  providerConfigVersion: durableEnvelope.providerConfigVersion,
  idempotencyKey: durableEnvelope.idempotencyKey
};
const recoveredAcceptance = recoveredDecisionRuntime.acceptDecisionResponse(durableEnvelope, Object.assign({}, durableResponseIdentity, {
  proposal: { intention: 'resume the eligible action', action: { id: 'revision-action', targetId: 'self' } }
}));
ok(recoveredAcceptance.ok, 'a pending decision can be accepted after runtime restart using its persisted envelope');
const committedIntention = recoveredDecisionRuntime.commitDecisionProposal(durableEnvelope.decisionId);
ok(committedIntention.ok && committedIntention.intention.status === 'active',
  'an accepted proposal becomes an active intention only through a durable world transaction');
const committedSnapshot = decisionBaseStore.load();
const committedEntry = committedSnapshot.state.decisionLedger.entries.find(entry => entry.envelope.decisionId === durableEnvelope.decisionId);
ok(committedEntry.status === 'committed' && committedEntry.commit.eventId === committedIntention.event.id,
  'decision ledger commit points to the authoritative journal event');
const committedBible = committedSnapshot.state.mindBibles.find(bible => bible.entityId === fixtureId);
ok(committedBible.activeIntentions.some(item => item.decisionId === durableEnvelope.decisionId),
  'accepted intention and ledger commit are saved in the same snapshot');
ok(committedSnapshot.state.spatialState.lastEventSequence === committedSnapshot.state.lastEventSequence,
  'spatial journal cursor remains aligned with the committed intention event');
const committedRestart = Runtime.createRuntime(committedSnapshot.state, { saveStore: decisionBaseStore });
committedRestart.enterMarrow(902);
assert.throws(() => committedRestart.commitDecisionProposal(durableEnvelope.decisionId), /only accepted decisions/); checks++;

const decisionFailureFiles = {};
const decisionFailureBase = Persistence.createSaveStore({
  readFile: name => decisionFailureFiles[name] || '',
  writeFile: (name, value) => { decisionFailureFiles[name] = value; return true; }
}, { prefix: 'decision-ledger-failure' });
let rejectDecisionWrite = false;
const decisionFailureStore = {
  save(snapshot) { if (rejectDecisionWrite) throw new Error('simulated decision ledger write failure'); return decisionFailureBase.save(snapshot); },
  load() { return decisionFailureBase.load(); },
  inspect() { return decisionFailureBase.inspect(); }
};
const decisionFailureRuntime = Runtime.createRuntime(testSeed, { saveStore: decisionFailureStore });
decisionFailureRuntime.addMindBible({
  entityId: fixtureId, cognitionMode: 'mortal', sourceRevision: index.revision,
  identity: { name: 'Failure Recovery Witness' }, nature: {}, perception: {}, personality: {},
  drives: {}, capabilities: {}, voice: {}, relationships: [], memories: [],
  knowledge: [], activeIntentions: [], conditions: {}
});
Runtime.REQUIRED_READINESS.forEach(component => decisionFailureRuntime.markReady(component, Readiness.createTestEvidence(component)));
decisionFailureRuntime.activate(true, 950);
decisionFailureRuntime.enterMarrow(950);
rejectDecisionWrite = true;
assert.throws(() => decisionFailureRuntime.createDecisionEnvelope(fixtureId, envelopeSituation, {
  decisionId: 'decision:failure:1', contextSchemaVersion: 'mind-context-v1',
  providerConfigVersion: 'provider-config:1', idempotencyKey: 'idempotency:failure:1'
}), /simulated decision ledger write failure/); checks++;
rejectDecisionWrite = false;
const retryEnvelope = decisionFailureRuntime.createDecisionEnvelope(fixtureId, envelopeSituation, {
  decisionId: 'decision:failure:1', contextSchemaVersion: 'mind-context-v1',
  providerConfigVersion: 'provider-config:1', idempotencyKey: 'idempotency:failure:1'
});
ok(retryEnvelope.decisionId === 'decision:failure:1', 'failed envelope persistence leaves the ID available for a safe retry');
rejectDecisionWrite = true;
const retryResponseIdentity = {
  decisionId: retryEnvelope.decisionId, entityId: retryEnvelope.entityId,
  worldRevision: retryEnvelope.worldRevision, mindRevision: retryEnvelope.mindRevision,
  contextSchemaVersion: retryEnvelope.contextSchemaVersion,
  providerConfigVersion: retryEnvelope.providerConfigVersion,
  idempotencyKey: retryEnvelope.idempotencyKey
};
assert.throws(() => decisionFailureRuntime.acceptDecisionResponse(retryEnvelope, Object.assign({}, retryResponseIdentity, {
  proposal: { intention: 'retry after storage recovers', action: { id: 'revision-action', targetId: 'self' } }
})), /simulated decision ledger write failure/); checks++;
rejectDecisionWrite = false;
const retriedAcceptance = decisionFailureRuntime.acceptDecisionResponse(retryEnvelope, Object.assign({}, retryResponseIdentity, {
  proposal: { intention: 'retry after storage recovers', action: { id: 'revision-action', targetId: 'self' } }
}));
ok(retriedAcceptance.ok, 'failed acceptance persistence leaves the pending envelope intact for retry');
const beforeFailedIntentionCommitRevision = decisionFailureRuntime.diagnostics().worldRevision;
rejectDecisionWrite = true;
assert.throws(() => decisionFailureRuntime.commitDecisionProposal(retryEnvelope.decisionId), /simulated decision ledger write failure/); checks++;
rejectDecisionWrite = false;
ok(decisionFailureRuntime.diagnostics().worldRevision === beforeFailedIntentionCommitRevision &&
  !decisionFailureRuntime.mindContext(fixtureId, envelopeSituation).entity.activeIntentions.some(item => item.decisionId === retryEnvelope.decisionId) &&
  !decisionFailureRuntime.journal().some(event => event.type === 'mind-intention-formed'),
  'failed intention checkpoint leaves mind, journal, and world revision unchanged');
ok(decisionFailureBase.load().state.decisionLedger.entries.some(entry =>
  entry.envelope.decisionId === retryEnvelope.decisionId && entry.status === 'accepted'),
  'failed intention checkpoint preserves the prior accepted decision record');
const recoveredIntentionCommit = decisionFailureRuntime.commitDecisionProposal(retryEnvelope.decisionId);
ok(recoveredIntentionCommit.ok, 'the accepted intention can be safely retried after storage recovers');

const acceptedSaved = decisionBaseStore.load();
ok(acceptedSaved.ok && acceptedSaved.state.decisionLedger.entries.some(entry => entry.envelope.decisionId === durableEnvelope.decisionId && entry.status === 'committed'),
  'runtime persists the accepted proposal and its committed intention before consuming the decision');
const recoveredReplay = recoveredDecisionRuntime.acceptDecisionResponse(durableEnvelope, Object.assign({}, durableResponseIdentity, {
  proposal: { intention: 'resume the eligible action', action: { id: 'revision-action', targetId: 'self' } }
}));
ok(!recoveredReplay.ok && recoveredReplay.stale, 'durably settled decisions reject replay after restart');
revisionSeedRuntime.leaveMarrow(800);
const revisionSnapshot = revisionSeedRuntime.snapshot();
ok(revisionSnapshot.worldRevision === revisionSeedRuntime.diagnostics().worldRevision,
  'authoritative world revision survives a paused snapshot boundary');
const revisionRestored = Runtime.createRuntime(revisionSnapshot);
ok(revisionRestored.diagnostics().worldRevision === revisionSeedRuntime.diagnostics().worldRevision,
  'authoritative world revision survives runtime restoration');


const resourceFiles = {};
const resourceStore = Persistence.createSaveStore({
  readFile: name => resourceFiles[name] || '',
  writeFile: (name, value) => { resourceFiles[name] = value; return true; }
}, { prefix: 'runtime-resource-test' });
const resourceRuntime = Runtime.createRuntime(testSeed, { saveStore: resourceStore });
assert.throws(() => resourceRuntime.applyResourceTransaction({
  transactionId: 'stillness-resource-write', expectedRevision: 0, action: 'open-account',
  account: { id: 'blocked', owner: 'test', resource: 'grain', unit: 'sacks', balance: 1, sourceReference: 'tests/runtime.test.js' }
}), /not active/); checks++;
Runtime.REQUIRED_READINESS.forEach(component => resourceRuntime.markReady(component, Readiness.createTestEvidence(component)));
resourceRuntime.activate(true, 900);
resourceRuntime.enterMarrow(900);
const resourceSource = 'tests/runtime.test.js#explicit-fixture';
const accountWrite = resourceRuntime.applyResourceTransaction({
  transactionId: 'runtime-resource-open', expectedRevision: 0, action: 'open-account',
  account: { id: 'fixture-grain', owner: fixtureId, resource: 'grain', unit: 'sacks', balance: 10, sourceReference: resourceSource }
});
ok(accountWrite.ok && resourceRuntime.resourceLedger().accounts[0].balance === 10,
  'resource account creation commits through the active runtime');
const reservationWrite = resourceRuntime.applyResourceTransaction({
  transactionId: 'runtime-resource-reserve', expectedRevision: 1, action: 'reserve',
  accountId: 'fixture-grain', reservationId: 'fixture-reservation', deedId: 'deed:fixture',
  amount: 6, sourceReference: resourceSource
});
ok(reservationWrite.ok && resourceRuntime.resourceLedger().accounts[0].reserved === 6,
  'resource reservation is recorded without consuming the balance');
const repeatedReservation = resourceRuntime.applyResourceTransaction({
  transactionId: 'runtime-resource-reserve', expectedRevision: 1, action: 'reserve',
  accountId: 'fixture-grain', reservationId: 'fixture-reservation', deedId: 'deed:fixture',
  amount: 6, sourceReference: resourceSource
});
ok(repeatedReservation.replayed, 'replayed resource transaction returns the prior result without double-reserving');
const resourceBeforeFailedCommit = resourceRuntime.resourceLedger();
const resourceWorldRevision = resourceRuntime.diagnostics().worldRevision;
const resourceEventCount = resourceRuntime.journal().length;
const resourceCommit = resourceRuntime.applyResourceTransaction({
  transactionId: 'runtime-resource-commit', expectedRevision: 2, action: 'commit',
  reservationId: 'fixture-reservation'
});
ok(resourceCommit.ok && resourceRuntime.resourceLedger().accounts[0].balance === 4 &&
  resourceRuntime.resourceLedger().accounts[0].reserved === 0,
  'resource consumption commits the reservation and balance atomically');
const resourceRecovery = Runtime.loadRuntime(resourceStore);
ok(resourceRecovery.ok && resourceRecovery.runtime.resourceLedger().accounts[0].balance === 4 &&
  resourceRecovery.runtime.resourceLedger().reservations[0].status === 'committed',
  'resource balances and reservation state survive runtime restart');
resourceRuntime.leaveMarrow(901);


const deedFiles = {};
const deedStore = Persistence.createSaveStore({
  readFile: name => deedFiles[name] || '',
  writeFile: (name, value) => { deedFiles[name] = value; return true; }
}, { prefix: 'runtime-deed-test' });
const deedSource = 'tests/runtime.test.js#deed-fixture';
const deedRegistry = ProcessResolvers.createRegistry([{
  type: 'runtime-deed-fixture', version: '1.0.0', sourceReferences: [deedSource],
  determinismContract: 'replay-verified-v1', resolve() { return { events: [] }; }
}]);
const deedRuntime = Runtime.createRuntime(testSeed, { saveStore: deedStore, processResolvers: deedRegistry });
Runtime.REQUIRED_READINESS.forEach(component => deedRuntime.markReady(component, Readiness.createTestEvidence(component)));
deedRuntime.activate(true, 1000);
deedRuntime.enterMarrow(1000);
const deedAccount = deedRuntime.applyResourceTransaction({
  transactionId: 'deed-account-open', expectedRevision: 0, action: 'open-account',
  account: { id: 'deed-grain-account', owner: fixtureId, resource: 'grain', unit: 'sacks', balance: 5, sourceReference: deedSource }
});
ok(deedAccount.ok, 'Deed fixture begins with an explicitly sourced resource account');
const deed = { id: 'deed:runtime-fixture' };
const deedContract = {
  schemaVersion: 1, deedId: deed.id, sourceReferences: [deedSource],
  actorEligibility: [{ rule: 'test fixture eligibility', sourceReference: deedSource }],
  prerequisites: [],
  resourceReservations: [{ resource: 'grain', amount: 2, unit: 'sacks', payer: fixtureId, sourceReference: deedSource }],
  resourceSettlement: { onComplete: 'commit', onCancel: 'release', onFailure: 'release', sourceReference: deedSource },
  duration: { minimumMs: 1, maximumMs: 100, sourceReference: deedSource },
  interruption: { policy: 'pause', sourceReference: deedSource },
  failureModes: [{ condition: 'test failure', outcome: 'blocked', sourceReference: deedSource }],
  effects: [{ operation: 'emit-event', target: 'fixture', value: {}, sourceReference: deedSource }],
  atomicity: { boundary: 'single-transaction', rollbackComplete: true,
    rollbackOperations: [{ operation: 'undo-fixture', target: 'fixture', sourceReference: deedSource }] },
  resolver: { type: 'runtime-deed-fixture', version: '1.0.0', sourceReferences: [deedSource] }
};
const deedRegistered = deedRuntime.registerDeedExecution(deed, deedContract, 'runtime-execution-1');
ok(deedRegistered.ok && deedRegistered.execution.status === 'ready',
  'exactly authorized Deed lifecycle is registered through a durable runtime transaction');
const deedStarted = deedRuntime.transitionDeedExecution('runtime-execution-1', { action: 'start', expectedRevision: 0 });
ok(deedStarted.ok && deedStarted.execution.status === 'running' &&
  deedRuntime.resourceLedger().accounts[0].reserved === 2,
  'Deed start and all declared resource reservations commit atomically');
const deedPaused = deedRuntime.transitionDeedExecution('runtime-execution-1', { action: 'pause', expectedRevision: 1 });
ok(deedPaused.ok && deedPaused.execution.status === 'paused',
  'Deed pause is persisted with revision checking');
assert.throws(() => deedRuntime.transitionDeedExecution('runtime-execution-1', { action: 'complete', expectedRevision: 2 }), /resolver effects and resource settlement/); checks++;
const deedRecovery = Runtime.loadRuntime(deedStore, { processResolvers: deedRegistry });
ok(deedRecovery.ok && deedRecovery.runtime.deedExecutions()[0].status === 'paused' &&
  deedRecovery.runtime.resourceLedger().accounts[0].reserved === 2,
  'Deed lifecycle and reserved resources survive durable runtime recovery');
const deedCancelled = deedRuntime.transitionDeedExecution('runtime-execution-1', { action: 'cancel', expectedRevision: 2 });
ok(deedCancelled.ok && deedCancelled.execution.status === 'cancelled' &&
  deedRuntime.resourceLedger().accounts[0].reserved === 0 &&
  deedRuntime.resourceLedger().accounts[0].balance === 5,
  'Deed cancellation releases reserved resources without consuming the balance in the same checkpoint');
deedRuntime.leaveMarrow(1000);

console.log('unified runtime: ' + checks + ' checks passed');
