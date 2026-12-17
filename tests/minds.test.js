// Mind Bible schema, persistence, and context-isolation tests.
const assert = require('assert');
const Minds = require('../app/src/main/assets/simulation/minds.js');
let checks = 0;
function ok(value, message) { assert.ok(value, message); checks++; }

const mortal = Minds.createMindBible({
  entityId: 'person-frosthold-001',
  cognitionMode: 'mortal',
  sourceRevision: 'canon-main',
  identity: { name: 'Test Miller', kind: 'person', developerNote: 'hidden', beliefSystem: 'The river remembers.' },
  nature: { source: 'canon-derived', note: 'Human; no invented biography.' },
  personality: { patience: 'unknown' },
  drives: { immediate: ['secure food'] },
  capabilities: { eligible: ['speak', 'walk'] },
  memories: [{
    id: 'memory-1', eventId: 'world:1', worldTimeMs: 10,
    source: 'direct-experience', content: 'Saw the mill wheel stop.'
  }],
  knowledge: [{
    id: 'knowledge-1', acquiredAtMs: 10, basis: 'direct',
    sourceEventId: 'world:1', content: 'The mill wheel stopped.'
  }],
  hiddenDeveloperNote: 'must never be copied'
});
ok(mortal.schemaVersion === 1 && mortal.entityId === 'person-frosthold-001', 'Mind Bible has a version and stable entity identity');
ok(mortal.memories.length === 1 && mortal.memories[0].eventId === 'world:1', 'memories retain event provenance');
ok(!Object.prototype.hasOwnProperty.call(mortal, 'hiddenDeveloperNote'), 'unrecognized out-of-world fields are discarded');

const next = Minds.addMemory(mortal, {
  id: 'memory-2', eventId: 'world:2', worldTimeMs: 20,
  source: 'communication', content: 'A neighbor reported a broken axle.'
});
ok(next.memories.length === 2 && next.revision === mortal.revision + 1, 'new lived information persists as a versioned memory');
ok(mortal.memories.length === 1, 'memory update does not mutate prior saved state');
const learned = Minds.addKnowledge(next, {
  id: 'knowledge-2', acquiredAtMs: 21, basis: 'reported',
  sourceEventId: 'world:3', content: 'The north road may be blocked.'
});
ok(learned.knowledge[1].basis === 'reported', 'knowledge records distinguish hearsay from direct knowledge');
assert.throws(() => Minds.addMemory(mortal, {
  id: 'bad', eventId: 'world:4', worldTimeMs: 20, source: 'invented',
  content: 'Unsupported memory'
}), /memory source/); checks++;
assert.throws(() => Minds.addKnowledge(mortal, {
  id: 'bad', acquiredAtMs: 20, basis: 'omniscient', content: 'secret'
}), /knowledge basis/); checks++;


const fs = require('fs');
const path = require('path');
const World = require('../app/src/main/assets/world.js');
const CanonIndex = require('../app/src/main/assets/simulation/canon-index.js');
const worldDocs = fs.readdirSync(path.join(__dirname, '..', 'world'))
  .filter(name => /^\d\d_.*\.md$/.test(name)).sort()
  .map(name => World.parse('world/' + name, fs.readFileSync(path.join(__dirname, '..', 'world', name), 'utf8')));
const canonIndex = CanonIndex.build(worldDocs, World);
const seeded = Minds.createCanonMindBibles(canonIndex.all(), { sourceRevision: canonIndex.revision });
const byName = name => seeded.find(bible => bible.identity.name === name);
const aldricBible = byName('Aldric Varrow III');
const dreadBible = byName('Dread');
const luxnaBible = byName('Luxna');
const yoreBible = byName('Yore');
const tallowBible = byName('Tallow');
const choirBible = byName('The Choir');
ok(aldricBible && aldricBible.cognitionMode === 'mortal', 'canon seeding creates mortal Mind Bibles from named living people');
ok(aldricBible.knowledge[0].basis === 'believed' && aldricBible.memories.length === 0, 'mortal canon knowledge is fallible and no pre-start lived memories are invented');
ok(dreadBible && dreadBible.cognitionMode === 'being', 'individual beings receive the canon-specific being cognition mode');
ok(luxnaBible.perception.hiddenMindAwareness.includes('Luxna alone'), 'Luxna retains its unique hidden-mind awareness');
ok(!dreadBible.perception.hiddenMindAwareness.includes('Luxna alone'), 'other beings do not receive Luxna-only awareness');
ok(yoreBible && yoreBible.cognitionMode === 'creature' && yoreBible.identity.species === 'Leviathan', 'Leviathans receive their own creature mind model');
ok(tallowBible && tallowBible.cognitionMode === 'creature', 'named yoked creatures receive individual minds without human cognition assumptions');
ok(choirBible && choirBible.cognitionMode === 'distributed-mind', 'the Mycel Choir receives one distributed-mind Bible');
ok(!byName('The Observer') && !byName('The Ancients (group)') && !byName('Rowan Lamplighter'), 'Observer, collective reference, and historical dead are not seeded as living AI minds');
assert.throws(() => Minds.createCanonMindBible(canonIndex.resolve('08 > The Observer'), { sourceRevision: canonIndex.revision }), /not an AI-driven living individual/); checks++;

const mortalContext = Minds.buildContext(mortal, {
  worldTimeMs: 25,
  location: 'Frosthold mill',
  immediateConditions: { wheelStatus: 'stopped' },
  perceivedEntities: [{ id: 'neighbor-1', visibleAction: 'approaching' }, { id: 'person-frosthold-001', visibleAction: 'self' }],
  eligibleActions: [{ id: 'inspect', targetIds: ['person-frosthold-001', 'neighbor-1'] }, { id: 'ask', targetIds: ['neighbor-1'] }],
  worldAwareness: ['secret global fact'],
  observerInspection: { target: 'king', privateThoughts: ['secret'] },
  globalWorldState: { hiddenWar: true },
  provider: { apiKey: 'never-copy' }
});
ok(mortalContext.entity.id === 'self', 'mind context uses a private self alias instead of the canonical entity ID');
ok(!mortalContext.situation.perceivedEntities.some(item => item.id === 'self'), 'a mind does not perceive itself as an external entity');
ok(mortalContext.situation.eligibleActions[0].targetIds[0] === 'self', 'self-target actions use the private self alias');
const mortalJson = JSON.stringify(mortalContext);
ok(!mortalJson.includes('secret global fact') && !mortalJson.includes('hiddenWar'), 'ordinary mind cannot receive global or privileged Observer knowledge');
ok(!mortalJson.includes('apiKey') && !mortalJson.includes('provider') && !mortalJson.includes('developerNote'), 'provider, credential, and nested implementation metadata never enter context');
ok(mortalContext.entity.memories[0].content === 'Saw the mill wheel stop.', 'mind receives its own memories');
ok(mortalContext.entity.identity.beliefSystem === 'The river remembers.', 'in-world belief systems are preserved in context');
ok(mortalContext.situation.eligibleActions.length === 2, 'mind receives only the eligible action list supplied by the rules engine');
ok(!Object.prototype.hasOwnProperty.call(mortalContext, 'responseContract'), 'out-of-world orchestration instructions are not exposed in an inhabitant perspective context');

const being = Minds.createMindBible({
  entityId: 'being-001', cognitionMode: 'being',
  identity: { name: 'Test Being', selfUnderstanding: 'godlike' },
  nature: { source: 'canon-derived' }
});
const beingContext = Minds.buildContext(being, {
  worldTimeMs: 30,
  worldAwareness: [{ place: 'Frosthold', event: 'winter stores counted', entityId: 'being-001' }],
  observerInspection: { interface: 'hidden' },
  runtime: { simulation: true }
});
const beingJson = JSON.stringify(beingContext);
ok(beingContext.worldAwareness.length === 1, 'being receives the explicit canon-defined world-awareness channel');
ok(beingContext.worldAwareness[0].entityId === 'self', 'world-wide awareness cannot leak the being canonical self identifier');
ok(!beingJson.includes('observerInspection') && !beingJson.includes('runtime'), 'being omniscience does not expose Observer or implementation metadata');

const animal = Minds.createMindBible({
  entityId: 'fox-001', cognitionMode: 'creature',
  identity: { name: 'Greyroot fox', kind: 'fox' },
  nature: { cognition: 'species-appropriate', source: 'creature-canon' },
  perception: { senses: ['smell', 'hearing'] }
});
const animalContext = Minds.buildContext(animal, {
  perceivedEntities: [{ scent: 'fresh carrion', direction: 'downwind' }],
  eligibleActions: ['approach cautiously', 'withdraw']
});
ok(animalContext.entity.nature.cognition === 'species-appropriate', 'non-human minds preserve their own cognition model');

const network = Minds.createMindBible({
  entityId: 'mycel-choir-001', cognitionMode: 'distributed-mind',
  identity: { name: 'Connected choir' },
  nature: { structure: 'one connected mind' }
});
const networkContext = Minds.buildContext(network, { networkPerception: [{ thread: 'connected' }] });
ok(networkContext.networkPerception.length === 1, 'distributed mind receives its distinct network perception channel');

const plantedContext = Minds.buildContext(mortal, {
  incomingThoughts: [{ content: 'Consider the locked eastern gate.' }],
  observerThoughtEvent: { source: 'observer', hidden: true }
});
ok(plantedContext.incomingThoughts[0].experience === 'unexplained-internal-thought', 'planted thought is represented as an experienced thought');
ok(!JSON.stringify(plantedContext).includes('observer'), 'planted thought provenance is not exposed to the inhabitant');
const interventionMemory = Minds.addMemory(mortal, {
  id: 'memory-intervention', eventId: 'world:5', worldTimeMs: 30,
  source: 'observer-intervention', content: 'An unfamiliar idea occurred.'
});
const interventionContext = Minds.buildContext(interventionMemory, {});
ok(interventionContext.entity.memories[1].source === 'direct-experience', 'privileged intervention provenance is concealed from the mind');

assert.throws(() => Minds.createMindBible({
  entityId: 'bad', cognitionMode: 'mortal', identity: {}
}), /in-world name/); checks++;
assert.throws(() => Minds.createMindBible({
  entityId: 'bad', cognitionMode: 'omniscient', identity: { name: 'Bad' }
}), /unsupported cognition/); checks++;

console.log('Mind Bible runtime: ' + checks + ' checks passed');
