const assert = require('assert');
const fs = require('fs');
const html = fs.readFileSync(require('path').join(__dirname, '../app/src/main/assets/index.html'), 'utf8');
const scripts = Array.from(html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/g))
  .map(match => match[1]).filter(source => source.trim());
assert.ok(scripts.length > 0, 'app shell contains inline JavaScript');
scripts.forEach((source, index) => {
  try { new Function(source); }
  catch (error) { throw new Error('inline app script ' + index + ' has invalid syntax: ' + error.message); }
});
assert.ok(html.includes('simulation/lifecycle-controller.js'), 'app shell loads lifecycle controller');
assert.ok(html.includes('onAppBackground()'), 'app shell checkpoints on background');
assert.ok(html.includes('onAppForeground()'), 'app shell does not omit foreground lifecycle handling');
console.log('app shell syntax: ' + scripts.length + ' inline scripts passed');
