const assert = require('assert');
const Ledger = require('../app/src/main/assets/simulation/resource-ledger.js');
const ref = 'world/20_deeds.md#explicit-resource-rule';
let ledger = Ledger.createLedger();
const open = { transactionId: 'tx-open', expectedRevision: 0, action: 'open-account', account: {
  id: 'account:test-owner:grain', owner: 'test-owner', resource: 'grain', unit: 'sacks',
  balance: 12, sourceReference: ref
}};
const opened = Ledger.transact(ledger, open);
ledger = opened.ledger;
assert.strictEqual(ledger.accounts[0].balance, 12);
assert.strictEqual(Ledger.transact(ledger, open).replayed, true);
assert.throws(() => Ledger.transact(ledger, Object.assign({}, open, { account: Object.assign({}, open.account, { balance: 99 }) })), /reused with different contents/);
const reserve = { transactionId: 'tx-reserve', expectedRevision: 1, action: 'reserve', accountId: 'account:test-owner:grain',
  reservationId: 'reservation:deed-1:grain', deedId: 'deed:explicit-test', amount: 8, sourceReference: ref };
ledger = Ledger.transact(ledger, reserve).ledger;
assert.strictEqual(ledger.accounts[0].reserved, 8);
assert.strictEqual(ledger.accounts[0].balance - ledger.accounts[0].reserved, 4);
assert.throws(() => Ledger.transact(ledger, { transactionId: 'tx-over', expectedRevision: 2, action: 'reserve',
  accountId: 'account:test-owner:grain', reservationId: 'reservation:too-much', deedId: 'deed:test', amount: 5, sourceReference: ref }), /insufficient/);
assert.throws(() => Ledger.transact(ledger, Object.assign({}, reserve, { transactionId: 'tx-stale', expectedRevision: 1 })), /revision conflict/);
const commit = { transactionId: 'tx-commit', expectedRevision: 2, action: 'commit', reservationId: 'reservation:deed-1:grain' };
ledger = Ledger.transact(ledger, commit).ledger;
assert.strictEqual(ledger.accounts[0].balance, 4);
assert.strictEqual(ledger.accounts[0].reserved, 0);
assert.strictEqual(ledger.reservations[0].status, 'committed');
assert.throws(() => Ledger.transact(ledger, { transactionId: 'tx-double', expectedRevision: 3, action: 'commit', reservationId: reserve.reservationId }), /not pending/);
const reserve2 = { transactionId: 'tx-reserve-2', expectedRevision: 3, action: 'reserve', accountId: 'account:test-owner:grain',
  reservationId: 'reservation:deed-2:grain', deedId: 'deed:explicit-test-2', amount: 3, sourceReference: ref };
ledger = Ledger.transact(ledger, reserve2).ledger;
ledger = Ledger.transact(ledger, { transactionId: 'tx-release', expectedRevision: 4, action: 'release', reservationId: reserve2.reservationId }).ledger;
assert.strictEqual(ledger.accounts[0].balance, 4);
assert.strictEqual(ledger.accounts[0].reserved, 0);
assert.strictEqual(ledger.reservations[1].status, 'released');
assert.ok(Ledger.validateLedger(ledger).ok);
assert.throws(() => Ledger.createLedger(Object.assign({}, ledger, { accounts: [Object.assign({}, ledger.accounts[0], { reserved: 99 })] })), /reserved resources exceed/);

const batchBase = Ledger.createLedger();
const batch = Ledger.transactBatch(batchBase, [
  { transactionId: 'batch-open', expectedRevision: 0, action: 'open-account', account: {
    id: 'batch-account', owner: 'batch-owner', resource: 'water', unit: 'litres',
    balance: 20, sourceReference: ref
  }},
  { transactionId: 'batch-reserve', expectedRevision: 1, action: 'reserve',
    accountId: 'batch-account', reservationId: 'batch-reservation', deedId: 'deed:batch',
    amount: 5, sourceReference: ref }
]);
assert.strictEqual(batch.ledger.revision, 2);
assert.strictEqual(batch.ledger.accounts[0].reserved, 5);
assert.throws(() => Ledger.transactBatch(batchBase, [
  { transactionId: 'batch-open-fail', expectedRevision: 0, action: 'open-account', account: {
    id: 'batch-fail-account', owner: 'batch-owner', resource: 'water', unit: 'litres',
    balance: 2, sourceReference: ref
  }},
  { transactionId: 'batch-reserve-fail', expectedRevision: 1, action: 'reserve',
    accountId: 'batch-fail-account', reservationId: 'batch-fail-reservation', deedId: 'deed:batch',
    amount: 3, sourceReference: ref }
]), /insufficient/);
assert.strictEqual(batchBase.accounts.length, 0, 'failed batch leaves its input ledger untouched');
console.log('resource ledger: all checks passed');
