'use strict';

// Repair only enclosed no-data holes in the political raster. Coastal fragments,
// mixed-border cells, and isolated islands remain unassigned until canon says otherwise.
function repairRealmMask(realm, realmSize, heights, heightSize) {
  if (!(realm instanceof Uint8Array) || !(heights instanceof Float32Array) ||
      !Number.isInteger(realmSize) || !Number.isInteger(heightSize) ||
      realm.length !== realmSize * realmSize || heights.length !== heightSize * heightSize) {
    throw new TypeError('Political raster repair received incompatible map arrays.');
  }
  const source = realm.slice();
  const seen = new Uint8Array(source.length);
  const landAt = (x, y) => {
    const hx = Math.min(heightSize - 1, Math.floor(x * heightSize / realmSize));
    const hy = Math.min(heightSize - 1, Math.floor(y * heightSize / realmSize));
    return heights[hy * heightSize + hx] > 0;
  };
  let filledPixels = 0, filledClusters = 0, remainingLandPixels = 0;
  for (let start = 0; start < source.length; start++) {
    if (source[start] !== 255 || seen[start]) continue;
    const sx = start % realmSize, sy = Math.floor(start / realmSize);
    if (!landAt(sx, sy)) continue;
    const queue = [start];
    seen[start] = 1;
    const neighbours = new Set();
    let touchesWater = false, touchesUnknown = false;
    for (let head = 0; head < queue.length; head++) {
      const index = queue[head], x = index % realmSize, y = Math.floor(index / realmSize);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || nx >= realmSize || ny < 0 || ny >= realmSize) {
          touchesWater = true;
          continue;
        }
        const next = ny * realmSize + nx, value = source[next];
        if (!landAt(nx, ny)) {
          touchesWater = true;
          continue;
        }
        if (value === 255) {
          if (!seen[next]) { seen[next] = 1; queue.push(next); }
        } else if (value <= 7) {
          neighbours.add(value);
        } else {
          touchesUnknown = true;
        }
      }
    }
    if (!touchesWater && !touchesUnknown && neighbours.size === 1) {
      const [territory] = neighbours;
      for (const index of queue) realm[index] = territory;
      filledPixels += queue.length;
      filledClusters++;
    } else {
      remainingLandPixels += queue.length;
    }
  }
  return { filledPixels, filledClusters, remainingLandPixels };
}

module.exports = { repairRealmMask };
