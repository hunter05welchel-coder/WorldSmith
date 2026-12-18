const assert = require('assert');
const Persistence = require('../app/src/main/assets/simulation/persistence.js');
const BudgetStore = require('../app/src/main/assets/simulation/provider-budget-store.js');
const files = {};
const adapter = {
  readFile: name => files[name] || '',
  writeFile: (name, value) => { files[name] = value; return true; }
};
const store = BudgetStore.createStore(adapter, { prefix: 'provider-budget-test' });
const initialized = store.initialize('2026-12', 25_000_000);
assert.strictEqual(initialized.generation, 1);
const reservation = store.reserve({
  reservationId: 'reserve-1', idempotencyKey: 'decision-1', providerId: 'provider-a', maxCostMicros: 10_000_000
});
assert.strictEqual(reservation.generation, 2);
const recovered = BudgetStore.createStore(adapter, { prefix: 'provider-budget-test' }).load();
assert.strictEqual(recovered.ok, true);
assert.strictEqual(recovered.budget.reservations[0].status, 'reserved');
const duplicate = store.reserve({
  reservationId: 'reserve-1', idempotencyKey: 'decision-1', providerId: 'provider-a', maxCostMicros: 10_000_000
});
assert.strictEqual(duplicate.reused, true);
store.markUncertain('reserve-1', 'provider response timed out');
store.settle('reserve-1', 6_000_000, { inputTokens: 500, outputTokens: 100 });
assert.strictEqual(store.load().budget.reservations[0].status, 'settled');
assert.strictEqual(store.load().budget.reservations[0].actualCostMicros, 6_000_000);
assert.throws(() => store.initialize('2027-01', 25_000_000), /already initialized/);

const failingFiles = {};
const base = Persistence.createSaveStore({
  readFile: name => failingFiles[name] || '',
  writeFile: (name, value) => { failingFiles[name] = value; return true; }
}, { prefix: 'provider-budget-failure' });
let failWrites = false;
const failingStore = BudgetStore.createStore({
  readFile: name => failingFiles[name] || '',
  writeFile: (name, value) => { if (failWrites) throw new Error('simulated budget write failure'); failingFiles[name] = value; return true; }
}, { prefix: 'provider-budget-failure' });
failingStore.initialize('2026-12', 5_000_000);
failWrites = true;
assert.throws(() => failingStore.reserve({
  reservationId: 'reserve-fail', idempotencyKey: 'decision-fail', providerId: 'provider-a', maxCostMicros: 2_000_000
}), /simulated budget write failure/);
failWrites = false;
const afterFailure = failingStore.load();
assert.strictEqual(afterFailure.ok, true);
assert.strictEqual(afterFailure.budget.reservations.length, 0);
console.log('durable provider budget store: all checks passed');
