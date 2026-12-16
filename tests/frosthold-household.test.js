// Deterministic tests for the Frosthold household vertical slice.
const assert = require('assert');
const Slice = require('../app/src/main/assets/simulation/frosthold-household.js');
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

const saved = Slice.snapshot(day2);
const restored = Slice.restore(saved);
ok(JSON.stringify(restored) === JSON.stringify(day2), 'household snapshot restores exact state and history');
assert.throws(() => Slice.restore(Object.assign({}, saved, { engineVersion: '99' })), /engine version/); checks++;
assert.throws(() => Slice.advanceDay(Object.assign({}, initial, { stores: { food: -1, fuel: 0 } })), /at least 0/); checks++;
assert.throws(() => Slice.runDays(initial, 10001), /bounded/); checks++;
assert.throws(() => Slice.createHousehold({ members: 0 }), /at least 1/); checks++;

console.log('Frosthold household slice: ' + checks + ' checks passed');
