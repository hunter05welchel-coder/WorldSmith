const assert = require('assert');
const fs = require('fs');
const path = require('path');
const World = require('../app/src/main/assets/world.js');
const CanonIndex = require('../app/src/main/assets/simulation/canon-index.js');
const Seed = require('../app/src/main/assets/simulation/stillness-seed.js');
const Snapshots = require('../app/src/main/assets/simulation/snapshot.js');
let checks = 0;
function ok(value, message) { assert.ok(value, message); checks++; }

const worldDir = path.join(__dirname, '..', 'world');
const docs = fs.readdirSync(worldDir)
  .filter(name => /^\d\d_.*\.md$/.test(name))
  .sort()
  .map(name => World.parse('world/' + name, fs.readFileSync(path.join(worldDir, name), 'utf8')));
const index = CanonIndex.build(docs, World);
const snapshot = Seed.createStillnessSnapshot(index, { worldId: 'marrow-test', engineVersion: '0.1.0' });
ok(snapshot.activationState === 'stillness', 'initial source snapshot remains in Stillness');
ok(Object.isFrozen(snapshot) && Object.isFrozen(snapshot.entities) && Object.isFrozen(snapshot.entities[0]), 'Stillness snapshot and nested source records are immutable');
ok(snapshot.worldElapsedMs === 0 && snapshot.worldFractionalMs === 0, 'initial world time is exactly zero');
ok(snapshot.entities.length === index.count, 'every indexed canon entry shares one snapshot identity');
ok(snapshot.canonRevision === index.revision, 'snapshot records the exact canonical source revision');
ok(snapshot.journal.length === 0 && snapshot.processes.length === 0 && snapshot.relationships.length === 0, 'no events, processes, or unsupported relationships are invented');
ok(snapshot.mindBibles.length > 50, 'every eligible named living individual, being, Leviathan, creature, and distributed choir receives a canon-derived Mind Bible');
ok(snapshot.mindBibles.some(bible => bible.identity.name === 'Mara Venn'), 'named mortal inhabitants receive their own persistent mind');
ok(snapshot.mindBibles.some(bible => bible.identity.name === 'Dread' && bible.cognitionMode === 'being'), 'each individual being receives the being cognition mode');
ok(snapshot.mindBibles.some(bible => bible.identity.name === 'Yore' && bible.cognitionMode === 'creature'), 'Leviathans receive individual creature minds');
ok(snapshot.mindBibles.some(bible => bible.identity.name === 'The Choir' && bible.cognitionMode === 'distributed-mind'), 'the connected Mycel choir receives one distributed mind');
ok(!snapshot.mindBibles.some(bible => ['The Observer', 'The Ancients (group)', 'Rowan Lamplighter'].includes(bible.identity.name)), 'Observer, collective references, and historical dead do not receive inhabitant minds');
ok(snapshot.mindBibles.every(bible => bible.memories.length === 0), 'no lived memories are invented before world time begins');
ok(Snapshots.validateSnapshot(snapshot).ok, 'Stillness snapshot passes the save-envelope validator');
const millcross = snapshot.entities.find(entity => entity.id === index.idFor('04', 'Millcross'));
ok(millcross && millcross.mapPin.x === 30.2 && millcross.stateKind === 'canon-source', 'map place and source snapshot share the same entity record');
assert.throws(() => Seed.createStillnessSnapshot(null), /identity index/); checks++;

console.log('Stillness seed: ' + checks + ' checks passed');
