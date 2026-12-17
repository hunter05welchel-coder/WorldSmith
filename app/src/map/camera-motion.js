/* Pure camera-rig math: convert an orbit-control result into in-place free look. */
export function rebaseOrbitCamera(cameraBefore, targetBefore, cameraAfter, targetAfter) {
  const vectors = [cameraBefore, targetBefore, cameraAfter, targetAfter];
  if (!vectors.every(v => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite))) {
    throw new Error('camera transforms require four finite 3D vectors');
  }
  const pan = targetAfter.map((value, i) => value - targetBefore[i]);
  const direction = cameraAfter.map((value, i) => value - targetAfter[i]);
  const camera = cameraBefore.map((value, i) => value + pan[i]);
  const target = camera.map((value, i) => value + direction[i]);
  return { camera, target };
}
