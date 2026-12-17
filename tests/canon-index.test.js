const assert = require('assert');
const fs = require('fs');
const path = require('path');
const World = require('../app/src/main/assets/world.js');
const CanonIndex = require('../app/src/main/assets/simulation/canon-index.js');
let checks = 0;
function ok(value, message) { assert.ok(value, message); checks++; }

const worldDir = path.join(__dirname, '..', 'world');
const docs = fs.readdirSync(worldDir)
  .filter(name => /^\d\d_.*\.md$/.test(name))
  .sort()
  .map(name => {
    const file = path.join(worldDir, name);
    return World.parse('world/' + name, fs.readFileSync(file, 'utf8'));
  });
const index = CanonIndex.build(docs, World);
ok(index.count > 100, 'canonical index includes the authored world entries');
const millcross = index.resolve('04 > Millcross');
ok(millcross && millcross.id === 'canon:04:millcross', 'places receive deterministic file-scoped IDs');
ok(millcross.mapPin && millcross.mapPin.x === 30.2 && millcross.mapPin.y === 54.1, 'map pin coordinates are carried with the same identity');
const mara = index.resolve('08 > Mara Venn');
ok(mara && mara.kind === 'person-being', 'named inhabitants receive person identity');
ok(mara.links.some(link => link.targetId === millcross.id), 'internal links resolve to the target entity ID');
ok(index.idFor('04', 'Millcross') === millcross.id, 'map and document references resolve to one ID');
ok(index.findByName('Mara Venn').length === 1, 'name lookup returns the matching canon entity');
const copy = index.get(millcross.id);
copy.name = 'Changed outside the index';
ok(index.get(millcross.id).name === 'Millcross', 'returned entities cannot mutate the source index');
const reversed = CanonIndex.build(docs.slice().reverse(), World);
ok(reversed.idFor('04', 'Millcross') === millcross.id, 'IDs do not depend on document load order');
ok(index.resolve('20 > Wash and Mend Clothing') === null, 'out-of-world Deed catalogues are not indexed as world entities');
ok(index.resolve('03 > no such place') === null, 'unknown references resolve safely to null');

const fixture = World.parse('world/04_identity-fixture.md', [
  '# 04 — Identity fixture',
  '## Places',
  '### A-B `[CANON]`',
  '- **Type:** Place',
  '### A B [CANON]',
  '- **Type:** Place',
  '### Draft Place `[DRAFT]`',
  '- **Type:** Place',
  '### Retired Place `[RETIRED]`',
  '- **Type:** Place'
].join('\n'));
const fixtureIndex = CanonIndex.build([fixture], World);
ok(fixtureIndex.idFor('04', 'A-B') !== fixtureIndex.idFor('04', 'A B'), 'slug collisions receive distinct deterministic IDs');
ok(fixtureIndex.resolve('04 > Draft Place') === null, 'draft entries are excluded from the living-world index');
ok(fixtureIndex.resolve('04 > Retired Place')?.active === false, 'retired entries remain inspectable but inactive');

console.log('Canon identity index: ' + checks + ' checks passed');
