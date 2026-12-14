// Checks the world logic against the real world files. Runs in the build before the app is made.
const fs = require('fs'), path = require('path'), assert = require('assert');
const W = require('../app/src/main/assets/world.js');
const dir = path.join(__dirname, '..', 'world');
const paths = fs.readdirSync(dir).filter(f => /^\d\d_.*\.md$/.test(f)).map(f => 'world/' + f)
  .concat(fs.readdirSync(path.join(dir, 'reference')).map(f => 'world/reference/' + f));
const files = paths.map(p => W.parse(p, fs.readFileSync(path.join(__dirname, '..', p), 'utf8')));
let n = 0;
const ok = (c, m) => { assert.ok(c, m); n++; };

ok(files.length >= 16, 'all world files load');
files.forEach(d => ok(d.title, 'title for ' + d.path));
const all = files.flatMap(W.entries);
ok(all.length > 100, 'entries found: ' + all.length);
all.forEach(e => ok(W.STATUSES.includes(e.status), 'status ' + e.status + ' on ' + e.name));

const f08 = files.find(f => f.num === '08');
const dread = W.entries(f08).find(e => e.name === 'Dread');
ok(dread && W.field(dread, 'Role / title').includes('fear'), 'Dread read');
ok(W.templatesFor(f08, f08.sections.find(s => /Major/.test(s.title)))[0].name === '[Full Name]', 'full character template first');
const f10 = files.find(f => f.num === '10');
ok(W.templatesFor(f10, f10.sections.find(s => /Ten Powers/.test(s.title)))[0].name === 'Like the others here', 'new power uses the powers\' own fields');
ok(W.templateLabels(W.templatesFor(f10, f10.sections.find(s => /Ten Powers/.test(s.title)))[0]).includes('Fuel'), 'power fields include Fuel');
const f06 = files.find(f => f.num === '06');
ok(W.templatesFor(f06, f06.sections.find(s => s.title === 'Languages'))[0].name === '[Language Name]', 'languages get the language template');
const f09 = files.find(f => f.num === '09');
ok(W.templatesFor(f09, f09.sections.find(s => /Plants/.test(s.title)))[0].name === '[Plant Name]', 'plants get the plant template');
const f04 = files.find(f => f.num === '04');
ok(W.autofill(files, f04, { Type: '' }, Math.random, 'Cities and Towns').Type === 'City', 'type follows the section');

// A field edit changes only that field.
const t08 = f08.lines.join('\n');
const t2 = W.setField(t08, f08.path, 'Dread', 'Personality', 'Line one\nLine two');
const d2 = W.parse(f08.path, t2), dread2 = W.entries(d2).find(e => e.name === 'Dread');
ok(W.field(dread2, 'Personality') === 'Line one\n- Line two', 'multi-line field saved');
ok(t2.split('\n').length === t08.split('\n').length + 1, 'only one line added');
ok(W.entries(d2).length === W.entries(f08).length, 'no entries lost');

// Adding an entry lands in its section, with every field.
const sec = 'Major Characters';
const t3 = W.addEntry(t08, f08.path, sec, 'Test Person', 'DRAFT', [{ label: 'Role / title', value: 'Tester' }, { label: 'People / species', value: '' }]);
const d3 = W.parse(f08.path, t3), tp = W.entries(d3).find(e => e.name === 'Test Person');
ok(tp && tp.section.title === sec && tp.status === 'DRAFT', 'entry added in section');
ok(W.field(tp, 'People / species') === '—', 'blank saved as dash');

// Status, rename, section body, and replaying a change on newer text.
ok(W.entries(W.parse(f08.path, W.setStatus(t08, f08.path, 'Pell Grubb', 'RETIRED'))).find(e => e.name === 'Pell Grubb').status === 'RETIRED', 'status change');
ok(W.entries(W.parse(f08.path, W.rename(t08, f08.path, 'Pell Grubb', 'Pell Grubbe'))).some(e => e.name === 'Pell Grubbe'), 'rename');
const op = { type: 'field', path: f08.path, entry: 'Dread', label: 'Personality', value: 'Changed' };
ok(W.field(W.entries(W.parse(f08.path, W.applyOp(t3, op))).find(e => e.name === 'Dread'), 'Personality') === 'Changed', 'change replays on newer text');

const rt = W.applyOp(t08, { type: 'retire', path: f08.path, entry: 'Pell Grubb', note: '2026-12-14 — gone' });
const pg = W.entries(W.parse(f08.path, rt)).find(e => e.name === 'Pell Grubb');
ok(pg.status === 'RETIRED' && W.field(pg, 'Retired') === '2026-12-14 — gone', 'retire keeps the entry and notes why');

// Empty sections take their first entry in place of the "- —" placeholder.
const f04raw = '# 04 — X\n\n## Entry Template\n### [Place Name] `[status]`\n- **Type:** —\n\n## Cities\n- —\n\n## Ruins\n- —\n';
const t4 = W.addEntry(f04raw, 'world/04_x.md', 'Cities', 'Rookhold', 'CANON', [{ label: 'Type', value: 'Town' }]);
ok(!/## Cities\n- —/.test(t4) && /### Rookhold/.test(t4) && /## Ruins\n- —/.test(t4), 'placeholder replaced only in its section');

// Presets and autofill.
const p = W.presets(files, f08, 'People / species');
ok(p.fixed && p.list.includes('Humans') && p.list.includes('Being'), 'people presets');
const filled = W.autofill(files, f08, { 'People / species': 'Humans', 'Age and birth date': '', 'Alive / dead / unknown': '', 'Secrets': '' }, () => 0.5);
ok(/^\d+; born \d+ \w+, \d+ AV$/.test(filled['Age and birth date']), 'age autofilled: ' + filled['Age and birth date']);
ok(filled['Alive / dead / unknown'] === 'Alive' && filled['Secrets'] === '—', 'fixed lists filled, free text left for Claude');

// Links and search.
ok(W.resolveLink(files, '08 > Dread').entry.name === 'Dread', 'link to entry');
ok(W.resolveLink(files, '10 > 1. Pall').entry, 'link to numbered entry');
ok(W.search(files, 'wendigo').length > 0, 'search finds field text');

// Every section of every file: opening the text editor and saving without changes leaves the file exactly as it was,
// and adding an entry with the section's first kind lands in that section without disturbing anything else.
files.filter(d => !d.path.includes('reference/')).forEach(d => {
  const text = d.lines.join('\n');
  d.sections.forEach(sec => {
    ok(W.setSectionBody(text, d.path, sec.title, W.sectionBody(d, sec)) === text, 'unchanged save keeps ' + d.num + ' > ' + sec.title);
    const kinds = W.templatesFor(d, sec);
    if (!kinds.length || /template/i.test(sec.title) || ['15', '16'].includes(d.num)) return;
    const labels = W.templateLabels(kinds[0]);
    const vals = W.autofill(files, d, Object.fromEntries(labels.map(l => [l, ''])), Math.random, sec.title);
    const after = W.parse(d.path, W.addEntry(text, d.path, sec.title, 'Zz Test', 'DRAFT', labels.map(l => ({ label: l, value: vals[l] }))));
    const added = W.entries(after).find(e => e.name === 'Zz Test');
    ok(added && added.section.title === sec.title && added.fields.length === labels.length, 'add to ' + d.num + ' > ' + sec.title);
    ok(W.entries(after).length === W.entries(d).length + 1, 'nothing else lost in ' + d.num + ' > ' + sec.title);
  });
});
const rl = W.applyOp('see [[08 > Dread]] and [[08 > Dread]], not [[10 > Dread]]', { type: 'relink', num: '08', from: 'Dread', to: 'The Dread' });
ok(rl === 'see [[08 > The Dread]] and [[08 > The Dread]], not [[10 > Dread]]', 'rename updates links');

// Links that point nowhere are reported (not a failure: Hunter's edits shouldn't break the app build).
const broken = new Set();
files.forEach(d => d.lines.forEach(l => { for (const m of l.matchAll(/\[\[(.+?)\]\]/g)) if (!W.resolveLink(files, m[1])) broken.add(d.num + ': ' + m[1]); }));
if (broken.size) console.warn('Links that point nowhere:\n  ' + [...broken].join('\n  '));
console.log('world logic: ' + n + ' checks passed');
