// Observer focus and thought planting tests. These are isolated primitives, not app integration.
const assert = require('assert');
const Core = require('../app/src/main/assets/simulation/core.js');
const Observer = require('../app/src/main/assets/simulation/observer.js');
let checks = 0;
const ok = (value, message) => { assert.ok(value, message); checks++; };

const registry = Core.createEntityRegistry([
  { id: 'peasant-001', type: 'person', name: 'Unnamed peasant', mind: { thoughts: ['work'] }, location: 'Frosthold' },
  { id: 'fox-001', type: 'animal', species: 'fox', location: 'Frosthold outskirts' },
  { id: 'bloodbirch-001', type: 'plant', species: 'bloodbirch', location: 'Greyroot' },
  { id: 'relic-001', type: 'relic', name: 'Test relic', location: 'Sink' },
  { id: 'ancient-001', type: 'being', name: 'Test being', location: 'cosmic-space' },
  { id: 'stone-001', type: 'object', name: 'Unremarkable stone' },
  { id: 'mycel-001', type: 'distributed-mind', name: 'Test network', location: 'Greyroot' }
]);
const journal = Core.createEventJournal('observer-test');
const before = registry.get('peasant-001');
const focused = Observer.inspect(registry, journal, 'peasant-001');
ok(focused.entity.id === 'peasant-001' && focused.access === 'observer-only', 'Observer can focus an ordinary mortal');
ok(focused.readOnly && JSON.stringify(registry.get('peasant-001')) === JSON.stringify(before), 'inspection is read-only');
ok(Observer.inspect(registry, journal, 'fox-001').entity.type === 'animal', 'Observer can focus an animal');
ok(Observer.inspect(registry, journal, 'bloodbirch-001').entity.type === 'plant', 'Observer can focus a plant');
ok(Observer.inspect(registry, journal, 'relic-001').entity.type === 'relic', 'Observer can focus a relic');
ok(Observer.inspect(registry, journal, 'ancient-001').entity.type === 'being', 'Observer can focus a being');
ok(Observer.inspect(registry, journal, 'stone-001').entity.type === 'object', 'Observer can focus an ordinary object');
ok(Observer.inspect(registry, journal, 'mycel-001').entity.type === 'distributed-mind', 'Observer can focus a distributed mind');

const planted = Observer.plantThought(registry, journal, {
  targetId: 'stone-001',
  thought: 'A possibility has been placed here.',
  worldTimeMs: 50
});
ok(planted.event.type === 'observer-thought-planted', 'thought planting creates a distinct world event');
ok(planted.event.actorIds[0] === 'observer' && planted.event.targetIds[0] === 'stone-001', 'intervention provenance identifies source and target');
ok(planted.target.observerThoughts[0].content === 'A possibility has been placed here.', 'thought is attached to any target category');
ok(Observer.inspect(registry, journal, 'stone-001').history.length === 1, 'the intervention appears in the target history');
ok(Observer.inspect(registry, journal, 'stone-001').entity.observerThoughts[0].eventId === planted.event.id, 'thought and journal event share one durable identity');
ok(registry.get('peasant-001').observerThoughts === undefined, 'planting into one target does not affect another');
assert.throws(() => Observer.inspect(registry, journal, 'missing'), /unknown entity/); checks++;
assert.throws(() => Observer.plantThought(registry, journal, { targetId: 'missing', thought: 'x', worldTimeMs: 60 }), /unknown entity/); checks++;
assert.throws(() => Observer.plantThought(registry, journal, { targetId: 'peasant-001', thought: '', worldTimeMs: 60 }), /thought/); checks++;
assert.throws(() => Observer.plantThought(registry, journal, { targetId: 'peasant-001', thought: 'x', worldTimeMs: -1 }), /world time/); checks++;
console.log('Observer primitives: ' + checks + ' checks passed');
