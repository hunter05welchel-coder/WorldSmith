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
const langCulture = f06.sections.find(s => s.title === 'Languages');
ok(langCulture && W.templatesFor(f06, langCulture)[0].name === '[Language Name]' && W.entries(f06).some(e => e.name === 'Tidespeak' && e.section.title === 'Languages'), 'culture file keeps each language\'s speakers, script, sound and naming (never deleted)');
const f21 = files.find(f => f.num === '21');
ok(f21 && f21.sections.some(s => s.title === 'Tidespeak'), 'language mechanics live in the authoritative language file');
const f09 = files.find(f => f.num === '09');
ok(W.templatesFor(f09, f09.sections.find(s => s.title === 'Creatures, Flora, and Fauna'))[0].name === '[Name]', 'every living thing gets the one living-things template');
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
ok(W.resolveLink(files, '06 > Varric Culture').entry, 'language links resolve to the authoritative Varric culture entry');
ok(W.resolveLink(files, '23 > Creature and Flora Biological Atlas'), 'living systems atlas links to the actual creature atlas title');
ok(W.resolveLink(files, '14 > The Vell line and the fever\'s passage').heading, 'links resolve to plain in-world narrative headings without promoting them to canon entries');
ok(W.resolveLink(files, '25 > Settlements and Infrastructure').section, 'links resolve to numbered section headings without requiring the numeric prefix');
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


// Glossary: the app builds exactly what tools/glossary.py builds.
const glossJs = W.buildGlossary(files);
const checkedGloss = fs.readFileSync(path.join(dir, '16_glossary.md'), 'utf8');
if (glossJs !== checkedGloss) {
  const a = glossJs.split('\n'), b = checkedGloss.split('\n');
  let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
  console.error('Glossary first mismatch at line ' + (i + 1) + '\nGenerated: ' + (a[i] || '<end>') + '\nChecked-in: ' + (b[i] || '<end>'));
}
ok(glossJs === checkedGloss, 'app glossary matches the checked-in glossary');
try {
  const os = require('os'), cp = require('child_process');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gl-'));
  fs.readdirSync(dir).filter(f => f.endsWith('.md')).forEach(f => fs.copyFileSync(path.join(dir, f), path.join(tmp, f)));
  cp.execSync('python3 ' + JSON.stringify(path.join(__dirname, '..', 'tools', 'glossary.py')) + ' ' + JSON.stringify(tmp));
  ok(fs.readFileSync(path.join(tmp, '16_glossary.md'), 'utf8') === glossJs, 'app glossary matches tools/glossary.py');
} catch (e) { if (!/ENOENT|not found/.test(String(e))) throw e; }

// Moving an entry inside a file, and between files.
const mv = W.applyOp(t08, { type: 'move', path: f08.path, entry: 'Pell Grubb', section: 'Major Characters' });
const pgm = W.entries(W.parse(f08.path, mv)).find(e => e.name === 'Pell Grubb');
ok(pgm.section.title === 'Major Characters' && W.field(pgm, 'Where') === 'The Drownlands', 'move within a file keeps the entry whole');
ok(W.entries(W.parse(f08.path, mv)).length === W.entries(f08).length, 'move loses nothing');
const cut = W.removeEntry(t08, f08.path, 'Pell Grubb');
const t09 = files.find(f => f.num === '09').lines.join('\n');
const pasted = W.applyOp(t09, { type: 'paste', path: 'world/09_x.md', section: 'Creatures, Flora, and Fauna', block: cut.block });
ok(W.entries(W.parse('world/09_x.md', pasted)).find(e => e.name === 'Pell Grubb').section.title === 'Creatures, Flora, and Fauna', 'paste into another file');
ok(!W.entries(W.parse(f08.path, cut.text)).some(e => e.name === 'Pell Grubb') && W.entries(W.parse(f08.path, cut.text)).length === W.entries(f08).length - 1, 'cut removes only that entry');
ok(W.relink('a [[08 > Pell Grubb]] b', '08', 'Pell Grubb', 'Pell Grubb', '09') === 'a [[09 > Pell Grubb]] b', 'links follow a moved entry');

// Removing and reordering fields.
const df = W.applyOp(t08, { type: 'delfield', path: f08.path, entry: 'Dread', label: 'Voice / speech habits' });
const dd = W.entries(W.parse(f08.path, df)).find(e => e.name === 'Dread');
ok(!dd.fields.some(f => f.label === 'Voice / speech habits') && dd.fields.length === dread.fields.length - 1, 'remove a field');
const order = dread.fields.map(f => ({ label: f.label, value: f.value })).reverse();
const ro = W.entries(W.parse(f08.path, W.applyOp(t08, { type: 'entry', path: f08.path, entry: 'Dread', fields: order }))).find(e => e.name === 'Dread');
ok(ro.fields[0].label === dread.fields[dread.fields.length - 1].label && ro.fields.length === dread.fields.length, 'reorder fields');
ok(W.entries(W.parse(f08.path, W.applyOp(t08, { type: 'entry', path: f08.path, entry: 'Dread', fields: order }))).length === W.entries(f08).length, 'reorder loses nothing');

// New sections and whole new categories.
const ns = W.parse(f08.path, W.applyOp(t08, { type: 'newsection', path: f08.path, title: 'Pirates' }));
ok(ns.sections.some(x => x.title === 'Pirates'), 'new section');
const nfText = W.newFileText('20', 'Ships', 'Every named ship.', ['Type', 'Captain', 'Home port'], 'Ships');
const nf = W.parse('world/20_ships.md', nfText);
ok(nf.title === 'Ships' && W.templatesFor(nf, nf.sections.find(x => x.title === 'Ships'))[0].fields.length === 3, 'new category has its template');
const nf2 = W.parse('world/20_ships.md', W.addEntry(nfText, 'world/20_ships.md', 'Ships', 'The Gull', 'CANON', [{ label: 'Type', value: 'Sloop' }]));
ok(W.entries(nf2).length === 1 && !/## Ships\n- —/.test(nf2.lines.join('\n')), 'first entry in a new category');
ok(W.nextFileNum(files) === String(Math.max(...files.map(f => +f.num)) + 1).padStart(2, '0'), 'new categories start after the highest numbered world file');

// Changelog lines land at the top of the table.
const t15 = files.find(f => f.num === '15').lines.join('\n');
const lg = W.applyOp(t15, { type: 'log', rows: [{ date: '2026-12-15', files: '08', what: '(app) edited Dread › Personality' }] });
ok(/\|---------------------------\|\n\| 2026-12-15 \| 08 \| \(app\) edited Dread › Personality \|/.test(lg), 'changelog row added at the top');

// Filters, timeline, web.
ok(W.filter(files, { statuses: ['UNSURE'] }).every(r => r.entry.status === 'UNSURE'), 'filter by status');
const hb = W.filter(files, { q: 'Hollowborn', field: 'People / species' });
ok(hb.length >= 1 && hb.every(r => /Hollowborn/.test(W.field(r.entry, 'People / species'))), 'filter by field: ' + hb.map(r => r.entry.name).join(', '));
ok(W.filter(files, { file: '11' }).length === W.entries(files.find(f => f.num === '11')).length, 'filter by file');
const tl = W.timeline(files);
ok(tl.ages.length === 4 && tl.events.length >= 15 && tl.events.some(e => e.y === 412), 'timeline: ' + tl.ages.length + ' ages, ' + tl.events.length + ' events');
ok(tl.ages.find(a => a.name === 'The Engine Age').end === 1312, 'the Engine Age runs to now');
const g = W.relations(files);
ok(g.nodes.length > 30 && g.edges.length > 30, 'web: ' + g.nodes.length + ' people/beings/factions, ' + g.edges.length + ' ties');
const named = (a, b, k) => g.edges.some(e => e.kind === k && [g.nodes[e.a].name, g.nodes[e.b].name].sort().join('|') === [a, b].sort().join('|'));
ok(named('Dread', 'Merci', 'enemy') && named('Hesper Coldwell', 'Mother Cindral', 'enemy') && named('Arc', 'Surge', 'ally'), 'web finds known ties');
ok(!g.edges.some(e => g.nodes[e.a].name === 'Kin' && /Kingdom/.test(g.nodes[e.b].name)), 'short names don\'t match inside words');
const LW = Math.round(Math.sqrt(g.nodes.length) * 85), LH = Math.round(LW * 1.3); W.layout(g, LW, LH);
ok(g.nodes.every(n => n.x >= 30 && n.x <= LW - 30 && n.y >= 30 && n.y <= LH - 30), 'web layout stays in bounds');
ok(g.nodes.filter(n => n.x <= 31 || n.x >= LW - 31 || n.y <= 31 || n.y >= LH - 31).length <= 3, 'web layout doesn\'t pile nodes on the edges');
ok(g.nodes.every((a, i) => g.nodes.every((b, j) => i === j || Math.hypot(a.x - b.x, a.y - b.y) > 15)), 'no two nodes on top of each other');

// Links that point nowhere are reported (not a failure: Hunter's edits shouldn't break the app build).
const broken = new Set();
files.forEach(d => d.lines.forEach(l => { for (const m of l.matchAll(/\[\[(.+?)\]\]/g)) if (!W.resolveLink(files, m[1])) broken.add(d.num + ': ' + m[1]); }));
if (broken.size) console.warn('Links that point nowhere:\n  ' + [...broken].join('\n  '));

// Living-world source contracts: guard the canon boundaries and Deed catalogue shape before a runtime is built.
const f01 = files.find(f => f.num === '01');
const f02 = files.find(f => f.num === '02');
const f10m = W.entries(f10).find(e => e.name === 'Magic');
const quiet = W.entries(f02).find(e => e.name === 'The Quiet');
ok(quiet && /one way only/i.test(W.field(quiet, 'How it connects to other realms')) && /no soul ever returns/i.test(W.field(quiet, 'Special rules')), 'Quiet remains a one-way afterlife');
ok(f01.lines.join('\n').includes('A soul brought back from the dead'), 'mortal resurrection remains forbidden by overview canon');
ok(f10m && /only the beings themselves can grant it/i.test(W.field(f10m, 'Source of the power')) && /free for the person who uses it/i.test(W.field(f10m, 'Limits and costs')), 'being-granted magic retains its current source rules');
const calendarSource = fs.readFileSync(path.join(__dirname, '..', 'app/src/map/calendar.js'), 'utf8');
ok(/YEAR_DAYS = 388/.test(calendarSource) && /DAY_HOURS = 26/.test(calendarSource), 'runtime calendar agrees with 388-day, 26-hour canon');
ok(/year: 1312, month: 10, day: 9, hour: 13/.test(calendarSource), 'calendar starts at the established Stillness time');

const f05 = files.find(f => f.num === '05');
const mycel = W.entries(f05).find(e => e.name === 'The Mycel');
ok(mycel && /thinking fungal network/i.test(W.field(mycel, 'Type (race, species, ancestry, hybrid)')) && /one mind across miles of soil/i.test(W.field(mycel, 'Abilities / weaknesses')), 'Mycel remains a distributed network intelligence');
ok(/trades secrets for bodies/i.test(W.field(mycel, 'Attitude toward other peoples')), 'Mycel agency retains its established exchange behavior');

const f07 = files.find(f => f.num === '07');
const choirFaction = W.entries(f07).find(e => e.name === 'The Choir');
ok(choirFaction && /Mycel networks acting together/i.test(W.field(choirFaction, 'Type')), 'the Choir faction is correctly identified as Mycel networks');
const f20 = files.find(f => f.num === '20');
const deedEntries = W.entries(f20).filter(e => W.field(e, 'Kind'));
const deedFields = ['Kind', 'Who can do it', 'Needs', 'Why someone would want it', 'What it costs', 'How long it takes', 'Forms', 'What can go wrong', 'What it changes', 'Connected entries'];
ok(deedEntries.length >= 90, 'Deed catalogue contains its established first-pass action set: ' + deedEntries.length);
ok(W.entries(f20).length - deedEntries.length === 3, 'three supporting catalogues are not counted as action Deeds');
deedEntries.forEach(e => deedFields.forEach(label => ok(e.fields.some(f => f.label === label), e.name + ' has Deed field ' + label)));
const incompleteDeeds = deedEntries.filter(e => deedFields.filter(label => label !== 'Forms').some(label => !W.field(e, label).trim() || W.field(e, label).trim() === '—'));
ok(incompleteDeeds.length === 0, 'all non-Forms Deed fields are populated');
const formExampleCounts = deedEntries.map(e => W.field(e, 'Forms').split(/\n/).filter(line => /^- /.test(line)).length);
ok(formExampleCounts.every(count => count >= 2), 'every action Deed has at least two authored Forms examples');
ok(formExampleCounts.reduce((sum, count) => sum + count, 0) >= 300, 'Deed catalogue retains its substantial Forms example set');
const allianceDeed = deedEntries.find(e => e.name === 'Make an Alliance');
ok(allianceDeed && W.field(allianceDeed, 'Forms').includes('[[07 > The Choir]]'), 'Mycel alliance example links to its authoritative faction entry');
const simArchitecture = fs.readFileSync(path.join(__dirname, '..', 'simulation/ARCHITECTURE.md'), 'utf8');
ok(/no autonomous world processes are running/i.test(simArchitecture) && /activation gate is closed/i.test(simArchitecture), 'simulation documentation distinguishes implemented foundations from an inactive world');

console.log('world logic: ' + n + ' checks passed');
