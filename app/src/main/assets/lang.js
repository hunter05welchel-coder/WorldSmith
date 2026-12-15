/* lang.js — Marrow's languages. Turns a gloss (English word-keys plus grammar tags, in the
   language's own word order) into a real sentence, and reads a sentence back into a gloss.
   The dictionaries live in world/21_languages.md; the grammar rules live here and are written
   up in that same file. Runs in the app and in node (tests).

   Gloss format, one token per word, separated by spaces:
     see.PST        a word-key with tags          Imara      a name (passes through)
     Teshka.ERG     a name with tags              #1312      a number
     Q  SEEN        grammar words (all capitals)  , . ? !    punctuation
*/
(function (root) {
  'use strict';

  const POSWORD = { nouns: 'n', verbs: 'v', 'describing words': 'adj', adverbs: 'adv',
    'question words': 'q', 'joining words': 'conj', greetings: 'interj', pronouns: 'pron',
    'grammar words': 'part', numbers: 'num' };
  const PUNCT = /^[,.!?;:…"“”]+$/;

  /* ---------------- the four grammars ---------------- */
  // op: prefix / suffix (v = form used next to a vowel, c = next to a consonant),
  //     before / after (a separate word), lengthen, redup (copy the first syllable), none.
  // slot: inner affixes have lower slots and are applied first.
  const CASES = ['LOC', 'ALL', 'DAT', 'ABL', 'INS', 'COM', 'GEN'];
  const G = {
    tide: {
      id: 'tide', name: 'Tidespeak', native: 'Lomara',
      vowels: 'aeiouāēīōū', long: { a: 'ā', e: 'ē', i: 'ī', o: 'ō', u: 'ū' },
      lengthenCons: 'ā', lengthenAgain: 'i',
      tags: {
        AGT: { pos: ['v'], to: 'n', slot: 1, op: 'prefix', v: 'ka', c: 'ka' },
        PLACE: { pos: ['v', 'n'], to: 'n', slot: 1, op: 'suffix', v: 'nu', c: 'unu' },
        TOOL: { pos: ['v'], to: 'n', slot: 1, op: 'suffix', v: 'pa', c: 'apa' },
        ABST: { pos: ['adj', 'v'], to: 'n', slot: 1, op: 'suffix', v: 'wai', c: 'awai' },
        COMP: { pos: ['adj'], slot: 5, op: 'suffix', v: 'ri', c: 'iri' },
        PL: { pos: ['n', 'pron'], slot: 10, op: 'lengthen' },
        DEF: { pos: ['n'], slot: 30, op: 'before', w: 'na' },
        LOC: { pos: ['n', 'pron'], slot: 40, op: 'before', w: 'ke' },
        ALL: { pos: ['n', 'pron'], slot: 40, op: 'before', w: 'wa' },
        DAT: { pos: ['n', 'pron'], slot: 40, op: 'before', w: 'wa' },
        ABL: { pos: ['n', 'pron'], slot: 40, op: 'before', w: 'me' },
        INS: { pos: ['n', 'pron'], slot: 40, op: 'before', w: 'ha' },
        COM: { pos: ['n', 'pron'], slot: 40, op: 'before', w: 'ha' },
        GEN: { pos: ['n', 'pron'], slot: 40, op: 'before', w: 'o' },
        PST: { pos: ['v'], slot: 10, op: 'prefix', v: 'in', c: 'i' },
        PRS: { pos: ['v'], slot: 10, op: 'prefix', v: 'an', c: 'a' },
        FUT: { pos: ['v'], slot: 10, op: 'prefix', v: 'un', c: 'u' },
        IMP: { pos: ['v'], slot: 12, op: 'suffix', v: 'wa', c: 'awa' },
        NEG: { pos: ['v'], slot: 50, op: 'before', w: 'mo' },
      },
      powers: [[1000, 'hāmu'], [100, 'lāni'], [10, 'pōna']],
      gen: {
        onsets: [['m', 3], ['n', 3], ['l', 3], ['r', 2], ['h', 3], ['k', 2], ['t', 2], ['w', 2], ['s', 2], ['p', 1], ['ng', 1], ['y', 1], ['', 1.5]],
        vowels: [['a', 4], ['e', 2], ['i', 2], ['o', 3], ['u', 2]], longChance: 0.15,
        codas: [['l', 1], ['n', 1], ['s', 1]], codaChance: 0.08, codaFinalOnly: true,
        sylCommon: [[2, 1]], sylOther: [[2, 7], [3, 3]],
      },
    },
    ash: {
      id: 'ash', name: 'Ashtongue', native: 'Ushdak',
      vowels: 'aeiou',
      tags: {
        AGT: { pos: ['v', 'n'], to: 'n', slot: 1, op: 'suffix', v: 'rok', c: 'ok' },
        PLACE: { pos: ['v', 'n'], to: 'n', slot: 1, op: 'suffix', v: 'dun', c: 'dun' },
        TOOL: { pos: ['v'], to: 'n', slot: 1, op: 'suffix', v: 'gat', c: 'gat' },
        ABST: { pos: ['adj', 'v'], to: 'n', slot: 1, op: 'suffix', v: 'net', c: 'et' },
        COMP: { pos: ['adj'], slot: 5, op: 'suffix', v: 'r', c: 'ar' },
        PL: { pos: ['n', 'pron'], slot: 10, op: 'suffix', v: 't', c: 'ut' },
        ERG: { pos: ['n', 'pron'], slot: 20, op: 'suffix', v: 'k', c: 'ak' },
        GEN: { pos: ['n', 'pron'], slot: 20, op: 'suffix', v: 'n', c: 'in' },
        DAT: { pos: ['n', 'pron'], slot: 20, op: 'suffix', v: 'ta', c: 'ta' },
        ALL: { pos: ['n', 'pron'], slot: 20, op: 'suffix', v: 'ta', c: 'ta' },
        LOC: { pos: ['n', 'pron'], slot: 20, op: 'suffix', v: 'ri', c: 'ir' },
        ABL: { pos: ['n', 'pron'], slot: 20, op: 'suffix', v: 'tor', c: 'tor' },
        INS: { pos: ['n', 'pron'], slot: 20, op: 'suffix', v: 'sh', c: 'esh' },
        COM: { pos: ['n', 'pron'], slot: 20, op: 'suffix', v: 'dum', c: 'dum' },
        FAIL: { pos: ['v'], slot: 5, op: 'suffix', v: 'kh', c: 'ukh' },
        PST: { pos: ['v'], slot: 10, op: 'suffix', v: 'd', c: 'ad' },
        PRS: { pos: ['v'], slot: 10, op: 'none' },
        FUT: { pos: ['v'], slot: 10, op: 'suffix', v: 's', c: 'os' },
        IMP: { pos: ['v'], slot: 10, op: 'suffix', v: 'ro', c: 'o' },
        HON: { pos: ['v'], slot: 20, op: 'prefix', v: 'h', c: 'ha' },
        NEG: { pos: ['v'], slot: 30, op: 'prefix', v: 'ub', c: 'ub' },
      },
      powers: [[1728, 'kul'], [144, 'grot'], [12, 'drum']],
      gen: {
        onsets: [['k', 3], ['t', 3], ['d', 2], ['g', 2], ['b', 2], ['p', 1], ['q', 1], ['r', 2], ['sh', 2], ['s', 1], ['kh', 1], ['m', 1], ['n', 1], ['l', 1], ['h', 1], ["t'", 1], ["k'", 1], ['kr', 1], ['tr', 1], ['dr', 1], ['gr', 1], ['br', 1], ['sk', 1], ['st', 1], ['', 1]],
        vowels: [['a', 3], ['o', 3], ['u', 3], ['e', 2], ['i', 1]], longChance: 0,
        codas: [['k', 3], ['t', 2], ['d', 1], ['g', 1], ['r', 2], ['rr', 1], ['sh', 2], ['sk', 1], ['kt', 1], ['rk', 1], ['rt', 1], ['n', 1], ['m', 1], ['l', 1], ['kh', 1]],
        codaChance: 0.9, codaFinalOnly: false, codaMid: 0.3,
        sylCommon: [[1, 1]], sylOther: [[1, 6], [2, 4]],
      },
    },
    deep: {
      id: 'deep', name: 'Deepcant', native: 'Nǀumbra',
      vowels: 'aeiou',
      tags: {
        AGT: { pos: ['v'], to: 'n', slot: 1, op: 'suffix', v: 'ndo', c: 'ondo' },
        PLACE: { pos: ['v', 'n'], to: 'n', slot: 1, op: 'suffix', v: 'mba', c: 'umba' },
        TOOL: { pos: ['v'], to: 'n', slot: 1, op: 'suffix', v: 'ǁi', c: 'uǁi' },
        ABST: { pos: ['adj', 'v'], to: 'n', slot: 1, op: 'suffix', v: 'woon', c: 'oon' },
        COMP: { pos: ['adj'], slot: 5, op: 'suffix', v: 'nda', c: 'anda' },
        PL: { pos: ['n', 'pron'], slot: 10, op: 'redup' },
        LOC: { pos: ['n', 'pron'], slot: 40, op: 'before', w: 'ra' },
        ALL: { pos: ['n', 'pron'], slot: 40, op: 'before', w: 'ǀu' },
        DAT: { pos: ['n', 'pron'], slot: 40, op: 'before', w: 'ǀu' },
        ABL: { pos: ['n', 'pron'], slot: 40, op: 'before', w: 'bo' },
        INS: { pos: ['n', 'pron'], slot: 40, op: 'before', w: 'ǁe' },
        COM: { pos: ['n', 'pron'], slot: 40, op: 'before', w: 'ǁe' },
        GEN: { pos: ['n', 'pron'], slot: 40, op: 'before', w: 'ŋo' },
        OATH: { pos: ['v'], slot: 5, op: 'prefix', v: 'g', c: 'gu' },
        IMP: { pos: ['v'], slot: 10, op: 'suffix', v: 'ŋ', c: 'aŋ' },
        NEG: { pos: ['v'], slot: 30, op: 'before', w: 'ŋa' },
        PST: { pos: ['v'], slot: 40, op: 'before', w: 'ǁo' },
        PRS: { pos: ['v'], slot: 40, op: 'none' },
        FUT: { pos: ['v'], slot: 40, op: 'before', w: 'maa' },
      },
      powers: [[1000, 'dausu'], [100, 'hundu'], [10, 'ǃoŋ']],
      gen: {
        onsets: [['ǃ', 3], ['ǀ', 3], ['ǁ', 3], ['nǃ', 1], ['nǀ', 1], ['nǁ', 1], ['b', 2], ['d', 1], ['g', 2], ['m', 2], ['n', 1], ['ŋ', 1], ['w', 1], ['r', 1], ['h', 1], ['l', 1], ['br', 1], ['gr', 1], ['dr', 1]],
        vowels: [['a', 3], ['o', 4], ['u', 4], ['e', 1], ['i', 1]], longChance: 0.2, longDouble: true,
        codas: [['m', 2], ['n', 2], ['ŋ', 1], ['mm', 1], ['nn', 1]], codaChance: 0.25, codaFinalOnly: true,
        sylCommon: [[1, 1], [2, 1]], sylOther: [[2, 1]],
      },
    },
    spore: {
      id: 'spore', name: 'Spore-speech', native: '',
      vowels: 'aeiu',
      classes: { LIV: 'hu', DEAD: 'ti', WORN: 'sha', THING: 'pa', CHOIR: 'su' },
      tags: {
        LIV: { pos: ['n', 'pron', 'v'], slot: 5, op: 'prefix', v: 'hu', c: 'hu', cls: true },
        DEAD: { pos: ['n', 'pron', 'v'], slot: 5, op: 'prefix', v: 'ti', c: 'ti', cls: true },
        WORN: { pos: ['n', 'pron', 'v'], slot: 5, op: 'prefix', v: 'sha', c: 'sha', cls: true },
        THING: { pos: ['n', 'pron', 'v'], slot: 5, op: 'prefix', v: 'pa', c: 'pa', cls: true },
        CHOIR: { pos: ['n', 'pron', 'v'], slot: 5, op: 'prefix', v: 'su', c: 'su', cls: true },
        KNOWN: { pos: ['v'], slot: 3, op: 'suffix', v: 'shi', c: 'ishi' },
        UNTASTED: { pos: ['v'], slot: 3, op: 'suffix', v: 'pu', c: 'upu' },
        PL: { pos: ['n', 'pron'], slot: 10, op: 'redup' },
        NEG: { pos: ['v'], slot: 30, op: 'before', w: 'fi' },
        LOC: { pos: ['n', 'pron'], slot: 35, op: 'before', w: 'ki' },
        TOP: { pos: ['n', 'pron'], slot: 40, op: 'after', w: 'fa' },
      },
      alias: { PST: 'KNOWN', FUT: 'UNTASTED', PRS: '', ALL: 'LOC', DAT: 'LOC', ABL: 'LOC', INS: 'LOC', COM: 'LOC', GEN: 'LOC', DEF: '' },
      numbers: { 1: 'piku', 2: 'tapi', 3: 'suki' },
      gen: {
        onsets: [['p', 2], ['t', 2], ['k', 2], ['f', 2], ['s', 2], ['sh', 2], ['h', 1], ['hr', 1], ['sp', 1], ['st', 1], ['sk', 1]],
        vowels: [['a', 2], ['i', 3], ['u', 3], ['e', 1]], longChance: 0,
        codas: [['s', 1]], codaChance: 0.08, codaFinalOnly: true,
        sylCommon: [[2, 1]], sylOther: [[2, 6], [3, 4]],
      },
    },
  };
  // Tidespeak, Ashtongue and Deepcant mark all seven relations; the grammar entries say which.
  ['tide', 'deep'].forEach(id => CASES.forEach(c => { if (!G[id].tags[c]) throw new Error(id + ' ' + c); }));

  /* ---------------- small helpers ---------------- */
  const chars = s => Array.from(s);
  function hash(s) { let h = 2166136261; for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { let s = seed || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 1000003) / 1000003; }; }
  function pick(r, arr) { let tot = 0; for (const a of arr) tot += a[1]; let x = r() * tot; for (const a of arr) { x -= a[1]; if (x < 0) return a[0]; } return arr[arr.length - 1][0]; }
  const isV = (g, ch) => !!ch && g.vowels.includes(ch);
  const firstCh = w => chars(w)[0] || '';
  const lastCh = w => { const c = chars(w); return c[c.length - 1] || ''; };

  function firstSyllable(g, w) {
    const c = chars(w); let i = 0;
    while (i < c.length && !isV(g, c[i])) i++;
    return c.slice(0, Math.min(i + 1, c.length)).join('');
  }
  function lengthen(g, w) {
    const c = chars(w), last = c[c.length - 1];
    if (g.long && g.long[last]) { c[c.length - 1] = g.long[last]; return c.join(''); }
    if (isV(g, last)) return w + (g.lengthenAgain || '');
    return w + (g.lengthenCons || '');
  }

  /* ---------------- coining new words ---------------- */
  function coin(g, key, pos, common, attempt) {
    const r = rng(hash(g.id + '|' + key + '|' + pos + '|' + (attempt || 0)) || 7);
    const gen = g.gen, n = pick(r, common ? gen.sylCommon : gen.sylOther);
    let w = '';
    for (let i = 0; i < n; i++) {
      let on = pick(r, gen.onsets);
      if (i > 0 && on === '') on = pick(r, gen.onsets.filter(o => o[0])); // no vowel clashes inside words
      let v = pick(r, gen.vowels);
      if (gen.longChance && r() < gen.longChance) v = gen.longDouble ? v + v : (g.long && g.long[v]) || v;
      w += on + v;
      const final = i === n - 1;
      const cc = final ? gen.codaChance : (gen.codaFinalOnly ? 0 : (gen.codaMid || 0));
      if (cc && r() < cc) w += pick(r, gen.codas);
    }
    return w;
  }

  /* ---------------- dictionaries from the world file ---------------- */
  // "### Tidespeak Dictionary `[CANON]`" entries; fields "- **People (nouns):** person = ta · ..."
  function loadDictionaries(md) {
    const out = {};
    let cur = null;
    md.replace(/\r\n/g, '\n').split('\n').forEach(line => {
      const h = /^###\s+(.+?)\s+Dictionary\s+`\[\w+\]`/.exec(line);
      if (h) { cur = Object.keys(G).find(id => G[id].name === h[1]) || null; if (cur) out[cur] = []; return; }
      if (/^#{1,3}\s/.test(line)) { cur = null; return; }
      if (!cur) return;
      const f = /^- \*\*(.+?) \(([a-z ]+)\):\*\*\s*(.*)$/.exec(line);
      if (!f || !POSWORD[f[2]]) return;
      const pos = POSWORD[f[2]];
      f[3].split(' · ').forEach(item => {
        const m = /^(.+?) = (.+)$/.exec(item.trim());
        if (m) out[cur].push({ key: m[1].trim().replace(/ /g, '_'), form: m[2].trim(), pos, field: f[1] });
      });
    });
    return out;
  }

  function Lang(id, entries) {
    const g = G[id];
    if (!g) throw new Error('No language ' + id);
    const byKey = {}, byForm = {}, gram = {}, nums = {};
    const add = e => {
      if (g.classes && (e.pos === 'n' || e.pos === 'pron')) {
        const k = Object.keys(g.classes).find(c => e.form.startsWith(g.classes[c]) && e.form.length > g.classes[c].length);
        if (k) { e.cls = k; e.stem = e.form.slice(g.classes[k].length); }
      }
      if (e.pos === 'part') gram[e.form] = e;
      (byKey[e.key] = byKey[e.key] || []).push(e);
    };
    (entries || []).forEach(add);
    const L = { g, id, name: g.name, byKey, byForm, gram, warnings: [], coined: [] };

    /* ---- numbers ---- */
    const units = {};
    (entries || []).filter(e => /^\d+$/.test(e.key)).forEach(e => { nums[e.form] = +e.key; units[+e.key] = e.form; });
    L.number = n => {
      n = Math.round(n);
      if (g.numbers) return g.numbers[n] || (byKey.many ? byKey.many[0].form : 'many');
      if (n <= 0) return units[0] || String(n);
      const parts = [];
      for (const [val, word] of g.powers) {
        const k = Math.floor(n / val);
        if (k) { parts.push((k > 1 ? units[k] : '') + word); n -= k * val; }
      }
      if (n) parts.push(units[n]);
      return parts.join(' ');
    };
    L.numberValue = w => {
      if (g.numbers) { const k = Object.keys(g.numbers).find(k => g.numbers[k] === w); return k ? +k : null; }
      if (w in nums) return nums[w];
      for (const [val, word] of g.powers) {
        if (w === word) return val;
        if (w.endsWith(word) && (w.slice(0, -word.length) in nums)) return nums[w.slice(0, -word.length)] * val;
      }
      return null;
    };

    /* ---- one word ---- */
    function entryFor(key, tags) {
      const list = byKey[key];
      if (!list) return null;
      if (list.length === 1) return list[0];
      const t = tags.map(x => g.tags[x]).find(Boolean);
      return (t && list.find(e => t.pos.includes(e.pos))) || list[0];
    }
    function normTags(tags) {
      const out = [];
      tags.forEach(t => {
        let x = t;
        if (g.alias && t in g.alias) x = g.alias[t];
        if (!x) return;
        if (!g.tags[x]) { L.warnings.push(g.name + ' has no ' + t); return; }
        if (!out.includes(x)) out.push(x);
      });
      return out.sort((a, b) => g.tags[a].slot - g.tags[b].slot);
    }
    function base(key, pos, tags) {
      const e = entryFor(key, tags);
      if (e) return e;
      const guess = pos || (tags.some(t => g.tags[t] && g.tags[t].pos[0] === 'v') ? 'v' : 'n');
      let form = coin(g, key, guess, false, 0), a = 1;
      while (byForm[form] || gram[form]) form = coin(g, key, guess, false, a++);
      const ne = { key, form, pos: guess, coined: true };
      if (g.classes && guess === 'n') { ne.cls = 'THING'; ne.stem = form; ne.form = g.classes.THING + form; }
      add(ne); byForm[ne.form] = ne; L.coined.push(ne);
      return ne;
    }
    function apply(t, w) {
      const x = g.tags[t];
      switch (x.op) {
        case 'prefix': return (isV(g, firstCh(w)) ? x.v : x.c) + w;
        case 'suffix': return w + (isV(g, lastCh(w)) ? x.v : x.c);
        case 'lengthen': return lengthen(g, w);
        case 'redup': return firstSyllable(g, w) + w;
        default: return w;
      }
    }
    L.word = function (tok) {
      // tok: {key, tags, name} -> {before:[], word, after:[]}
      let tags = normTags(tok.tags || []);
      let w, pos;
      if (tok.name) { w = tok.key; pos = 'n'; }
      else {
        const e = base(tok.key, tok.pos, tags);
        pos = e.pos;
        if (e.cls) {
          const own = tags.find(t => g.tags[t].cls);
          if (!own) tags = normTags(tags.concat([e.cls]));
          w = e.stem;
        } else w = e.form;
      }
      const before = [], after = [];
      tags.forEach(t => {
        const x = g.tags[t];
        if (x.op === 'before') before.unshift(x.w);
        else if (x.op === 'after') after.push(x.w);
        else w = apply(t, w);
        if (x.to) pos = x.to;
      });
      return { before, word: w, after, pos };
    };

    /* ---- whole sentences ---- */
    L.tokens = function (gloss) {
      return gloss.trim().split(/\s+/).filter(Boolean).map(s => {
        if (PUNCT.test(s)) return { punct: s };
        if (/^#\d+$/.test(s)) return { num: +s.slice(1) };
        const [key, ...tags] = s.split('.');
        const known = byKey[key];
        if (known && known[0].pos === 'part') return { key, tags, gram: true };
        if (known) return { key, tags };
        if (/^[A-Z]{2,}$|^Q$/.test(key)) return { key, tags, gram: true };
        if (/^[A-Z]/.test(key)) return { key, tags, name: true };
        return { key, tags };
      });
    };
    L.render = function (gloss) {
      const words = [];
      L.tokens(gloss).forEach(t => {
        if (t.punct) { if (words.length) words[words.length - 1] += t.punct; else words.push(t.punct); return; }
        if (t.num != null) { words.push(L.number(t.num)); return; }
        if (t.gram) {
          const e = (byKey[t.key] || [])[0];
          if (!e) { L.warnings.push(g.name + ' has no grammar word ' + t.key); return; }
          words.push(e.form); return;
        }
        const r = L.word(t);
        words.push(...r.before, r.word, ...r.after);
      });
      let s = words.join(' ');
      const c = chars(s);
      if (c.length && c[0] !== c[0].toUpperCase()) { c[0] = c[0].toUpperCase(); s = c.join(''); }
      return s;
    };

    /* ---- reading a sentence back ---- */
    const particles = {};
    Object.keys(g.tags).forEach(t => {
      const x = g.tags[t];
      if ((x.op === 'before' || x.op === 'after') && !particles[x.w]) particles[x.w] = { tag: t, dir: x.op, pos: x.pos };
    });
    const numberWords = w => L.numberValue(w) != null;
    function analyze(word) {
      const found = [];
      const keys = Object.keys(g.tags).filter(t => ['prefix', 'suffix', 'lengthen', 'redup'].includes(g.tags[t].op));
      function leaf(form, tags, need) {
        Object.values(byKey).forEach(list => list.forEach(e => {
          const surface = e.cls ? e.stem : e.form;
          if (surface !== form) return;
          if (need && !need.includes(e.pos)) return;
          if (e.cls && !tags.some(t => g.tags[t].cls)) return;
          if (!e.cls && tags.some(t => g.tags[t].cls) && e.pos !== 'v') return;
          found.push({ key: e.key, tags: tags.slice(), pos: e.pos, e });
        }));
        if (/^[A-Z]/.test(form) && tags.length && !tags.some(t => g.tags[t].cls)) found.push({ key: form, tags: tags.slice(), name: true });
      }
      function rec(form, tags, need, maxSlot, depth) {
        leaf(form, tags, need);
        if (depth > 6) return;
        keys.forEach(t => {
          const x = g.tags[t];
          if (tags.includes(t) || x.slot > maxSlot) return;
          if (x.cls && tags.some(u => g.tags[u].cls)) return;
          let outPos = x.to ? [x.to] : x.pos;
          if (need && !outPos.some(p => need.includes(p))) return;
          const innerNeed = x.to ? x.pos : (need ? x.pos.filter(p => need.includes(p)) : x.pos);
          const cand = [];
          if (x.op === 'prefix') [x.v, x.c].forEach(a => { if (a && form.startsWith(a) && form.length > a.length) cand.push(form.slice(a.length)); });
          if (x.op === 'suffix') [x.v, x.c].forEach(a => { if (a && form.endsWith(a) && form.length > a.length) cand.push(form.slice(0, -a.length)); });
          if (x.op === 'redup') { const f1 = firstSyllable(g, form); if (f1 && form.slice(f1.length).startsWith(f1)) cand.push(form.slice(f1.length)); }
          if (x.op === 'lengthen') {
            const c = chars(form), last = c[c.length - 1];
            const sh = g.long && Object.keys(g.long).find(k => g.long[k] === last);
            if (sh) cand.push(c.slice(0, -1).join('') + sh);
            if (g.lengthenCons && form.endsWith(g.lengthenCons)) cand.push(form.slice(0, -g.lengthenCons.length));
            if (g.lengthenAgain && form.endsWith(g.lengthenAgain)) cand.push(form.slice(0, -g.lengthenAgain.length));
          }
          [...new Set(cand)].forEach(st => rec(st, [t].concat(tags), innerNeed, x.slot - 0.001, depth + 1));
        });
      }
      rec(word, [], null, 999, 0);
      // keep only analyses that render back to exactly this word
      const ok = found.filter(a => {
        const r = L.word({ key: a.key, tags: a.tags, name: a.name, pos: a.pos });
        return r.word === word;
      });
      ok.sort((a, b) => (a.name ? 1 : 0) - (b.name ? 1 : 0) || a.tags.length - b.tags.length);
      return ok;
    }
    L.analyze = analyze;
    L.parse = function (text) {
      const raw = text.trim().split(/\s+/).filter(Boolean);
      const out = [];
      let pendingBefore = [], first = true;
      for (let i = 0; i < raw.length; i++) {
        let w = raw[i];
        const m = /^(.*?)([,.!?;:…"“”]*)$/.exec(w);
        w = m[1]; const p = m[2];
        if (w) {
          // numbers
          const w0 = first ? (c => { c[0] = c[0].toLowerCase(); return c.join(''); })(chars(w)) : w;
          if (numberWords(w0)) {
            let val = L.numberValue(w0), j = i;
            while (!/[,.!?;:]$/.test(raw[j]) && j + 1 < raw.length && numberWords(raw[j + 1].replace(/[,.!?;:…"“”]+$/, ''))) { j++; val += L.numberValue(raw[j].replace(/[,.!?;:…"“”]+$/, '')); }
            const pp = /([,.!?;:…"“”]*)$/.exec(raw[j])[1];
            if (g.numbers && val > 3) out.push({ key: 'many', tags: [] }); else out.push({ num: val });
            if (pp) out.push({ punct: pp });
            i = j; first = false; continue;
          }
          let lw = w;
          if (first) { const c = chars(w); c[0] = c[0].toLowerCase(); lw = c.join(''); }
          if (gram[lw]) out.push({ key: gram[lw].key, tags: [], gram: true });
          else if (particles[lw] && i + 1 < raw.length && particles[lw].dir === 'before') pendingBefore.push(particles[lw].tag);
          else if (particles[lw] && particles[lw].dir === 'after' && out.length) { const prev = [...out].reverse().find(t => t.key && !t.gram); if (prev) prev.tags.push(particles[lw].tag); }
          else {
            let a = analyze(lw)[0];
            if (!a && lw !== w) a = analyze(w)[0];
            if (!a) a = /^[A-Z]/.test(w) ? { key: w, tags: [], name: true } : { key: '?' + lw, tags: [] };
            const tags = a.tags.filter(t => !(a.e && a.e.cls === t && a.pos !== 'v')).concat(pendingBefore);
            out.push({ key: a.key, tags, name: a.name });
            pendingBefore = [];
          }
          first = false;
        }
        if (p) { out.push({ punct: p }); if (/[.!?]/.test(p)) first = true; }
      }
      return out.map(t => t.punct ? t.punct : t.num != null ? '#' + t.num
        : [t.key].concat(normTags(t.tags)).join('.')).join(' ');
    };
    L.interlinear = function (gloss) {
      const rows = [];
      L.tokens(gloss).forEach(t => {
        if (t.punct) return;
        if (t.num != null) { rows.push({ form: L.number(t.num), gloss: String(t.num) }); return; }
        if (t.gram) { const e = (byKey[t.key] || [])[0]; if (e) rows.push({ form: e.form, gloss: t.key }); return; }
        const r = L.word(t);
        rows.push({ form: [...r.before, r.word, ...r.after].join(' '), gloss: [t.key.replace(/_/g, ' ')].concat(t.tags).join('.') });
      });
      return rows;
    };
    return L;
  }

  const api = { G, POSWORD, loadDictionaries, Lang, coin, hash,
    load(md) { const d = loadDictionaries(md); const out = {}; Object.keys(d).forEach(id => { out[id] = Lang(id, d[id]); }); return out; } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MarrowLang = api;
})(typeof window !== 'undefined' ? window : this);
