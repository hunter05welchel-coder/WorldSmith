const assert = require('assert');
const { rebaseOrbitCamera } = require('../app/src/map/camera-motion.js');
let checks = 0;
function check(condition, message) { assert.ok(condition, message); checks++; }
function near(a, b) { return Math.abs(a - b) < 1e-9; }
function vectorNear(a, b) { return a.length === b.length && a.every((v, i) => near(v, b[i])); }

const pureRotation = rebaseOrbitCamera([0, 2, 8], [0, 0, 0], [8, 2, 0], [0, 0, 0]);
check(vectorNear(pureRotation.camera, [0, 2, 8]), 'pure look rotation keeps the camera world position fixed');
check(vectorNear(pureRotation.target, [8, 2, 0]), 'pure look rotation points the camera in the new direction');
const pan = rebaseOrbitCamera([0, 2, 8], [0, 0, 0], [8, 2, 0], [3, 0, 4]);
check(vectorNear(pan.camera, [3, 2, 12]), 'pan translates the camera by the pivot movement');
check(vectorNear(pan.target, [11, 2, 4]), 'pan preserves the independently rotated view direction');
const zoom = rebaseOrbitCamera([0, 2, 8], [0, 0, 0], [0, 2, 4], [0, 0, 0]);
check(vectorNear(zoom.camera, [0, 2, 8]), 'zoom does not translate the camera during in-place look');
check(vectorNear(zoom.target, [0, 2, 4]), 'zoom changes viewing distance without restoring the old pivot');
assert.throws(() => rebaseOrbitCamera([0, 0], [0, 0, 0], [0, 0, 1], [0, 0, 0]), /finite 3D vectors/); checks++;
assert.throws(() => rebaseOrbitCamera([0, 0, NaN], [0, 0, 0], [0, 0, 1], [0, 0, 0]), /finite 3D vectors/); checks++;
console.log('camera motion: ' + checks + ' checks passed');
