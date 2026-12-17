/* Pure camera-rig math: convert an orbit-control result into in-place free look. */
function panScaleForDistance(distance, referenceDistance, maxBoost) {
  const reference = referenceDistance == null ? 90 : referenceDistance;
  const cap = maxBoost == null ? 10 : maxBoost;
  if (![distance, reference, cap].every(Number.isFinite) || distance <= 0 || reference <= 0 || cap < 1) {
    throw new Error('camera pan scaling requires positive finite distances and a finite boost of at least one');
  }
  return Math.min(cap, Math.max(1, Math.sqrt(reference / distance)));
}

function keyboardPanSpeed(distance, referenceDistance, baseSpeed) {
  const reference = referenceDistance == null ? 90 : referenceDistance;
  const base = baseSpeed == null ? 0.9 : baseSpeed;
  if (![distance, reference, base].every(Number.isFinite) || distance <= 0 || reference <= 0 || base <= 0) {
    throw new Error('keyboard pan speed requires positive finite inputs');
  }
  return base * Math.max(distance, Math.sqrt(distance * reference));
}

function rebaseOrbitCamera(cameraBefore, targetBefore, cameraAfter, targetAfter) {
  const vectors = [cameraBefore, targetBefore, cameraAfter, targetAfter];
  if (!vectors.every(v => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite))) {
    throw new Error('camera transforms require four finite 3D vectors');
  }
  const pan = targetAfter.map((value, i) => value - targetBefore[i]);
  const outward = cameraAfter.map((value, i) => value - targetAfter[i]);
  const before = cameraBefore.map((value, i) => value - targetBefore[i]);
  const beforeDistance = Math.hypot(...before);
  const afterDistance = Math.hypot(...outward);
  if (beforeDistance < 1e-9 || afterDistance < 1e-9) {
    throw new Error('camera orbit distance must be non-zero');
  }
  const zoomDelta = afterDistance - beforeDistance;
  const camera = cameraBefore.map((value, i) =>
    value + pan[i] + outward[i] / afterDistance * zoomDelta
  );
  // OrbitControls' camera-minus-target vector points away from the look target.
  const target = camera.map((value, i) => value - outward[i]);
  return { camera, target };
}

if (typeof module !== 'undefined' && module.exports) module.exports = { rebaseOrbitCamera, panScaleForDistance, keyboardPanSpeed };
