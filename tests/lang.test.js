/* Marrow's languages: every sample in world/21_languages.md reads back word for word,
   and every dictionary word survives being inflected and read back. Run: node tests/lang.test.js */
const fs = require('fs'), path = require('path'), assert = require('assert');
const M = require('../app/src/main/assets/lang.js');
const md = fs.readFileSync(path.join(__dirname, '../world/21_languages.md'), 'utf8');
const langs = M.load(md);
let n = 0;
const ok = (c, msg) => { assert.ok(c, msg); n++; };

ok(Object.keys(langs).join() === 'tide,ash,deep,spore', 'four dictionaries load');
for (const L of Object.values(langs)) ok(Object.keys(L.byKey).length > 450, L.name + ' has a full dictionary');

// every sample sentence: parse it, render the parse, get the same sentence back, with no unknown words
let section = null;
md.split('\n').forEach(line => {
  const h = /^### (.+?) Grammar `/.exec(line);
  if (h) section = Object.values(langs).find(L => L.name === h[1]);
  const s = /^  - \*\*(.+?)\*\* “/.exec(line);
  if (section && s) {
    const g = section.parse(s[1]);
    ok(!/\?[^\s]/.test(g.replace(/ \?$/, '')), section.name + ' knows every word of: ' + s[1] + ' → ' + g);
    ok(section.render(g) === s[1], section.name + ' reads back: ' + s[1] + ' → ' + g + ' → ' + section.render(g));
  }
});

// every word, with each of its endings, reads back as itself
for (const L of Object.values(langs)) {
  const g = L.g;
  Object.values(L.byKey).forEach(list => list.forEach(e => {
    if (!['n', 'v', 'adj', 'pron'].includes(e.pos)) return;
    const tags = Object.keys(g.tags).filter(t => g.tags[t].pos.includes(e.pos) && !g.tags[t].cls);
    [[]].concat(tags.map(t => [t])).forEach(ts => {
      if (g.classes && e.pos === 'v') ts = ts.concat(['THING']);
      const gl = [e.key].concat(ts).join('.');
      const text = L.render(gl);
      ok(L.render(L.parse(text)) === text, L.name + ' reads back ' + gl + ' = ' + text);
    });
  }));
  ok(L.coined.length === 0, L.name + ' needed no new words');
  ok(L.warnings.length === 0, L.name + ' had no grammar warnings: ' + L.warnings.join('; '));
}

// numbers
const nums = { tide: [[1312, 'Hāmu hosalāni pōna nalu']], ash: [[1312, 'Norgrot drum kar'], [24, 'Bekdrum']], deep: [[1312, 'Dausu ǁuhundu ǃoŋ ǀo']] };
for (const [id, list] of Object.entries(nums)) list.forEach(([v, s]) => {
  ok(langs[id].render('#' + v) === s, langs[id].name + ' says ' + v + ' as ' + s);
  ok(langs[id].parse(s) === '#' + v, langs[id].name + ' reads ' + s + ' as ' + v);
});

// a word nobody has said yet gets coined from the language's own sounds, the same way every time
const t1 = langs.tide.render('telescope.PST'), t2 = M.load(md).tide.render('telescope.PST');
ok(t1 === t2 && /^I/.test(t1), 'new words are coined the same way every time: ' + t1);
console.log('languages: ' + n + ' checks passed');
