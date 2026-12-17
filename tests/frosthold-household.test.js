// Deterministic tests for the Frosthold household vertical slice.
const assert = require('assert');
const Slice = require('../app/src/main/assets/simulation/frosthold-household.js');
const Persistence = require('../app/src/main/assets/simulation/persistence.js');
let checks = 0;
function ok(value, message) { assert.ok(value, message); checks++; }

const initial = Slice.createHousehold({
  worldId: 'slice-test',
  householdId: 'generated-household',
  members: 3,
  food: 10,
  fuel: 6,
  assumptions: { foodPerMemberPerDay: 2, fuelPerMemberPerDay: 1, severeColdFuelMultiplier: 2 }
});
ok(initial.provenance.household.includes('runtime-generated'), 'household is explicitly runtime-generated');
ok(initial.provenance.note.includes('not established canon'), 'scenario values cannot be mistaken for canon');
ok(initial.stores.food === 10 && initial.stores.fuel === 6, 'scenario stores initialize from explicit inputs');

const day1 = Slice.advanceDay(initial, { severeCold: false });
ok(day1.day === 1, 'one update advances exactly one simulation day');
ok(day1.stores.food === 4 && day1.stores.fuel === 3, 'ordinary day consumes configured household stores');
ok(day1.events.length === 3, 'daily consumption and day completion are journaled');
ok(initial.day === 0 && initial.stores.food === 10, 'advancing state does not mutate its input');

const day2 = Slice.advanceDay(day1, { severeCold: true });
ok(day2.stores.food === 0 && day2.stores.fuel === 0, 'severe cold raises fuel demand and stores never become negative');
ok(day2.needs.foodShortfallDays === 1 && day2.needs.coldExposureDays === 1, 'unmet food and fuel needs are tracked separately');
ok(day2.events.some(e => e.type === 'food-shortfall') && day2.events.some(e => e.type === 'fuel-shortfall'), 'shortfalls create distinct records');

const day3 = Slice.advanceDay(day2, { severeCold: false });
ok(day3.needs.foodShortfallDays === 2 && day3.needs.coldExposureDays === 2, 'consecutive shortages accumulate by need');
ok(day3.events[day3.events.length - 1].sequence === day3.events.length, 'event sequence remains monotonic');

const conditions = [{ severeCold: false }, { severeCold: true }, { severeCold: false }, { severeCold: true }];
const a = Slice.runDays(initial, 4, conditions);
const b = Slice.runDays(initial, 4, conditions);
ok(JSON.stringify(a) === JSON.stringify(b), 'same starting state and conditions produce identical history');
ok(a.events.length === 12, 'four days preserve all generated daily records');

const workStarted = Slice.beginProvisioning(initial, {
  id: 'gather-food-1',
  resource: 'food',
  amount: 8,
  durationDays: 2,
  inputs: { fuel: 1 }
});
ok(workStarted.stores.fuel === 5 && workStarted.jobs.length === 1, 'provisioning reserves its required inputs when it begins');
ok(workStarted.jobs[0].elapsedDays === 0 && workStarted.events[workStarted.events.length - 1].type === 'provisioning-started', 'new work begins with a durable event and zero elapsed days');
const activeWorkSave = Slice.restore(Slice.snapshot(workStarted));
ok(JSON.stringify(activeWorkSave) === JSON.stringify(workStarted), 'active work survives snapshot and restore');
const workDay1 = Slice.advanceDay(workStarted, { severeCold: false });
ok(workDay1.jobs[0].elapsedDays === 1 && workDay1.stores.food === 4, 'work progresses by one day without producing early');
const workInterrupted = Slice.advanceDay(workDay1, { severeCold: false, interruptedWorkIds: ['gather-food-1'] });
ok(workInterrupted.jobs[0].elapsedDays === 1 && workInterrupted.stores.food === 0, 'interruption preserves progress and does not duplicate output');
ok(workInterrupted.events.some(e => e.type === 'provisioning-interrupted'), 'interrupted work is recorded');
const workComplete = Slice.advanceDay(workInterrupted, { severeCold: false });
ok(workComplete.jobs.length === 0 && workComplete.stores.food === 8, 'completed work adds its output exactly once and leaves no active job');
ok(workComplete.events.some(e => e.type === 'provisioning-completed'), 'completion is recorded with its outcome');

const cancelStarted = Slice.beginProvisioning(initial, {
  id: 'cut-fuel-1',
  resource: 'fuel',
  amount: 5,
  durationDays: 3,
  inputs: { food: 2, fuel: 1 }
});
const cancelled = Slice.cancelProvisioning(cancelStarted, 'cut-fuel-1');
ok(cancelled.stores.food === initial.stores.food && cancelled.stores.fuel === initial.stores.fuel, 'cancelling work returns reserved inputs');
ok(cancelled.jobs.length === 0 && cancelled.events[cancelled.events.length - 1].type === 'provisioning-cancelled', 'cancellation removes the job and records the return');
assert.throws(() => Slice.beginProvisioning(initial, { id: 'bad', resource: 'food', amount: 1, durationDays: 1, inputs: { fuel: 99 } }), /insufficient fuel/); checks++;
assert.throws(() => Slice.beginProvisioning(workStarted, { id: 'gather-food-1', resource: 'food', amount: 1, durationDays: 1 }), /duplicate work id/); checks++;
assert.throws(() => Slice.beginProvisioning(initial, { id: 'bad-resource', resource: 'water', amount: 1, durationDays: 1 }), /food or fuel/); checks++;
assert.throws(() => Slice.cancelProvisioning(initial, 'missing-work'), /not found/); checks++;

const savedFiles = {};
const adapter = {
  readFile: name => savedFiles[name] || '',
  writeFile: (name, value) => { savedFiles[name] = value; return true; }
};
const store = Persistence.createSaveStore(adapter, { prefix: 'frosthold-household-test' });
const savedActive = Slice.saveHousehold(store, workStarted);
const savedInterrupted = Slice.saveHousehold(store, workInterrupted);
ok(savedActive.generation === 1 && savedInterrupted.generation === 2 && savedActive.slot !== savedInterrupted.slot, 'household saves alternate durable slots');
const currentLoad = Slice.loadHousehold(store);
ok(currentLoad.ok && !currentLoad.recovered && JSON.stringify(currentLoad.state) === JSON.stringify(workInterrupted), 'latest household state loads with active interrupted work');
savedFiles[store.files()[savedInterrupted.slot]] = '{"corrupt":true}';
const recoveredLoad = Slice.loadHousehold(store);
ok(recoveredLoad.ok && recoveredLoad.recovered && recoveredLoad.generation === 1, 'corrupt newest household save falls back to previous generation');
ok(JSON.stringify(recoveredLoad.state) === JSON.stringify(workStarted), 'recovery restores the previous active job and its reserved inputs');
assert.throws(() => Slice.saveHousehold({}, initial), /must provide save/); checks++;
assert.throws(() => Slice.loadHousehold({}), /must provide load/); checks++;

const saved = Slice.snapshot(day2);
const restored = Slice.restore(saved);
ok(JSON.stringify(restored) === JSON.stringify(day2), 'household snapshot restores exact state and history');
assert.throws(() => Slice.restore(Object.assign({}, saved, { engineVersion: '99' })), /engine version/); checks++;
assert.throws(() => Slice.advanceDay(Object.assign({}, initial, { stores: { food: -1, fuel: 0 } })), /at least 0/); checks++;
assert.throws(() => Slice.runDays(initial, 10001), /bounded/); checks++;
assert.throws(() => Slice.createHousehold({ members: 0 }), /at least 1/); checks++;

console.log('Frosthold household slice: ' + checks + ' checks passed');
