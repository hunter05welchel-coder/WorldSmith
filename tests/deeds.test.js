// Deed compilation preserves authored meaning and extracts only explicit, safe values.
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const World = require('../app/src/main/assets/world.js');
const Deeds = require('../app/src/main/assets/simulation/deeds.js');
const DeedContracts = require('../app/src/main/assets/simulation/deed-contracts.js');
const root = path.join(__dirname, '..', 'world');
const files = fs.readdirSync(root).filter(name => /^\d\d_.*\.md$/.test(name)).sort()
  .map(name => World.parse('world/' + name, fs.readFileSync(path.join(root, name), 'utf8')));
let checks = 0;
const ok = (value, message) => { assert.ok(value, message); checks++; };

const compiled = Deeds.build(files, World, null, DeedContracts);
ok(compiled.summary.actionCount === 106, 'compiler finds all 106 authored action Deeds');
ok(compiled.summary.catalogueCount === 3, 'supporting catalogues remain separate from actions');
ok(compiled.summary.formsExampleCount === 434, 'compiler preserves all 434 authored Forms examples');
ok(compiled.summary.missingFieldCount === 0, 'all action Deeds retain their ten source fields');
ok(compiled.summary.executableCount === 0, 'source compilation does not pretend prose contracts are executable');
ok(new Set(compiled.deeds.map(deed => deed.id)).size === 106, 'every Deed receives a unique stable ID');
ok(compiled.deeds.every(deed => deed.readiness.machineExecutable === false), 'no Deed is promoted to executable by compilation');
ok(compiled.deeds.every(deed => deed.executionReadiness.status === 'blocked' && deed.executionReadiness.executable === false), 'all prose-only Deeds remain blocked without structured contracts');

const dock = compiled.deeds.find(deed => deed.name === 'Build a Dock');
ok(dock && dock.domain === 'Building' && dock.contract.kind === 'Building', 'Deed domain and authored kind are preserved');
ok(dock.contract.forms.examples.length === 7, 'indented cultural Forms examples are extracted without flattening their source meaning');
ok(dock.contract.actorEligibility.parsed === false && dock.contract.costs.normalized === false, 'actor rules and costs remain source-grounded until a proper resolver exists');
ok(dock.contract.connectedEntries.some(link => link.target === '03 > The Widow\'s Tides' && link.resolved), 'connected canon references resolve to their authoritative source');
ok(dock.readiness.missingFields.length === 0, 'the compiled Deed records its complete source coverage');

const month = Deeds.parseDuration('one month');
ok(month.exact && month.exact.durationMs === 32 * 26 * 60 * 60 * 1000, 'an explicit one-month duration uses Marrow\'s 32-day calendar');
const year = Deeds.parseDuration('1 year');
ok(year.exact && year.exact.durationMs === 388 * 26 * 60 * 60 * 1000, 'an explicit one-year duration uses Marrow\'s 388-day calendar');
ok(Deeds.parseDuration('weeks to years').exact === null, 'vague duration ranges are not converted into invented values');
ok(Deeds.parseDuration('about a month').exact === null, 'approximate prose is not treated as an exact duration');
ok(Deeds.parseDuration('one to three years').exact === null, 'duration ranges remain unresolved');
const costs = Deeds.parseCurrencyMentions('A timber pier is about 200 crowns. A stone quay is 2,000 crowns or more.');
ok(costs.length === 2 && costs[0].amount === 200 && costs[1].amount === 2000, 'explicit monetary mentions are extracted without claiming the full cost model is normalized');

console.log('Deed compiler: ' + checks + ' checks passed');
