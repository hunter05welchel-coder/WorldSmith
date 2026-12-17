const assert = require('assert');
const Adapter = require('../app/src/main/assets/simulation/native-adapter.js');
let checks = 0;
function ok(value, message) { assert.ok(value, message); checks++; }

const files = {};
const calls = [];
const bridge = {
  readFile(name) { calls.push(['read', name]); return files[name] || ''; },
  writeFile(name, value) { calls.push(['write', name, value]); files[name] = value; return true; }
};
const adapter = Adapter.createNativeFileAdapter(bridge);
ok(adapter.readFile('state.json') === '', 'empty native files read as empty strings');
ok(adapter.writeFile('state.json', '{"generation":1}') === true, 'successful native writes report success');
ok(adapter.readFile('state.json') === '{"generation":1}', 'native adapter reads back written content');
ok(calls.length === 3, 'adapter delegates without hidden file operations');
const failed = Adapter.createNativeFileAdapter({ readFile: () => '', writeFile: () => false });
ok(failed.writeFile('state.json', '{}') === false, 'native write failure is preserved for the save store');
assert.throws(() => Adapter.createNativeFileAdapter({ readFile() {} }), /readFile and writeFile/); checks++;
assert.throws(() => adapter.readFile(' '), /file name/); checks++;
assert.throws(() => adapter.writeFile('state.json', null), /content must be a string/); checks++;
assert.throws(() => Adapter.createNativeFileAdapter({ readFile: () => null, writeFile: () => true }).readFile('x'), /return a string/); checks++;

console.log('Native save adapter: ' + checks + ' checks passed');
