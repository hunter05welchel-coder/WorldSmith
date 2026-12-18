const assert = require('assert');
const Budget = require('../app/src/main/assets/simulation/provider-budget.js');
const seed = () => Budget.create({ period: '2026-12', limitMicros: 20_000_000 });
assert.throws(() => Budget.create({ period: '2026-12', currency: 'EUR', limitMicros: 1 }), /currency must be USD/);
assert.throws(() => Budget.create({ period: '2026-12', limitMicros: 1, reservations: {} }), /reservations must be an array/);
let budget = seed();
let reserved = Budget.reserve(budget, {
  reservationId: 'r-1', idempotencyKey: 'decision-1', providerId: 'provider-a', maxCostMicros: 8_000_000
});
budget = reserved.budget;
assert.strictEqual(reserved.reused, false);
assert.strictEqual(Budget.totals(budget).availableMicros, 12_000_000);
const duplicate = Budget.reserve(budget, {
  reservationId: 'r-1', idempotencyKey: 'decision-1', providerId: 'provider-a', maxCostMicros: 8_000_000
});
assert.strictEqual(duplicate.reused, true);
assert.throws(() => Budget.reserve(budget, {
  reservationId: 'r-x', idempotencyKey: 'decision-1', providerId: 'provider-b', maxCostMicros: 1
}), /different reservation details/);
assert.throws(() => Budget.reserve(budget, {
  reservationId: 'r-2', idempotencyKey: 'decision-2', providerId: 'provider-b', maxCostMicros: 12_000_001
}), /hard limit/);
budget = Budget.markUncertain(budget, 'r-1', 'provider timed out after request transmission');
assert.strictEqual(Budget.totals(budget).reservedMicros, 8_000_000);
assert.throws(() => Budget.release(budget, 'r-1', 'unknown provider outcome'), /definitely unsent/);
budget = Budget.settle(budget, 'r-1', 3_500_000, { inputTokens: 100, outputTokens: 50 });
assert.strictEqual(Budget.totals(budget).spentMicros, 3_500_000);
assert.strictEqual(Budget.totals(budget).availableMicros, 16_500_000);
assert.throws(() => Budget.settle(budget, 'r-1', 1, {}), /only an active reservation/);
assert.strictEqual(Budget.validate(budget).ok, true);
assert.throws(() => Budget.settle(Budget.reserve(seed(), { reservationId: 'r-4', idempotencyKey: 'd-4', providerId: 'provider-a', maxCostMicros: 10 }).budget, 'r-4', 5, { rawResponse: 'must not be persisted' }), /unsupported provider usage field/);
const released = Budget.release(Budget.reserve(seed(), {
  reservationId: 'r-3', idempotencyKey: 'decision-3', providerId: 'provider-a', maxCostMicros: 2_000_000
}).budget, 'r-3', 'request was not transmitted');
assert.strictEqual(Budget.totals(released).availableMicros, 20_000_000);
assert.strictEqual(Budget.validate({
  schemaVersion: 1, period: '2026-12', currency: 'USD', limitMicros: 1,
  reservations: [{ reservationId: 'x', idempotencyKey: 'x', providerId: 'p', maxCostMicros: 2, status: 'reserved', actualCostMicros: null }]
}).ok, false);
assert.strictEqual(Budget.validate({ schemaVersion: 1, period: '2026-12', currency: 'USD', limitMicros: 10, reservations: [{ reservationId: 'x', idempotencyKey: 'x', providerId: 'p', maxCostMicros: 5, status: 'settled', actualCostMicros: 1, usage: { rawResponse: 'secret' } }] }).ok, false);
console.log('provider budget ledger: all checks passed');
