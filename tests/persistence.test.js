// Two-slot save recovery and commit-order tests.
const assert = require('assert');
const Persistence = require('../app/src/main/assets/simulation/persistence.js');
let checks = 0;
function ok(value, message) { assert.ok(value, message); checks++; }

function memoryAdapter() {
  const files = Object.create(null);
  return {
    files,
    failName: null,
    readFile(name) { return files[name] || ''; },
    writeFile(name, value) {
      if (this.failName === name) return false;
      files[name] = value;
      return true;
    }
  };
}

const io = memoryAdapter();
const store = Persistence.createSaveStore(io);
ok(!store.load().ok, 'empty storage has no save');
const first = store.save({ world: 'Marrow', day: 1, people: [{ id: 'p1' }] });
ok(first.generation === 1 && first.slot === 'a', 'first save initializes slot A');
const second = store.save({ world: 'Marrow', day: 2, people: [{ id: 'p1' }, { id: 'p2' }] });
ok(second.generation === 2 && second.slot === 'b', 'second save writes the alternate slot');
const loaded = store.load();
ok(loaded.ok && loaded.state.day === 2 && !loaded.recovered, 'manifest loads the latest committed save');

const names = store.files();
const slotB = JSON.parse(io.files[names.b]);
slotB.payload = JSON.stringify({ world: 'Corrupted', day: 999 });
io.files[names.b] = JSON.stringify(slotB);
const recovered = store.load();
ok(recovered.ok && recovered.state.day === 1 && recovered.recovered, 'checksum failure recovers the previous committed generation');

const interruptedIo = memoryAdapter();
const interruptedStore = Persistence.createSaveStore(interruptedIo, { prefix: 'interrupted' });
interruptedStore.save({ day: 1 });
interruptedIo.failName = interruptedStore.files().manifest;
assert.throws(() => interruptedStore.save({ day: 2 }), /durable write failed/); checks++;
interruptedIo.failName = null;
const afterInterruptedCommit = interruptedStore.load();
ok(afterInterruptedCommit.ok && afterInterruptedCommit.state.day === 1, 'failed manifest commit leaves the previous save authoritative');
const retried = interruptedStore.save({ day: 3 });
ok(retried.generation === 2 && interruptedStore.load().state.day === 3, 'save can safely retry after an interrupted commit');

const damaged = memoryAdapter();
const damagedStore = Persistence.createSaveStore(damaged, { prefix: 'damaged' });
damagedStore.save({ day: 4 });
damaged.files[damagedStore.files().manifest] = '{broken';
const recoveredWithoutManifest = damagedStore.load();
ok(recoveredWithoutManifest.ok && recoveredWithoutManifest.state.day === 4 && recoveredWithoutManifest.recovered, 'valid slots can recover a damaged manifest');

assert.throws(() => Persistence.createSaveStore({}, {}), /adapter/); checks++;
ok(Persistence.checksum('marrow') === Persistence.checksum('marrow'), 'checksum is deterministic');
ok(Persistence.checksum('marrow') !== Persistence.checksum('Marrow'), 'checksum detects changed payload text');

console.log('simulation persistence: ' + checks + ' checks passed');
