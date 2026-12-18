/* Canon-neutral, integer-only resource accounting.
   Accounts exist only when explicitly supplied with provenance. */
(function (root) {
  'use strict';
  const clone = value => value == null ? value : JSON.parse(JSON.stringify(value));
  const text = (value, label) => {
    if (typeof value !== 'string' || !value.trim()) throw new Error(label + ' must be a non-empty string');
    return value.trim();
  };
  const integer = (value, label) => {
    if (!Number.isSafeInteger(value) || value < 0) throw new Error(label + ' must be a non-negative safe integer');
    return value;
  };
  function stable(value) {
    if (value === null || typeof value !== 'object') return JSON.stringify(value);
    if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
    return '{' + Object.keys(value).sort().map(key => JSON.stringify(key) + ':' + stable(value[key])).join(',') + '}';
  }
  function createLedger(input) {
    const source = input || { schemaVersion: 1, revision: 0, accounts: [], reservations: [], transactions: [] };
    if (source.schemaVersion !== 1 || !Number.isSafeInteger(source.revision) || source.revision < 0 ||
        !Array.isArray(source.accounts) || !Array.isArray(source.reservations) || !Array.isArray(source.transactions)) {
      throw new Error('resource ledger envelope is invalid');
    }
    const ledger = clone(source);
    const ids = new Set();
    ledger.accounts.forEach(account => {
      text(account.id, 'account ID'); text(account.owner, 'account owner');
      text(account.resource, 'resource ID'); text(account.unit, 'resource unit');
      text(account.sourceReference, 'account source reference');
      integer(account.balance, 'account balance'); integer(account.reserved, 'account reserved amount');
      if (account.reserved > account.balance) throw new Error('reserved resources exceed account balance: ' + account.id);
      if (ids.has(account.id)) throw new Error('duplicate resource account: ' + account.id);
      ids.add(account.id);
    });
    const reservationIds = new Set();
    const pendingByAccount = new Map();
    ledger.reservations.forEach(item => {
      text(item.id, 'reservation ID'); text(item.accountId, 'reservation account ID');
      text(item.deedId, 'reservation Deed ID'); text(item.sourceReference, 'reservation source reference');
      integer(item.amount, 'reservation amount');
      if (!['reserved', 'committed', 'released'].includes(item.status)) throw new Error('invalid reservation status');
      if (reservationIds.has(item.id)) throw new Error('duplicate reservation ID: ' + item.id);
      reservationIds.add(item.id);
      if (!ids.has(item.accountId)) throw new Error('reservation references unknown account: ' + item.accountId);
      if (item.status === 'reserved') pendingByAccount.set(item.accountId, (pendingByAccount.get(item.accountId) || 0) + item.amount);
    });
    ledger.accounts.forEach(account => {
      if ((pendingByAccount.get(account.id) || 0) !== account.reserved) throw new Error('pending reservations do not reconcile to reserved balance: ' + account.id);
    });
    const txIds = new Set();
    ledger.transactions.forEach(tx => {
      text(tx.id, 'transaction ID'); text(tx.fingerprint, 'transaction fingerprint');
      if (txIds.has(tx.id)) throw new Error('duplicate resource transaction ID: ' + tx.id);
      txIds.add(tx.id);
    });
    return ledger;
  }
  function transact(current, command) {
    const ledger = createLedger(current);
    if (!command || typeof command !== 'object' || Array.isArray(command)) throw new Error('resource transaction command is required');
    const idValue = text(command.transactionId, 'transaction ID');
    const fingerprint = stable(command);
    const prior = ledger.transactions.find(tx => tx.id === idValue);
    if (prior) {
      if (prior.fingerprint !== fingerprint) throw new Error('resource transaction ID was reused with different contents');
      return { ledger, replayed: true, result: clone(prior.result) };
    }
    if (command.expectedRevision !== ledger.revision) throw new Error('resource ledger revision conflict');
    const action = text(command.action, 'resource transaction action');
    const next = clone(ledger);
    let result;
    if (action === 'open-account') {
      const account = command.account;
      if (!account || typeof account !== 'object') throw new Error('explicit resource account is required');
      const normalized = {
        id: text(account.id, 'account ID'), owner: text(account.owner, 'account owner'),
        resource: text(account.resource, 'resource ID'), unit: text(account.unit, 'resource unit'),
        balance: integer(account.balance, 'account balance'), reserved: 0,
        sourceReference: text(account.sourceReference, 'account source reference')
      };
      if (next.accounts.some(item => item.id === normalized.id)) throw new Error('resource account already exists: ' + normalized.id);
      next.accounts.push(normalized); result = { accountId: normalized.id, balance: normalized.balance };
    } else if (action === 'reserve') {
      const accountId = text(command.accountId, 'account ID');
      const reservationId = text(command.reservationId, 'reservation ID');
      const amount = integer(command.amount, 'reservation amount');
      if (amount === 0) throw new Error('reservation amount must be greater than zero');
      const account = next.accounts.find(item => item.id === accountId);
      if (!account) throw new Error('unknown resource account: ' + accountId);
      if (next.reservations.some(item => item.id === reservationId)) throw new Error('reservation ID already exists: ' + reservationId);
      if (account.balance - account.reserved < amount) throw new Error('insufficient unreserved resources');
      const deedId = text(command.deedId, 'Deed ID');
      const sourceReference = text(command.sourceReference, 'reservation source reference');
      account.reserved += amount;
      next.reservations.push({ id: reservationId, accountId, deedId, amount, sourceReference, status: 'reserved' });
      result = { reservationId, status: 'reserved', amount };
    } else if (action === 'commit' || action === 'release') {
      const reservationId = text(command.reservationId, 'reservation ID');
      const reservation = next.reservations.find(item => item.id === reservationId);
      if (!reservation || reservation.status !== 'reserved') throw new Error('reservation is not pending: ' + reservationId);
      const account = next.accounts.find(item => item.id === reservation.accountId);
      if (!account || account.reserved < reservation.amount) throw new Error('resource reservation accounting is corrupt');
      account.reserved -= reservation.amount;
      if (action === 'commit') {
        if (account.balance < reservation.amount) throw new Error('resource balance cannot cover committed reservation');
        account.balance -= reservation.amount;
        reservation.status = 'committed';
      } else reservation.status = 'released';
      result = { reservationId, status: reservation.status, amount: reservation.amount, balance: account.balance };
    } else throw new Error('unsupported resource transaction action: ' + action);
    next.revision += 1;
    next.transactions.push({ id: idValue, fingerprint, revision: next.revision, result: clone(result) });
    return { ledger: createLedger(next), replayed: false, result };
  }
  function transactBatch(current, commands) {
    if (!Array.isArray(commands) || !commands.length) throw new Error('a non-empty resource transaction batch is required');
    let staged = createLedger(current);
    const results = [];
    let replayed = true;
    commands.forEach(command => {
      const result = transact(staged, command);
      staged = result.ledger;
      results.push(clone(result.result));
      replayed = replayed && result.replayed;
    });
    return { ledger: staged, replayed, results };
  }
  const API = { createLedger, transact, transactBatch, validateLedger(value) {
    try { createLedger(value); return { ok: true, errors: [] }; }
    catch (error) { return { ok: false, errors: [error.message] }; }
  }};
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationResourceLedger = API;
})(typeof window !== 'undefined' ? window : this);
