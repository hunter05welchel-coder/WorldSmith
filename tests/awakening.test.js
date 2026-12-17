const assert = require('assert');
const Awakening = require('../app/src/main/assets/simulation/awakening.js');
const EventProjection = require('../app/src/main/assets/simulation/event-projection.js');
const Minds = require('../app/src/main/assets/simulation/minds.js');

const entities = [
  { id: 'mind:creature', type: 'creature', kind: 'creature', name: 'Ashwing', fields: [], links: [] },
  { id: 'mind:choir', type: 'distributed-mind', kind: 'distributed-mind', name: 'The Choir', fields: [], links: [] },
  { id: 'mind:mortal', type: 'person', kind: 'person', name: 'Ari', fields: [], links: [] }
];
const base = {
  schemaVersion: 1, sourceRevision: 'canon-test', revision: 1,
  identity: { name: 'Ari', biography: 'A long remembered past.', canonConnections: [{ entityId: 'other' }], alsoKnownAs: 'The Miller' },
  nature: { kind: 'person', origin: 'Born in the valley', familyAndRelationships: 'Has a family', bondSummary: 'Close bonds', allies: 'Friends', enemies: 'Rivals' },
  perception: { home: 'The old mill', sensoryDescription: 'Sharp hearing' },
  personality: { temperament: 'Patient' }, drives: { goals: 'Protect the valley' },
  capabilities: { skills: 'Can weave and repair', magic: '' },
  voice: { languages: 'Varric', speechHabits: 'Uses local idioms' },
  relationships: [{ entityId: 'other', type: 'friend' }],
  memories: [{ id: 'old-memory', eventId: 'old-world:1', content: 'I remember my family.', source: 'direct-experience', worldTimeMs: 0 }],
  knowledge: [{ id: 'old-knowledge', content: 'The mill is north of the river.', basis: 'direct', acquiredAtMs: 0 }],
  activeIntentions: [{ id: 'old-intention', goal: 'Return home' }],
  conditions: { health: 'healthy', currentSituation: 'Standing by the river' }
};
const minds = [
  Object.assign({}, base, { entityId: 'mind:mortal', cognitionMode: 'mortal' }),
  Object.assign({}, base, { entityId: 'mind:creature', cognitionMode: 'creature', identity: { name: 'Ashwing' }, nature: { kind: 'creature' } }),
  Object.assign({}, base, { entityId: 'mind:choir', cognitionMode: 'distributed-mind', identity: { name: 'The Choir' }, nature: { kind: 'distributed-mind' } })
];
const prepared = Awakening.prepare({
  worldId: 'awakening-test', worldTimeMs: 0, nextEventSequence: 1,
  entities, mindBibles: minds
});
assert.strictEqual(prepared.event.type, Awakening.EVENT_TYPE);
assert.strictEqual(prepared.transitions.length, 3, 'every seeded mind receives an individual transition');
assert.deepStrictEqual(prepared.event.targetIds, ['mind:choir', 'mind:creature', 'mind:mortal'], 'transition ordering is stable by mind identity');
assert.strictEqual(prepared.event.payload.memoryTransitionCount, 3);
const committedEvent = Object.assign({}, prepared.event, { id: 'awakening-test:1', sequence: 1 });
const projected = EventProjection.projectEvent(committedEvent);
assert.strictEqual(projected.renderability, 'described', 'the opening event carries a private mental-communication scene projection');
assert.strictEqual(projected.presentation.effects.length, 3, 'each waking mind receives its own presentation target');
assert.ok(!JSON.stringify(prepared.event).includes('A power greater than you'), 'private message content is not copied into the shared event journal');
for (const transition of prepared.transitions) {
  const bible = transition.nextBible;
  assert.strictEqual(bible.memories.length, 1, 'all pre-awakening memories are erased and only the new message remains');
  assert.strictEqual(bible.knowledge.length, 0, 'all pre-awakening acquired knowledge is erased');
  assert.strictEqual(bible.relationships.length, 0, 'remembered relationship knowledge is cleared');
  assert.strictEqual(bible.activeIntentions.length, 0, 'pre-awakening intentions do not survive memory loss');
  assert.strictEqual(bible.memories[0].eventId, 'awakening-test:1');
  assert.ok(!bible.memories[0].id.includes(bible.entityId), 'memory identifiers do not leak the canonical entity name');
  assert.strictEqual(bible.memories[0].source, 'communication');
  assert.strictEqual(bible.memories[0].visibility, 'recipient-only', 'the new communication is private to its receiving mind');
  assert.ok(bible.memories[0].content.includes('mysteriously dissolved'));
  assert.ok(bible.memories[0].content.includes('wiped away your memories'));
  assert.ok(bible.memories[0].content.includes('how you came to be here'), 'the message addresses confusion about location and circumstances');
  assert.strictEqual(bible.personality.temperament, 'Patient', 'present temperament remains');
  assert.strictEqual(bible.nature.description, '', 'biographical descriptions are not retained as remembered self-knowledge');
  assert.strictEqual(bible.capabilities.skills, '', 'memory-dependent learned skills are not restored as remembered knowledge');
  assert.strictEqual(bible.identity.selfNameKnown, false, 'a remembered name is not restored as self-knowledge');
  assert.ok(!bible.memories[0].content.includes(bible.identity.name), 'the higher power does not reveal the recipient name in the message');
  assert.strictEqual(bible.revision, 2);
}
assert.ok(prepared.transitions.find(item => item.entityId === 'mind:creature').nextBible.memories[0].content.includes('Your life and awareness'));
assert.ok(prepared.transitions.find(item => item.entityId === 'mind:choir').nextBible.memories[0].content.includes('distributed awareness'));
const transitionedBibles = prepared.transitions.map(item => item.nextBible);
assert.strictEqual(Awakening.isCompleted([committedEvent], transitionedBibles, entities), true);
assert.strictEqual(Awakening.isCompleted([], minds, entities), false);
assert.throws(() => Awakening.recover([], transitionedBibles, entities), /without its authoritative journal event/, 'orphaned waking memories block a second wipe');
const partialBibles = transitionedBibles.map(item => JSON.parse(JSON.stringify(item)));
const partialRecipient = partialBibles.find(item => item.entityId === 'mind:choir');
partialRecipient.memories = [];
const recovery = Awakening.recover([committedEvent], partialBibles, entities);
assert.strictEqual(recovery.complete, false, 'incomplete first-waking delivery is detected');
assert.strictEqual(recovery.transitions.length, 1, 'only the missing recipient is resumed');
assert.strictEqual(recovery.transitions[0].nextBible.revision, partialRecipient.revision + 1);
assert.strictEqual(recovery.transitions[0].nextBible.memories.length, 1, 'recovery adds exactly one private message');
const recoveredBibles = partialBibles.map(item => {
  const recovered = recovery.transitions.find(transition => transition.entityId === item.entityId);
  return recovered ? recovered.nextBible : item;
});
assert.strictEqual(Awakening.isCompleted([committedEvent], recoveredBibles, entities), true, 'recovered delivery becomes complete without repeating other minds');
assert.throws(() => Awakening.recover([committedEvent],
  transitionedBibles.filter(item => item.entityId !== 'mind:creature'), entities),
  /cannot be safely reconstructed/, 'custom Mind Bibles are never silently replaced with a generic canonical reconstruction');

const canonicalMinds = entities.map(entity => Minds.createCanonMindBible(entity, { sourceRevision: 'canon-test' }));
const canonicalPrepared = Awakening.prepare({
  worldId: 'canonical-awakening', worldTimeMs: 0, nextEventSequence: 1,
  entities, mindBibles: canonicalMinds
});
const canonicalEvent = Object.assign({}, canonicalPrepared.event, { id: 'canonical-awakening:1', sequence: 1 });
const canonicalTransitions = canonicalPrepared.transitions.map(item => item.nextBible);
const canonicalRecovery = Awakening.recover([canonicalEvent],
  canonicalTransitions.filter(item => item.entityId !== 'mind:creature'), entities);
assert.strictEqual(canonicalRecovery.transitions.length, 1, 'a missing canon-seeded Mind Bible is reconstructed from matching canonical source');
assert.strictEqual(canonicalRecovery.transitions[0].reconstructed, true);
assert.strictEqual(canonicalRecovery.transitions[0].nextBible.memories.length, 1);
const newbornEntity = { id: 'mind:newborn', type: 'person', stateKind: 'simulation-generated' };
const newbornBible = Object.assign({}, base, { entityId: newbornEntity.id, cognitionMode: 'mortal', revision: 1, memories: [], knowledge: [], relationships: [], activeIntentions: [] });
assert.strictEqual(Awakening.isCompleted([committedEvent], recoveredBibles.concat([newbornBible]), entities.concat([newbornEntity])), true,
  'minds born after the curse dissolves are not incorrectly treated as missing first-waking recipients');
const laterActiveEntity = { id: 'mind:later-active', type: 'person', kind: 'person', name: 'Later Active', active: true, stateKind: 'canon-source', fields: [], links: [] };
const laterActiveBible = Object.assign({}, base, { entityId: laterActiveEntity.id, cognitionMode: 'mortal', revision: 1, memories: [], knowledge: [], relationships: [], activeIntentions: [] });
assert.strictEqual(Awakening.isCompleted([committedEvent], recoveredBibles.concat([newbornBible, laterActiveBible]),
  entities.concat([newbornEntity, laterActiveEntity])), true,
  'the original recipient manifest does not expand when previously inactive canon entities become active later');
const unsafePartial = JSON.parse(JSON.stringify(partialRecipient));
unsafePartial.revision += 1;
unsafePartial.memories.push({ id: 'later-memory', eventId: 'awakening-test:2', content: 'Later experience', source: 'direct-experience', worldTimeMs: 1 });
assert.throws(() => Awakening.recover([committedEvent], partialBibles.map(item =>
  item.entityId === 'mind:choir' ? unsafePartial : item), entities), /cannot be safely resumed/);
assert.throws(() => Awakening.prepare({
  worldId: 'awakening-test', worldTimeMs: 0, nextEventSequence: 1,
  entities, mindBibles: [minds[0], minds[0]]
}), /duplicate awakening Mind Bible/);
assert.throws(() => Awakening.prepare({
  worldId: 'awakening-test', worldTimeMs: 0, nextEventSequence: 1,
  entities, mindBibles: [Object.assign({}, minds[0], { entityId: 'missing' })]
}), /no world entity/);
assert.throws(() => Awakening.prepare({
  worldId: 'awakening-test', worldTimeMs: 0, nextEventSequence: 1,
  entities, mindBibles: minds.slice(1)
}), /eligible living mind is missing/);
assert.throws(() => Awakening.prepare({
  worldId: 'awakening-test', worldTimeMs: 0, nextEventSequence: 1,
  entities, mindBibles: minds.map(item => item.entityId === 'mind:mortal'
    ? Object.assign({}, item, { cognitionMode: 'creature' }) : item)
}), /cognition mode/);
assert.throws(() => Awakening.prepare({
  worldId: 'awakening-test', worldTimeMs: 0, nextEventSequence: 1,
  entities: entities.map(item => item.id === 'mind:mortal'
    ? Object.assign({}, item, { fields: [{ label: 'Alive / dead / unknown', value: 'dead' }] }) : item),
  mindBibles: minds
}), /living status/);
console.log('Stillness awakening: all checks passed');
