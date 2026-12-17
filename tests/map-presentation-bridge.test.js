const assert = require('assert');
const Spatial = require('../app/src/main/assets/simulation/spatial-state.js');
const Bridge = require('../app/src/main/assets/simulation/map-presentation-bridge.js');
let checks = 0;
const ok = (value, message) => { assert.ok(value, message); checks++; };

let active = false;
let mapActive = true;
let advances = 0;
const mapUpdates = [];
let frame = {
  worldId: 'marrow',
  lifecycle: 'stillness',
  insideMarrow: false,
  worldTimeMs: 0,
  spatialState: Spatial.createState('marrow', 'canon-r1')
};
const runtime = {
  lifecycle: () => frame.lifecycle,
  presentationFrame: () => JSON.parse(JSON.stringify(frame)),
  advance(monotonicMs) {
    advances++;
    frame.worldTimeMs = monotonicMs;
    frame.spatialState.worldTimeMs = monotonicMs;
    return { worldTimeMs: monotonicMs, processed: [] };
  }
};
const map = { setSpatialState: state => mapUpdates.push(state) };
const bridge = Bridge.createMapPresentationBridge(runtime, map, { isMapActive: () => mapActive });

ok(bridge.publish().reason === 'world-not-active', 'bridge refuses to publish while runtime remains in Stillness');
ok(mapUpdates.length === 0, 'Stillness presentation cannot reach the mounted map');
frame.lifecycle = 'active';
frame.insideMarrow = true;
ok(bridge.publish().published, 'active runtime frame publishes its validated spatial state');
ok(mapUpdates.length === 1, 'first committed presentation frame is delivered once');
ok(bridge.publish().reason === 'unchanged', 'identical world-time and event-cursor frames are not resent');

mapUpdates[0].worldTimeMs = 999;
ok(frame.spatialState.worldTimeMs === 0, 'map receives a detached clone rather than mutable runtime state');

mapActive = false;
const blocked = bridge.advance(10, () => ({ updates: [], events: [] }));
ok(!blocked.advanced && blocked.reason === 'map-not-active' && advances === 0, 'background or non-map views cannot advance through the bridge');

mapActive = true;
const advanced = bridge.advance(10, () => ({ updates: [], events: [] }));
ok(advanced.advanced && advanced.presentation.published, 'foreground map advancement publishes the resulting committed frame');
ok(frame.worldTimeMs === 10 && mapUpdates[1].worldTimeMs === 10, 'published frame carries the exact runtime clock');

const stale = JSON.parse(JSON.stringify(frame));
stale.worldTimeMs = 9;
stale.spatialState.worldTimeMs = 9;
runtime.presentationFrame = () => stale;
assert.throws(() => bridge.publish(), /stale spatial presentation frame/); checks++;

runtime.presentationFrame = () => Object.assign({}, frame, {
  worldId: 'other-world',
  spatialState: Object.assign({}, frame.spatialState, { worldId: 'other-world' })
});
assert.throws(() => bridge.publish(), /cannot change world or canon revision/); checks++;

runtime.presentationFrame = () => frame;
bridge.dispose();
assert.throws(() => bridge.publish(), /disposed/); checks++;
ok(bridge.lastPublished() === null, 'disposing the bridge clears its publication cursor');

assert.throws(() => Bridge.createMapPresentationBridge(runtime, map, {}), /active-map predicate/); checks++;
console.log('Map presentation bridge checks passed: ' + checks);
