'use strict';
const { repairRealmMask } = require('../app/src/map/realm-repair.cjs');
let checks = 0;
function ok(value, message) { checks++; if (!value) throw new Error('Realm repair: ' + message); }
function grid(size, value) { return new Uint8Array(size * size).fill(value); }
function heights(size, value) { return new Float32Array(size * size).fill(value); }

{
  const realm = grid(5, 2), h = heights(5, 100);
  realm[2 * 5 + 2] = 255;
  const result = repairRealmMask(realm, 5, h, 5);
  ok(realm[12] === 2 && result.filledPixels === 1 && result.filledClusters === 1, 'an enclosed one-pixel hole inherits its single surrounding territory');
}
{
  const realm = grid(5, 4), h = heights(5, 100);
  realm[2 * 5 + 2] = 255; realm[2 * 5 + 3] = 255;
  const result = repairRealmMask(realm, 5, h, 5);
  ok(realm[12] === 4 && realm[13] === 4 && result.filledPixels === 2, 'a small enclosed multi-pixel hole is repaired as one cluster');
}
{
  const realm = grid(5, 2), h = heights(5, 100);
  realm[2 * 5 + 2] = 255; h[2 * 5 + 3] = -20;
  const result = repairRealmMask(realm, 5, h, 5);
  ok(realm[12] === 255 && result.filledPixels === 0, 'a coastal no-data cell remains neutral');
}
{
  const realm = grid(5, 2), h = heights(5, 100);
  realm[2 * 5 + 2] = 255; realm[2 * 5 + 3] = 3;
  const result = repairRealmMask(realm, 5, h, 5);
  ok(realm[12] === 255 && result.filledPixels === 0, 'a cell on a mixed political boundary is not assigned arbitrarily');
}
{
  const realm = grid(5, 2), h = heights(5, 100);
  realm[0] = 255;
  const result = repairRealmMask(realm, 5, h, 5);
  ok(realm[0] === 255 && result.filledPixels === 0, 'an edge cell is not filled without a complete surrounding boundary');
}
{
  const realm = grid(5, 2), h = heights(5, 100);
  realm[2 * 5 + 2] = 255; h[2 * 5 + 2] = -10;
  const result = repairRealmMask(realm, 5, h, 5);
  ok(realm[12] === 255 && result.remainingLandPixels === 0, 'water no-data is ignored and never converted into land control');
}
console.log('Realm repair: ' + checks + ' checks passed');
