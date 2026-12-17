const assert = require('assert');
const fs = require('fs');
const path = require('path');
const World = require('../app/src/main/assets/world.js');
const CanonIndex = require('../app/src/main/assets/simulation/canon-index.js');
const Seed = require('../app/src/main/assets/simulation/stillness-seed.js');
const Runtime = require('../app/src/main/assets/simulation/runtime.js');
const Persistence = require('../app/src/main/assets/simulation/persistence.js');
const Lifecycle = require('../app/src/main/assets/simulation/lifecycle-controller.js');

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
assert.strictEqual(controller.onAppBackground().suspended, false);
assert.strictEqual(store.load().ok, false, 'Stillness source canon is not persisted as mutable runtime state');
assert.strictEqual(typeof controller.activate, 'undefined', 'app lifecycle boundary exposes no activation approval');
assert.strictEqual(typeof controller.markReady, 'undefined', 'app lifecycle boundary cannot manufacture readiness evidence');
controller.onAppForeground();
assert.strictEqual(controller.lifecycle(), 'stillness', 'foregrounding never activates or advances the world');
controller.dispose();

const live = Runtime.createRuntime(seed, { saveStore: store });
Runtime.REQUIRED_READINESS.forEach(key => live.markReady(key, 'verified-lifecycle-test:' + key));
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

const mismatch = Lifecycle.createLifecycleController;
assert.throws(() => mismatch({
  initialSnapshot: seed, saveStore: store, expectedWorldId: seed.worldId,
  expectedCanonRevision: 'different-canon-revision', isMapActive: () => false,
  monotonicNow: () => 0
}), /seed identity/);
console.log('lifecycle controller: 18 checks passed');
