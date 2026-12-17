const assert = require('assert');
const fs = require('fs');
const html = fs.readFileSync(require('path').join(__dirname, '../app/src/main/assets/index.html'), 'utf8');
const scripts = [];
let cursor = 0;
while (true) {
  const open = html.indexOf('<script', cursor);
  if (open < 0) break;
  const tagEnd = html.indexOf('>', open);
  const close = html.indexOf('</script>', tagEnd + 1);
  if (tagEnd < 0 || close < 0) throw new Error('unterminated script element in app shell');
  const tag = html.slice(open, tagEnd + 1);
  const source = html.slice(tagEnd + 1, close);
  if (!tag.includes(' src=') && source.trim()) scripts.push(source);
  cursor = close + 9;
}
assert.ok(scripts.length > 0, 'app shell contains inline JavaScript');
scripts.forEach((source, index) => {
  try { new Function(source); }
  catch (error) { throw new Error('inline app script ' + index + ' has invalid syntax: ' + error.message); }
});
assert.ok(html.includes('simulation/lifecycle-controller.js'), 'app shell loads lifecycle controller');
assert.ok(html.includes('onAppBackground()'), 'app shell checkpoints on background');
assert.ok(html.includes('onAppForeground()'), 'app shell handles foreground without resuming');
assert.ok(html.includes("isMapActive: () => isMapRoute(NAV.cur) && !!MAP && typeof MAP.ready === 'function' && MAP.ready() && !document.hidden"), 'lifecycle map activity requires a successfully mounted, visible map');
assert.ok(html.includes('S.lifecycleController.connectMap(mapApi)'), 'mounted map connects only through the restricted lifecycle presentation boundary');
assert.ok(html.includes('MAP_PRESENTATION.dispose()'), 'map unmount disposes its presentation connection');
assert.ok(html.includes('S.lifecycleController.leaveMap();'), 'map unmount requests suspension before renderer teardown');
console.log('app shell syntax: ' + scripts.length + ' inline scripts passed');
