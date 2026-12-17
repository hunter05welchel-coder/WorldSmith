const assert = require('assert');
const Projection = require('../app/src/main/assets/simulation/event-projection.js');
let checks = 0;
const ok = (value, message) => { assert.ok(value, message); checks++; };

const committed = {
  id: 'marrow:4',
  sequence: 4,
  worldTimeMs: 26000,
  type: 'journey-progress',
  recordClass: 'objective',
  actorIds: ['person:a'],
  targetIds: ['place:b'],
  causeIds: ['marrow:3'],
  location: { regionId: 'canon:03:heartlands', x: 12.5, y: 44 },
  payload: {
    privateRuntimeField: 'must not leak',
    presentation: {
      action: 'travel',
      phase: 'in-progress',
      summary: 'A traveler advances along the established route.',
      durationMs: 1800,
      path: [{ x: 10, y: 20 }, { x: 12.5, y: 44 }],
      effects: [{ kind: 'dust', intensity: 0.2, privateRuntimeField: 'hidden effect metadata' }],
      dialogue: [{ speakerId: 'person:a', text: 'Keep moving.', privateRuntimeField: 'hidden dialogue metadata' }]
    }
  }
};
const projected = Projection.projectEvent(committed);
ok(projected.eventId === 'marrow:4' && projected.sequence === 4, 'projection preserves committed event identity and sequence');
ok(projected.worldTimeMs === 26000 && projected.type === 'journey-progress', 'projection preserves authoritative world time and type');
ok(projected.actorIds[0] === 'person:a' && projected.targetIds[0] === 'place:b', 'projection preserves stable actor and target IDs');
ok(projected.causeIds[0] === 'marrow:3', 'projection preserves causal ancestry');
ok(projected.presentation.action === 'travel' && projected.presentation.path.length === 2, 'projection carries explicit authored movement data');
ok(projected.renderability === 'described', 'explicit presentation data is marked described');
ok(!JSON.stringify(projected).includes('must not leak'), 'unrecognized runtime payload fields are not copied into presentation');
ok(!JSON.stringify(projected).includes('hidden effect metadata') && !JSON.stringify(projected).includes('hidden dialogue metadata'), 'nested effect and dialogue metadata is allowlisted');
projected.presentation.path[0].x = 999;
ok(committed.payload.presentation.path[0].x === 10, 'presentation projection is detached from authoritative journal data');

const dataOnlyEvent = {
  id: 'marrow:5', sequence: 5, worldTimeMs: 26001, type: 'ordinary-event',
  actorIds: [], targetIds: [], causeIds: [], payload: { facts: 'committed only' }
};
const dataOnly = Projection.projectEvent(dataOnlyEvent);
ok(dataOnly.renderability === 'data-only' && dataOnly.presentation === null, 'events without authored visual data are not assigned invented scenes');
ok(Projection.projectBatch([committed, dataOnlyEvent], 3).length === 2, 'batch projection returns ordered events after a durable cursor');
assert.throws(() => Projection.projectBatch([committed], 4), /strictly ordered/); checks++;
assert.throws(() => Projection.projectBatch([dataOnlyEvent, committed], 0), /strictly ordered/); checks++;
assert.throws(() => Projection.projectEvent(Object.assign({}, committed, { sequence: 0 })), /positive integer/); checks++;
assert.throws(() => Projection.projectEvent(Object.assign({}, committed, { actorIds: 'person:a' })), /must be an array/); checks++;
assert.throws(() => Projection.projectEvent(Object.assign({}, committed, { payload: { presentation: { durationMs: -1 } } })), /duration/); checks++;
assert.throws(() => Projection.projectEvent(Object.assign({}, committed, { payload: { presentation: { dialogue: [{ text: 'No speaker' }] } } })), /speaker ID/); checks++;
assert.throws(() => Projection.projectEvent(Object.assign({}, committed, { payload: { presentation: { path: [{ x: 1, y: NaN }] } } })), /finite numbers/); checks++;

console.log('event projection: ' + checks + ' checks passed');
