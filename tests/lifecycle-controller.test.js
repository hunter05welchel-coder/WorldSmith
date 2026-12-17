const assert = require('assert');
const fs = require('fs');
const path = require('path');
const World = require('../app/src/main/assets/world.js');
const CanonIndex = require('../app/src/main/assets/simulation/canon-index.js');
const Seed = require('../app/src/main/assets/simulation/stillness-seed.js');
const Runtime = require('../app/src/main/assets/simulation/runtime.js');
const Persistence = require('../app/src/main/assets/simulation/persistence.js');
const Lifecycle = require('../app/src/main/assets/simulation/lifecycle-controller.js');
const Readiness = require('../app/src/main/assets/simulation/readiness-evidence.js');

const docs = fs.readdirSync(path.join(__dirname, '..', 'world'))
  .filter(name => /^\d\d_.*\.md$/.test(name)).sort()
  .map(name => World.parse('world/' + name, fs.readFileSync(path.join(__dirname, '..', 'world', name), 'utf8')));
const index = CanonIndex.build(docs, World);
const seed = Seed.createStillnessSnapshot(index, { worldId: 'lifecycle-test', engineVersion: '0.1.0' });
const files = Object.create(null);
const store = Persistence.createSaveStore({
  readFile: name => files[name] || '',
  writeFile: (name, value) => { files[name] = value; return true; }
}, { prefix: 'lifecycle-test' });
let mapActive = false, now = 100;
const create = () => Lifecycle.createLifecycleController({
  initialSnapshot: seed, saveStore: store, expectedWorldId: seed.worldId,
  expectedCanonRevision: seed.canonRevision, isMapActive: () => mapActive,
  monotonicNow: () => now
});

let controller = create();
assert.strictEqual(controller.lifecycle(), 'stillness');
assert.strictEqual(controller.diagnostics().runtime.worldTimeMs, 0);
assert.strictEqual(controller.enterMap().entered, false, 'Stillness cannot enter the living map');
mapActive = true;
const stillnessMapUpdates = [];
const stillnessConnection = controller.connectMap({ setSpatialState: state => stillnessMapUpdates.push(state) });
assert.strictEqual(stillnessConnection.publish().reason, 'world-not-active', 'the mounted-map bridge cannot publish Stillness as a living runtime');
assert.strictEqual(stillnessMapUpdates.length, 0, 'Stillness never reaches the mutable spatial renderer');
assert.strictEqual(typeof stillnessConnection.advance, 'undefined', 'the lifecycle boundary does not expose a simulation advancement capability');
stillnessConnection.dispose();
mapActive = false;
assert.strictEqual(controller.onAppBackground().suspended, false);
assert.strictEqual(store.load().ok, false, 'Stillness source canon is not persisted as mutable runtime state');
assert.strictEqual(typeof controller.activate, 'undefined', 'app lifecycle boundary exposes no activation approval');
assert.strictEqual(typeof controller.markReady, 'undefined', 'app lifecycle boundary cannot manufacture readiness evidence');
controller.onAppForeground();
assert.strictEqual(controller.lifecycle(), 'stillness', 'foregrounding never activates or advances the world');
controller.dispose();

const live = Runtime.createRuntime(seed, { saveStore: store });
Runtime.REQUIRED_READINESS.forEach(key => live.markReady(key, Readiness.createTestEvidence(key)));
live.activate(true, now);
live.enterMarrow(now);
now += 25;
live.leaveMarrow(now);
assert.strictEqual(store.load().ok, true, 'only a previously approved and suspended runtime is durably saved');

controller = create();
assert.strictEqual(controller.lifecycle(), 'paused', 'restore returns to suspended state, never active');
assert.strictEqual(controller.restoreInfo().restored, true);
assert.strictEqual(controller.enterMap().entered, false, 'restored runtime cannot enter while map is inactive');
mapActive = true;
now += 5000;
assert.strictEqual(controller.enterMap().entered, true, 'explicit map entry resumes an already approved world');
assert.strictEqual(controller.lifecycle(), 'active');
const publishedStates = [];
const liveConnection = controller.connectMap({ setSpatialState: state => publishedStates.push(state) });
assert.strictEqual(liveConnection.publish().published, true, 'an active, already-approved runtime publishes through the mounted-map connection');
assert.strictEqual(publishedStates.length, 1, 'the mounted map receives one detached active spatial frame');
assert.strictEqual(typeof liveConnection.advance, 'undefined', 'the app-facing connection cannot advance world time');
liveConnection.dispose();
mapActive = false;
now += 30;
const hidden = controller.onAppBackground();
assert.strictEqual(hidden.suspended, true, 'backgrounding an active map suspends and checkpoints');
assert.strictEqual(controller.lifecycle(), 'paused');
const savedTime = controller.diagnostics().runtime.worldTimeMs;
controller.onAppForeground();
assert.strictEqual(controller.lifecycle(), 'paused', 'foregrounding does not resume time');
assert.strictEqual(controller.diagnostics().runtime.worldTimeMs, savedTime, 'no offline catch-up occurs');
controller.dispose();

const wrongCanon = Runtime.loadRuntime(store, {
  expectedWorldId: seed.worldId,
  expectedCanonRevision: 'different-canon-revision',
  requirePaused: true
});
assert.strictEqual(wrongCanon.ok, false, 'restore rejects a canon revision mismatch');
assert.match(wrongCanon.errors.join(' '), /canon revision/);
const wrongWorld = Runtime.loadRuntime(store, {
  expectedWorldId: 'another-world',
  expectedCanonRevision: seed.canonRevision,
  requirePaused: true
});
assert.strictEqual(wrongWorld.ok, false, 'restore rejects a world identity mismatch');
const corruptFiles = { 'corrupt-save-a.json': '{not-json' };
const corruptStore = Persistence.createSaveStore({
  readFile: name => corruptFiles[name] || '',
  writeFile: (name, value) => { corruptFiles[name] = value; return true; }
}, { prefix: 'corrupt' });
assert.throws(() => Lifecycle.createLifecycleController({
  initialSnapshot: seed, saveStore: corruptStore, expectedWorldId: seed.worldId,
  expectedCanonRevision: seed.canonRevision, isMapActive: () => false,
  monotonicNow: () => 0
}), /refusing to replace potentially recoverable world history/);
const stillnessSave = Persistence.createSaveStore({
  readFile: name => '',
  writeFile: () => true
}, { prefix: 'empty-stillness' });
assert.throws(() => Lifecycle.createLifecycleController({
  initialSnapshot: seed, saveStore: stillnessSave, expectedWorldId: seed.worldId,
  expectedCanonRevision: 'different-canon-revision', isMapActive: () => false,
  monotonicNow: () => 0
}), /seed identity/);
console.log('lifecycle controller: all checks passed');
