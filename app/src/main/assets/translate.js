/* translate.js — reads plain English and builds the gloss each Marrow language needs, in that
   language's own word order; lang.js then turns the gloss into the real sentence.
   It understands ordinary sentences: who does what to what, when, where, with whom; questions,
   orders, "not", numbers, and names. Runs in the app and in node (tests). */
(function (root) {
  'use strict';

  const IRREG_V = {
    saw: 'see', seen: 'see', came: 'come', went: 'go', gone: 'go', ate: 'eat', eaten: 'eat', drank: 'drink', drunk: 'drink',
    ran: 'run', swam: 'swim', swum: 'swim', fell: 'fall', fallen: 'fall', rose: 'rise', risen: 'rise', sat: 'sit', stood: 'stand',
    slept: 'sleep', woke: 'wake', woken: 'wake', knew: 'know', known: 'know', thought: 'think', said: 'say', spoke: 'speak',
    spoken: 'speak', told: 'tell', gave: 'give', given: 'give', took: 'take', taken: 'take', brought: 'bring', held: 'hold',
    threw: 'throw', thrown: 'throw', made: 'make', built: 'build', broke: 'break', broken: 'break', found: 'find', lost: 'lose',
    hid: 'hide', hidden: 'hide', sold: 'sell', bought: 'buy', paid: 'pay', stole: 'steal', stolen: 'steal', fought: 'fight',
    won: 'win', left: 'leave', led: 'lead', met: 'meet', forgot: 'forget', forgotten: 'forget', taught: 'teach',
    understood: 'understand', sang: 'sing', sung: 'sing', swore: 'swear', sworn: 'swear', wrote: 'write', written: 'write',
    grew: 'grow', grown: 'grow', forgave: 'forgive', forgiven: 'forgive', bled: 'bleed', felt: 'feel', heard: 'hear',
    sought: 'seek', dug: 'dig', chose: 'choose', chosen: 'choose', lay: 'lie_down', lain: 'lie_down', began: 'start',
    begun: 'start', burnt: 'burn', dove: 'dive', hurt: 'hurt', cut: 'cut', hit: 'hit', read: 'read', got: 'take',
    gotten: 'take', kept: 'hold', spent: 'pay', meant: 'say', fled: 'run', flew: 'go', drove: 'lead', rode: 'go',
  };
  const BARE_PAST = new Set(['hurt', 'cut', 'hit', 'read']);
  const IRREG_N = { men: 'man', women: 'woman', children: 'child', teeth: 'tooth', feet: 'foot', knives: 'knife', wives: 'wife',
    lives: 'life', leaves: 'leaf', thieves: 'thief', mice: 'rat', geese: 'bird' };
  const SYN = { begin: 'start', end: 'finish', keep: 'hold', talk: 'speak', murder: 'kill', slay: 'kill', reply: 'answer',
    travel: 'go', ocean: 'sea', vessel: 'ship', kid: 'child', kids: 'child', mom: 'mother', mum: 'mother', dad: 'father',
    folk: 'people', get: 'take', hi: 'hello', bye: 'goodbye', farewell: 'goodbye', ok: 'yes', okay: 'yes', yeah: 'yes',
    nope: 'no', thank: 'thanks', corpse: 'body', huge: 'big', large: 'big', little: 'small', tiny: 'small', great: 'big',
    stone: 'stone', rocks: 'rock', town: 'town', god: 'being', gods: 'being', ancient: 'old', kill: 'kill', look: 'look',
    afraid: 'afraid', scared: 'afraid', happy: 'good', sad: 'bad', angry: 'bad', fast: 'fast', quickly: 'fast',
    lady: 'woman', boy: 'child', girl: 'child', baby: 'child', sir: 'lord', ruler: 'king', master: 'lord' };
  const PRON = { i: ['I'], me: ['I'], myself: ['I'], my: ['I', 'GEN'], mine: ['I', 'GEN'], you: ['you'], yourself: ['you'],
    your: ['you', 'GEN'], yours: ['you', 'GEN'], he: ['he'], him: ['he'], himself: ['he'], his: ['he', 'GEN'], she: ['he'],
    herself: ['he'], hers: ['he', 'GEN'], it: ['he'], itself: ['he'], its: ['he', 'GEN'], we: ['we'], us: ['we'],
    ourselves: ['we'], our: ['we', 'GEN'], ours: ['we', 'GEN'], they: ['they'], them: ['they'], themselves: ['they'],
    their: ['they', 'GEN'], theirs: ['they', 'GEN'] };
  const SUBJ_PRON = new Set(['i', 'you', 'he', 'she', 'it', 'we', 'they']);
  const AUX = { will: 'FUT', shall: 'FUT', would: 'FUT', do: 'PRS', does: 'PRS', did: 'PST', am: 'PRS', is: 'PRS', are: 'PRS',
    was: 'PST', were: 'PST', have: 'PRS', has: 'PRS', had: 'PST', be: '', been: '', being: '' };
  const BE = new Set(['am', 'is', 'are', 'was', 'were', 'be', 'been', 'being']);
  const HAVE = new Set(['have', 'has', 'had']);
  const DO = new Set(['do', 'does', 'did']);
  const MODAL = { can: ['can', 'PRS'], could: ['can', 'PST'], must: ['must', 'PRS'], should: ['must', 'PRS'], may: ['can', 'PRS'], might: ['can', 'PST'] };
  const PREP = { in: 'LOC', on: 'LOC', at: 'LOC', under: 'LOC', over: 'LOC', through: 'LOC', across: 'LOC', beside: 'LOC',
    behind: 'LOC', among: 'LOC', upon: 'LOC', within: 'LOC', into: 'ALL', onto: 'ALL', to: 'ALL', toward: 'ALL', towards: 'ALL',
    for: 'DAT', from: 'ABL', with: 'WITH', by: 'INS', of: 'GEN', about: 'LOC', against: 'LOC', after: 'ABL', before: 'LOC' };
  const DET = { the: 'DEF', a: '', an: '', these: 'this', those: 'that' };
  const NOT = new Set(['not', 'no-longer']);
  const INTERJ = new Set(['hello', 'goodbye', 'thanks', 'please', 'sorry', 'yes', 'no', 'hi', 'bye', 'farewell', 'thank', 'ok', 'okay', 'yeah', 'nope', 'danger']);
  const WH = new Set(['who', 'what', 'where', 'when', 'why', 'how', 'which']);
  const CONJ = new Set(['and', 'or', 'but', 'if', 'because', 'so']);
  const NUM1 = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11,
    twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20,
    thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, dozen: 12 };
  const CONTRACT = [[/\bcan['’]t\b/gi, 'can not'], [/\bcannot\b/gi, 'can not'], [/\bwon['’]t\b/gi, 'will not'], [/\bshan['’]t\b/gi, 'will not'],
    [/n['’]t\b/gi, ' not'], [/['’]ll\b/gi, ' will'], [/['’]re\b/gi, ' are'], [/\bi['’]m\b/gi, 'I am'], [/['’]ve\b/gi, ' have'],
    [/['’]d\b/gi, ' would'], [/\b(he|she|it|that|there|what|where|who|how|here)['’]s\b/gi, '$1 is'], [/\blet['’]s\b/gi, 'we will'],
    [/\by['’]all\b/gi, 'you all'], [/\bthank you\b/gi, 'thanks']];

  /* ---------------- words ---------------- */
  function has(L, key, pos) { return (L.byKey[key] || []).some(e => !pos || e.pos === pos); }
  function posOf(L, key) { return (L.byKey[key] || []).map(e => e.pos); }

  // Every reading of one English word: [{key, pos, tags, form}]
  function readings(w, L) {
    const out = [], seen = new Set();
    const add = (key, tags, only, form) => {
      posOf(L, key).forEach(pos => {
        if (only && !only.includes(pos)) return;
        const id = key + '|' + pos + '|' + tags.join('.');
        if (seen.has(id)) return; seen.add(id);
        out.push({ key, pos, tags: tags.slice(), form: form || '' });
      });
    };
    add(w, []);
    if (SYN[w]) add(SYN[w], []);
    if (IRREG_V[w]) add(IRREG_V[w], BARE_PAST.has(w) ? [] : ['PST'], ['v'], 'past');
    if (BARE_PAST.has(w)) add(w, ['PST'], ['v'], 'past');
    if (IRREG_N[w]) add(IRREG_N[w], ['PL'], ['n']);
    const tryStem = (stem, tag, only, form) => { add(stem, tag ? [tag] : [], only, form); if (SYN[stem]) add(SYN[stem], tag ? [tag] : [], only, form); };
    if (/ies$/.test(w)) { tryStem(w.slice(0, -3) + 'y', 'PL', ['n']); tryStem(w.slice(0, -3) + 'y', '', ['v'], '3s'); }
    if (/es$/.test(w)) { tryStem(w.slice(0, -2), 'PL', ['n']); tryStem(w.slice(0, -2), '', ['v'], '3s'); }
    if (/s$/.test(w) && !/ss$/.test(w)) { tryStem(w.slice(0, -1), 'PL', ['n']); tryStem(w.slice(0, -1), '', ['v'], '3s'); }
    if (/ves$/.test(w)) tryStem(w.slice(0, -3) + 'f', 'PL', ['n']);
    if (/ied$/.test(w)) tryStem(w.slice(0, -3) + 'y', 'PST', ['v'], 'past');
    if (/ed$/.test(w)) {
      const s = w.slice(0, -2);
      tryStem(s, 'PST', ['v'], 'past'); tryStem(s + 'e', 'PST', ['v'], 'past'); tryStem(w.slice(0, -1), 'PST', ['v'], 'past');
      if (/(.)\1$/.test(s)) tryStem(s.slice(0, -1), 'PST', ['v'], 'past');
    }
    if (/ing$/.test(w)) {
      const s = w.slice(0, -3);
      tryStem(s, '', ['v'], 'ing'); tryStem(s + 'e', '', ['v'], 'ing');
      if (/(.)\1$/.test(s)) tryStem(s.slice(0, -1), '', ['v'], 'ing');
      if (/y$/.test(s)) tryStem(s.slice(0, -1) + 'ie', '', ['v'], 'ing');
    }
    if (/est$|er$/.test(w)) {
      const s = w.replace(/(est|er)$/, '');
      [s, s + 'e', /(.)\1$/.test(s) ? s.slice(0, -1) : '', /i$/.test(s) ? s.slice(0, -1) + 'y' : ''].filter(Boolean).forEach(x => tryStem(x, 'COMP', ['adj']));
    }
    if (/ly$/.test(w)) tryStem(w.slice(0, -2), '', ['adj']);
    return out;
  }

  function numberAt(toks, i) {
    // digits, or English number words ("two hundred and twelve")
    const t = toks[i];
    if (!t) return null;
    if (/^\d+$/.test(t.w)) return { value: +t.w, len: 1 };
    let j = i, total = 0, cur = 0, any = false;
    while (j < toks.length) {
      const w = toks[j].w;
      if (w in NUM1) { cur += NUM1[w]; any = true; j++; continue; }
      if (w === 'hundred' && (any || cur === 0)) { cur = (cur || 1) * 100; any = true; j++; continue; }
      if (w === 'thousand' && (any || cur === 0)) { total += (cur || 1) * 1000; cur = 0; any = true; j++; continue; }
      if (w === 'and' && any && toks[j + 1] && (toks[j + 1].w in NUM1)) { j++; continue; }
      if ((w === 'a') && toks[j + 1] && /^(hundred|thousand|dozen)$/.test(toks[j + 1].w)) { j++; continue; }
      break;
    }
    return any ? { value: total + cur, len: j - i } : null;
  }

  /* ---------------- sentences ---------------- */
  function tokenize(text) {
    let s = ' ' + text + ' ';
    CONTRACT.forEach(([re, to]) => { s = s.replace(re, to); });
    s = s.replace(/(\w)['’]s\b/g, '$1 \u0001s');
    const raw = s.match(/[A-Za-zÀ-ÿ\u0001'’-]+|\d+|[.!?,;:]/g) || [];
    return raw.map(r => ({ w: r === '\u0001s' ? "'s" : r.toLowerCase().replace(/[’']/g, ''), orig: r }));
  }

  // "high water", "lie down": words the language keeps as one
  function mergeKeys(toks, L) {
    const out = [];
    for (let k = 0; k < toks.length; k++) {
      let done = false;
      for (const n of [3, 2]) {
        if (k + n > toks.length) continue;
        const key = toks.slice(k, k + n).map(t => t.w).join('_');
        if (L.byKey[key] && !toks.slice(k, k + n).some(t => /^[.!?,;:]$/.test(t.w))) { out.push({ w: key, orig: key }); k += n - 1; done = true; break; }
      }
      if (!done) out.push(toks[k]);
    }
    return out;
  }
  function splitSentences(toks) {
    const out = []; let cur = [];
    toks.forEach(t => { if (/^[.!?]$/.test(t.w)) { out.push({ toks: cur, end: t.w }); cur = []; } else cur.push(t); });
    if (cur.length) out.push({ toks: cur, end: '' });
    return out;
  }

  // One clause: find the verb and the roles around it.
  function parseClause(toks, L, end, first) {
    const c = { inter: [], wh: null, subj: null, verb: null, tense: null, neg: false, imp: false, q: end === '?', obj: [], comp: [], inf: null, obl: [], adv: [] };
    let i = 0;
    // greetings at the front
    while (i < toks.length && INTERJ.has(toks[i].w) && (i + 1 >= toks.length || !has(L, toks[i].w, 'v') || INTERJ.has(toks[i].w))) {
      const k = SYN[toks[i].w] || toks[i].w; if (has(L, k)) c.inter.push(k);
      i++; if (toks[i] && toks[i].w === ',') i++;
    }
    const rest = toks.slice(i);
    if (!rest.length) return c;
    // find the verb
    let vi = -1, auxTense = null, sawBe = -1, sawHave = -1, modal = null, mi = -1, wi = -1;
    let npCtx = false;
    for (let k = 0; k < rest.length; k++) {
      const w = rest[k].w;
      if (k === 0 && WH.has(w)) { c.wh = w; wi = k; npCtx = false; continue; }
      if (w in MODAL && vi < 0 && mi < 0) { modal = MODAL[w]; mi = k; continue; }
      if (w in AUX && vi < 0) {
        const t = AUX[w];
        if (t === 'FUT' || auxTense == null || (auxTense === 'PRS' && t === 'PST')) auxTense = t || auxTense;
        if (BE.has(w)) sawBe = k; if (HAVE.has(w)) sawHave = k;
        npCtx = false; continue;
      }
      if (NOT.has(w)) { c.neg = true; continue; }
      if (w === 'never') { c.adv.push('never'); continue; }
      const prevW = k > 0 ? rest[k - 1].w : '';
      const vr = readings(w, L).filter(r => r.pos === 'v');
      const capName = /^[A-Z]/.test(rest[k].orig) && !(k === 0 && first);
      const nounish = readings(w, L).some(r => ['n', 'adj', 'pron'].includes(r.pos));
      const afterSubjPron = SUBJ_PRON.has(prevW) || (prevW in AUX) || (prevW in MODAL) || NOT.has(prevW) || prevW === 'to';
      if (vr.length && !capName && vi < 0 && (!npCtx || afterSubjPron) && !(nounish && npCtx)) {
        // a noun reading right after a determiner or "of" stays a noun
        if (!(nounish && /^(the|a|an|my|your|his|her|its|our|their|this|that|these|those|of)$/.test(prevW))) { vi = k; break; }
      }
      npCtx = (w in DET) || (w in PREP) || readings(w, L).some(r => r.pos === 'adj') || /^(my|your|his|her|its|our|their)$/.test(w) || numberAt(rest, k) != null;
    }
    // the verb itself
    let verbTags = [];
    if (vi >= 0) {
      const vr = readings(rest[vi].w, L).filter(r => r.pos === 'v');
      const r = vr.find(x => x.tags.includes('PST')) && (auxTense == null) ? vr.find(x => x.tags.includes('PST')) : (vr.find(x => !x.tags.length) || vr[0]);
      c.verb = r.key; verbTags = r.tags.filter(t => t !== 'PST');
      c.tense = auxTense || (r.tags.includes('PST') ? 'PST' : 'PRS');
      if (modal) { c.inf = { verb: c.verb, obj: [] }; c.verb = modal[0]; c.tense = modal[1]; }
    } else if (modal) { c.verb = modal[0]; c.tense = modal[1]; }
    else if (sawBe >= 0) { c.verb = 'be'; c.tense = auxTense || 'PRS'; vi = sawBe; }
    else if (sawHave >= 0) { c.verb = 'have'; c.tense = auxTense || 'PRS'; vi = sawHave; }
    void verbTags;
    // who does it: what comes before the verb, minus helpers
    const before = rest.slice(0, vi < 0 ? rest.length : vi).filter((t, k) => k !== wi && k !== mi && !(t.w in AUX) && !NOT.has(t.w) && t.w !== 'never');
    const after = vi < 0 ? [] : rest.slice(vi + 1);
    if (vi >= 0 && sawBe >= 0 && vi !== sawBe && sawBe > vi) { /* "is" after the verb: leave it */ }
    if (c.verb) {
      if (before.length) c.subj = parseNP(before, L, first && wi < 0 && mi < 0 && !rest.slice(0, vi).some(t => t.w in AUX));
      else if (!c.wh && !c.q) c.imp = true;
      if (c.imp && auxTense && c.neg && !DO.has(rest[0].w)) c.imp = false;
    } else {
      // no verb at all: a phrase on its own
      c.subj = parseNP(before, L, first);
      return c;
    }
    // everything after the verb
    let k = 0;
    const take = () => after[k++];
    while (k < after.length) {
      const t = after[k];
      if (t.w === ',' || t.w === ';' || t.w === ':') { k++; continue; }
      if (NOT.has(t.w)) { c.neg = true; k++; continue; }
      if (t.w === 'to' && after[k + 1] && readings(after[k + 1].w, L).some(r => r.pos === 'v') && !readings(after[k + 1].w, L).some(r => r.pos === 'n' && after[k + 2] == null)) {
        k++; const v = readings(take().w, L).find(r => r.pos === 'v');
        const objToks = [];
        while (k < after.length && !(after[k].w in PREP) && !readings(after[k].w, L).some(r => r.pos === 'adv' && !r.tags.length && !(after[k].w in DET))) objToks.push(take());
        c.inf = { verb: v.key, obj: objToks.length ? [parseNP(objToks, L)] : [] };
        continue;
      }
      if (t.w in PREP && after[k + 1]) {
        k++;
        const np = [];
        while (k < after.length && !(after[k].w in PREP) && after[k].w !== ',' && !(np.length && isAdv(after[k].w, L))) np.push(take());
        if (np.length) {
          let rel = PREP[t.w];
          const n = parseNP(np, L);
          if (rel === 'WITH') rel = n.kind === 'pron' || n.people ? 'COM' : 'INS';
          if (rel === 'GEN' && (c.obj.length || c.comp.length)) { const host = c.obj.length ? c.obj[c.obj.length - 1] : c.comp[c.comp.length - 1]; if (host.poss) { host.poss.push(n); continue; } }
          n.rel = rel; c.obl.push(n);
        }
        continue;
      }
      if (isAdv(t.w, L) && !readings(t.w, L).some(r => r.pos === 'adj' && c.verb === 'be')) { c.adv.push(readings(t.w, L).find(r => r.pos === 'adv').key); k++; continue; }
      // a noun phrase: the thing done to, or (after "be") what something is
      const np = [];
      while (k < after.length && !(after[k].w in PREP) && after[k].w !== ',' && !(np.length && (isAdv(after[k].w, L) || after[k].w === 'to'))) {
        if (CONJ.has(after[k].w) && np.length) break;
        np.push(take());
      }
      if (np.length) {
        const n = parseNP(np, L);
        if (c.verb === 'be' || c.verb === 'become') c.comp.push(n); else c.obj.push(n);
      } else k++;
      if (k < after.length && CONJ.has(after[k].w) && (c.obj.length || c.comp.length)) {
        const list = c.verb === 'be' ? c.comp : c.obj; list.push({ conj: after[k].w }); k++;
      }
    }
    if (c.verb === 'be' && !c.subj && (c.q || c.wh) && c.comp.length) {
      const first = c.comp.shift();
      if (first.trail && first.trail.length) { c.comp.unshift(...first.trail.map(a => ({ head: a, kind: 'adj', tags: [], adjs: [], nums: [], poss: [] }))); first.trail = []; }
      c.subj = first;
    }
    [c.subj].concat(c.comp).forEach(n => { if (n && n.trail && n.trail.length && c.verb === 'be') { c.comp.push(...n.trail.map(a => ({ head: a, kind: 'adj', tags: [], adjs: [], nums: [], poss: [] }))); n.trail = []; } });
    if (c.subj && c.subj.trail && c.subj.trail.length) { c.subj.adjs.push(...c.subj.trail); c.subj.trail = []; }
    return c;
  }
  function isAdv(w, L) { return readings(w, L).some(r => r.pos === 'adv') && !(w in DET); }

  // A noun phrase: head word, describing words, numbers, owners.
  function parseNP(toks, L, sentenceStart) {
    const np = { head: null, kind: 'n', tags: [], adjs: [], nums: [], poss: [], list: null, people: false };
    toks = toks.filter(t => t.w !== ',');
    // lists: "salt and iron"
    const ci = toks.findIndex((t, k) => k > 0 && (t.w === 'and' || t.w === 'or') && !numberAt(toks, k - 1));
    if (ci > 0 && ci < toks.length - 1) {
      return { list: [parseNP(toks.slice(0, ci), L, sentenceStart), { conj: toks[ci].w }, parseNP(toks.slice(ci + 1), L)], tags: [], adjs: [], nums: [], poss: [] };
    }
    for (let k = 0; k < toks.length; k++) {
      const t = toks[k], w = t.w;
      if (w === "'s") { if (np.head) { np.poss.push({ head: np.head, kind: np.kind, tags: np.tags.filter(x => x === 'PL'), adjs: np.adjs, nums: np.nums, poss: np.poss.slice() }); np.head = null; np.tags = []; np.adjs = []; np.nums = []; } continue; }
      if (w in DET) { if (DET[w] === 'DEF') np.tags.push('DEF'); else if (DET[w]) { np.adjs.push(DET[w]); np.tags.push('PL'); } continue; }
      const num = numberAt(toks, k);
      if (num && !(w === 'one' && np.head)) { np.nums.push(num.value); k += num.len - 1; continue; }
      if (w in PRON) {
        const [key, gen] = PRON[w];
        const isPoss = gen === 'GEN' || (w === 'her' && toks[k + 1] && !(toks[k + 1].w in PREP));
        if (isPoss && toks[k + 1]) { np.poss.push({ head: key, kind: 'pron', tags: [], adjs: [], nums: [], poss: [] }); continue; }
        np.head = key; np.kind = 'pron'; np.people = true; continue;
      }
      if (w === 'you' || w === 'all' && np.head === 'you') { np.head = 'you_pl'; continue; }
      const rs = readings(w, L);
      const cap = /^[A-Z]/.test(t.orig) && !(k === 0 && sentenceStart && rs.length);
      if (cap && !rs.some(r => r.pos === 'n' && r.key === w)) { pushHead(np, { key: t.orig, name: true }); np.people = true; continue; }
      const noun = rs.find(r => r.pos === 'n'), adj = rs.find(r => r.pos === 'adj'), pron = rs.find(r => r.pos === 'pron');
      const nextIsNoun = toks[k + 1] && readings(toks[k + 1].w, L).some(r => r.pos === 'n');
      if (adj && np.head && !nextIsNoun) { (np.trail = np.trail || []).push(adj.key + (adj.tags.length ? '.' + adj.tags.join('.') : '')); continue; }
      if (adj && (!noun || nextIsNoun)) { np.adjs.push(adj.key + (adj.tags.length ? '.' + adj.tags.join('.') : '')); continue; }
      if (noun) { pushHead(np, noun); if (/^(person|man|woman|child|mother|father|sister|brother|son|daughter|husband|wife|friend|enemy|stranger|king|queen|lord|chief|servant|guest|healer|smith|trader|sailor|diver|miner|soldier|guard|thief|priest|mage|raiser|guide|captain|elder|people|family|clan)$/.test(noun.key)) np.people = true; continue; }
      if (pron) { np.head = pron.key; np.kind = 'pron'; continue; }
      if (adj) { np.adjs.push(adj.key); continue; }
      if (rs.length) { pushHead(np, rs[0]); continue; }
      if (WH.has(w)) { np.head = w; np.kind = 'q'; continue; }
      pushHead(np, { key: w, unknown: true, tags: [] }); // a new word
    }
    if (!np.head && np.adjs.length && !np.nums.length) { np.head = np.adjs.pop().split('.')[0]; np.kind = 'adj'; }
    if (!np.head && np.nums.length) { np.kind = 'num'; }
    return np;
  }
  function pushHead(np, r) {
    if (np.head) np.poss.push({ head: np.head, kind: np.kind, tags: np.tags.filter(t => t === 'PL'), adjs: [], nums: [], poss: [], name: np.name });
    np.head = r.key; np.kind = 'n'; np.name = !!r.name; np.tags = np.tags.filter(t => t !== 'PL').concat((r.tags || []).filter(t => t === 'PL'));
    if (np.name) np.tags = np.tags.filter(t => t !== 'DEF');
  }

  /* ---------------- building each language's gloss ---------------- */
  const ORDER = {
    tide: ['wh', 'V', 'S', 'O', 'C', 'I', 'X', 'A', 'Q'],
    ash: ['wh', 'S', 'X', 'O', 'C', 'I', 'A', 'V', 'Q'],
    deep: ['wh', 'S', 'V', 'O', 'C', 'I', 'X', 'A', 'E', 'Q'],
    spore: ['T', 'wh', 'S', 'V', 'O', 'C', 'I', 'X', 'A', 'Q'],
  };
  const NP_ORDER = { tide: 'HANP', ash: 'PNAH', deep: 'HANP', spore: 'HANP' };

  function fromEnglish(text, L, opts) {
    opts = opts || {};
    const id = L.id, g = L.g, out = [];
    const tagOk = t => !!g.tags[t] || (g.alias && t in g.alias && g.alias[t]);
    const sentences = splitSentences(mergeKeys(tokenize(text), L));
    sentences.forEach(({ toks, end }) => {
      // clauses: split at a joining word when what follows has its own verb
      const parts = []; let cur = [];
      toks.forEach((t, k) => {
        if ((CONJ.has(t.w) || t.w === ',') && cur.length && hasVerb(toks.slice(k + 1), L)) { parts.push(cur); cur = t.w === ',' ? [] : [t]; return; }
        cur.push(t);
      });
      if (cur.length) parts.push(cur);
      parts.forEach((p, pi) => {
        let conj = null;
        if (p.length && CONJ.has(p[0].w)) { conj = p[0].w; p = p.slice(1); }
        const c = parseClause(p, L, pi === parts.length - 1 ? end : '', pi === 0);
        if (conj && has(L, conj)) out.push(conj);
        out.push(...clauseGloss(c, L, opts, tagOk));
        if (pi < parts.length - 1 && !CONJ.has((parts[pi + 1][0] || {}).w)) out.push(',');
      });
      if (end) out.push(end);
    });
    return out.join(' ').replace(/ ([,.!?])/g, ' $1');
  }
  function hasVerb(toks, L) {
    return toks.some((t, k) => (t.w in AUX) || (t.w in MODAL) || (readings(t.w, L).some(r => r.pos === 'v') && k > 0 && (SUBJ_PRON.has(toks[k - 1].w) || readings(toks[k - 1].w, L).some(r => r.pos === 'n'))));
  }

  function clauseGloss(c, L, o, tagOk) {
    const id = L.id, slots = { wh: [], S: [], V: [], O: [], C: [], I: [], X: [], A: [], E: [], Q: [], T: [] };
    const out = [];
    c.inter.forEach(k => out.push(k));
    if (c.inter.length && (c.verb || c.subj && c.subj.head)) out.push(',');
    const transitive = c.obj.length > 0;
    const clsOf = np => {
      if (!np || !np.head) return 'LIV';
      if (np.kind === 'pron') return ['I', 'we'].includes(np.head) ? 'CHOIR' : 'LIV';
      if (np.name) return 'LIV';
      if ((np.adjs || []).some(a => a.split('.')[0] === 'dead')) return 'DEAD';
      const e = (L.byKey[np.head] || []).find(x => x.cls);
      return e ? e.cls : 'THING';
    };
    const np = (n, extra) => npGloss(n, L, extra || [], tagOk, o);
    if (c.wh) slots.wh.push(c.wh);
    if (c.subj && c.verb) {
      const extra = [];
      if (id === 'ash' && transitive) extra.push('ERG');
      slots.S.push(...np(c.subj, extra));
    } else if (c.subj) { out.push(...np(c.subj)); return out; }
    if (c.verb) {
      const vt = [];
      if (c.imp) { if (tagOk('IMP')) vt.push('IMP'); }
      else if (c.tense && !(id === 'spore' && c.tense === 'PRS')) vt.push(c.tense);
      if (c.neg) vt.push('NEG');
      if (id === 'ash' && o.honor) vt.push('HON');
      if (id === 'spore') vt.push(c.imp ? 'LIV' : clsOf(c.subj));
      slots.V.push([c.verb].concat(vt.filter(tagOk)).join('.'));
    }
    const objs = c.obj;
    if (id === 'spore' && objs.length && !c.imp) { const last = objs.length - 1 - [...objs].reverse().findIndex(n => !n.conj); objs.forEach((n, k) => { slots.T.push(...(n.conj ? [n.conj] : np(n, k === last ? ['TOP'] : []))); }); }
    else objs.forEach(n => slots.O.push(...(n.conj ? [n.conj] : np(n))));
    c.comp.forEach(n => slots.C.push(...(n.conj ? [n.conj] : np(n))));
    if (c.inf) {
      const v = c.inf.verb, ob = [];
      c.inf.obj.forEach(n => ob.push(...np(n)));
      if (id === 'ash') slots.I.push(...ob, v); else slots.I.push(v, ...ob);
    }
    c.obl.forEach(n => slots.X.push(...np(n, [n.rel])));
    c.adv.forEach(a => slots.A.push(a));
    const statement = !c.q && !c.imp && !c.wh && c.verb && c.tense !== 'FUT';
    if (id === 'deep' && statement && o.evidential !== 'none') slots.E.push(o.evidential && o.evidential !== 'auto' ? o.evidential : evidentialFor(c));
    if (c.q && !c.wh) slots.Q.push('Q');
    ORDER[id].forEach(s => out.push(...slots[s]));
    return out;
  }

  // Deepfolk say how they know: their own feelings they felt, sounds they heard, the rest they saw
  const INNER = new Set(['want', 'need', 'love', 'hate', 'fear', 'like', 'wish', 'hope', 'think', 'know', 'remember', 'forget', 'believe', 'feel', 'understand', 'choose']);
  function evidentialFor(c) {
    const me = c.subj && c.subj.kind === 'pron' && ['I', 'we'].includes(c.subj.head);
    if (me && (INNER.has(c.verb) || (c.verb === 'be' && c.comp.some(n => n.kind === 'adj')))) return 'FELT';
    if (['hear', 'listen'].includes(c.verb)) return 'HEARD';
    if (['say', 'tell', 'speak'].includes(c.verb) && !me) return 'HEARD';
    return 'SEEN';
  }
  function npGloss(n, L, extra, tagOk, o) {
    const id = L.id;
    if (!n) return [];
    if (n.list) {
      const last = n.list.length - 1;
      return n.list.flatMap((x, k) => x.conj ? [x.conj] : npGloss(x, L, k === last ? extra : (extra || []).filter(t => t !== 'TOP'), tagOk, o));
    }
    const parts = { H: [], A: [], N: [], P: [] };
    let head = n.head, tags = (n.tags || []).concat(extra || []);
    let adjs = (n.adjs || []).slice();
    if (n.kind === 'pron' && head === 'we' && id === 'tide' && o.weIncl !== false) head = 'we_incl';
    if (n.kind === 'pron') tags = tags.filter(t => t !== 'DEF');
    if (id !== 'tide') tags = tags.filter(t => t !== 'DEF');
    // the Mycel say "a dead person" by its state, not with a describing word
    if (id === 'spore' && head) {
      const st = { dead: 'DEAD' }; const a = adjs.findIndex(x => x.split('.')[0] in st);
      if (a >= 0 && n.kind !== 'adj') { tags.push(st[adjs[a].split('.')[0]]); adjs.splice(a, 1); }
    }
    if (head) {
      const t = tags.filter((x, k) => tags.indexOf(x) === k).filter(tagOk);
      parts.H.push([head].concat(t).join('.'));
    }
    adjs.forEach(a => parts.A.push(a));
    (n.nums || []).forEach(v => parts.N.push('#' + v));
    (n.poss || []).forEach(p => parts.P.push(...npGloss(p, L, ['GEN'], tagOk, o)));
    const order = NP_ORDER[id];
    if (!head && n.kind === 'num') return parts.N;
    const seq = order.split('').flatMap(k => parts[k]);
    if (id === 'spore' && seq.length > 1 && /\.TOP\b/.test(seq[0])) {
      const lastWord = seq.map((x, k) => [x, k]).filter(([x]) => !/^#/.test(x)).pop()[1];
      if (lastWord > 0) { seq[0] = seq[0].replace('.TOP', ''); seq[lastWord] += '.TOP'; }
    }
    return seq;
  }

  /* ---------------- the other way: a Marrow line back to English words ---------------- */
  const TAGWORDS = { PST: 'past', PRS: 'now', FUT: 'will', PL: 'many', DEF: 'the', LOC: 'at', ALL: 'to', DAT: 'for', ABL: 'from',
    INS: 'with', COM: 'together with', GEN: 'of', NEG: 'not', IMP: 'do it!', ERG: 'doer', HON: 'respectful', FAIL: 'flawed',
    OATH: 'sworn', Q: 'question', SEEN: 'I saw it', HEARD: 'I heard it', FELT: 'I felt it', TOLD: 'I was told', LIV: 'living',
    DEAD: 'dead', WORN: 'worn', THING: 'thing', CHOIR: 'choir', KNOWN: 'tasted', UNTASTED: 'not yet', TOP: 'about this',
    AGT: 'one who', PLACE: 'place of', TOOL: 'tool for', ABST: 'idea of', COMP: 'more' };
  function plain(gloss) {
    const [k, ...tags] = gloss.split('.');
    if (/^#/.test(k)) return k.slice(1);
    if (!tags.length) return TAGWORDS[k] || k.replace(/_/g, ' ').replace(/^we incl$/, 'we (you and I)').replace(/^you pl$/, 'you all');
    return k.replace(/_/g, ' ').replace(/^we incl$/, 'we (you and I)').replace(/^you pl$/, 'you all') + ' (' + tags.map(t => TAGWORDS[t] || t.toLowerCase()).join(', ') + ')';
  }
  function detect(text, langs) {
    let best = null;
    Object.values(langs).forEach(L => {
      const g = L.parse(text);
      const toks = g.split(' ').filter(x => !/^[,.!?]$/.test(x));
      const unknown = toks.filter(x => x.startsWith('?')).length;
      const score = toks.length ? unknown / toks.length : 1;
      if (!best || score < best.score) best = { L, gloss: g, score, unknown };
    });
    return best;
  }

  const api = { fromEnglish, readings, tokenize, parseClause, plain, detect, TAGWORDS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MarrowTranslate = api;
})(typeof window !== 'undefined' ? window : this);
