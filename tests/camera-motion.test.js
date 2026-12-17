const assert = require('assert');
const { rebaseOrbitCamera, panScaleForDistance, keyboardPanSpeed } = require('../app/src/map/camera-motion.js');
let checks = 0;
function check(condition, message) { assert.ok(condition, message); checks++; }
function near(a, b) { return Math.abs(a - b) < 1e-9; }
function vectorNear(a, b) { return a.length === b.length && a.every((v, i) => near(v, b[i])); }

const pureRotation = rebaseOrbitCamera([0, 0, 10], [0, 0, 0], [10, 0, 0], [0, 0, 0]);
check(vectorNear(pureRotation.camera, [0, 0, 10]), 'pure look rotation keeps the camera world position fixed');
check(vectorNear(pureRotation.target, [-10, 0, 10]), 'pure look rotation points toward the rotated orbit direction');
const pan = rebaseOrbitCamera([0, 0, 10], [0, 0, 0], [3, 10, 4], [3, 0, 4]);
check(vectorNear(pan.camera, [3, 0, 14]), 'pan translates the camera by the pivot movement');
check(vectorNear(pan.target, [3, -10, 14]), 'pan preserves the independent camera viewing direction');
const zoom = rebaseOrbitCamera([0, 0, 10], [0, 0, 0], [0, 0, 6], [0, 0, 0]);
check(vectorNear(zoom.camera, [0, 0, 6]), 'dolly moves the camera along its viewing axis');
check(vectorNear(zoom.target, [0, 0, 0]), 'dolly preserves the target point');
assert.throws(() => rebaseOrbitCamera([0, 0], [0, 0, 0], [0, 0, 1], [0, 0, 0]), /finite 3D vectors/); checks++;
assert.throws(() => rebaseOrbitCamera([0, 0, NaN], [0, 0, 0], [0, 0, 1], [0, 0, 0]), /finite 3D vectors/); checks++;
assert.throws(() => rebaseOrbitCamera([0, 0, 0], [0, 0, 0], [0, 0, 1], [0, 0, 0]), /non-zero/); checks++;
check(near(panScaleForDistance(90), 1), 'pointer pan keeps its baseline at the reference zoom');
check(near(panScaleForDistance(10), 3), 'pointer pan gains smooth compensation when zoomed in');
check(near(panScaleForDistance(0.01), 10), 'pointer pan compensation is capped at extreme close zoom');
check(near(panScaleForDistance(900), 1), 'pointer pan is not boosted when zoomed out');
check(near(keyboardPanSpeed(90), 81), 'keyboard pan preserves its reference-zoom speed');
check(near(keyboardPanSpeed(10), 27), 'keyboard pan slows less aggressively at close zoom');
check(near(keyboardPanSpeed(900), 810), 'keyboard pan preserves zoomed-out speed');
assert.throws(() => panScaleForDistance(0), /positive finite/); checks++;
assert.throws(() => keyboardPanSpeed(-1), /positive finite/); checks++;
console.log('camera motion: ' + checks + ' checks passed');
