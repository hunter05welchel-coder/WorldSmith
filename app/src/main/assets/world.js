/* Worldsmith world logic: reads the world's markdown files into files > sections > entries > fields,
   and makes edits by changing only the lines involved, so the files stay exactly as Claude and
   Hunter write them. Runs in the app and in node (tests). */
(function (root) {
  'use strict';

  const STATUSES = ['CANON', 'DRAFT', 'UNSURE', 'RETIRED'];
  const HEAD = /^(#{1,4}) (.*)$/;
  const ENTRY = /^(#{3,4}) (.+?)\s+`\[(\w+)\]`\s*$/;
  const FIELD = /^- \*\*(.+?):\*\*\s?(.*)$/;
  const FIELD_B = /^- \*\*(.+?)\*\*:\s?(.*)$/;

  function fieldMatch(line) { return FIELD.exec(line) || FIELD_B.exec(line); }
  function isCont(line) { return /^\s{2,}\S/.test(line); }

  /* ---------- parse ---------- */
  function parse(path, text) {
    const lines = text.replace(/\r\n/g, '\n').split('\n');
    const doc = { path, num: (path.match(/(\d\d)_/) || [])[1] || '', title: '', purpose: '', lines, sections: [] };
    let sec = null, ent = null;
    const closeEnt = (i) => { if (ent) { ent.end = i; ent = null; } };
    const closeSec = (i) => { closeEnt(i); if (sec) { sec.end = i; sec = null; } };
    lines.forEach((line, i) => {
      const h = HEAD.exec(line);
      if (h && h[1].length === 1) { doc.title = h[2].replace(/^\d+\s*—\s*/, ''); return; }
      if (!doc.purpose) { const p = /^\*\*Purpose:\*\*\s*(.*)$/.exec(line); if (p) doc.purpose = p[1]; }
      if (h && h[1].length === 2) {
        closeSec(i);
        sec = { title: h[2].trim(), start: i, end: lines.length, entries: [], templates: [] };
        doc.sections.push(sec); return;
      }
      const e = ENTRY.exec(line);
      if (e || (h && h[1].length >= 3)) {
        closeEnt(i);
        if (!sec) { sec = { title: '', start: i, end: lines.length, entries: [], templates: [] }; doc.sections.push(sec); }
        const name = e ? e[2].trim() : h[2].trim();
        const status = e ? e[3].toUpperCase() : '';
        ent = { name, status, level: (e ? e[1] : h[1]).length, start: i, end: lines.length, fields: [], section: sec };
        if (/^\[.*\]$/.test(name)) { ent.template = true; sec.templates.push(ent); } else if (e) sec.entries.push(ent);
        else ent = null; // a plain sub-heading (e.g. "#### Individual Relics") — not an entry
        return;
      }
      if (line.trim() === '---') { closeEnt(i); return; }
      if (ent) {
        const f = fieldMatch(line);
        if (f) { ent.fields.push({ label: f[1].replace(/:$/, '').trim(), value: f[2], line: i, endLine: i + 1 }); return; }
        if (isCont(line) && ent.fields.length) { const last = ent.fields[ent.fields.length - 1]; last.value += '\n' + line.trim(); last.endLine = i + 1; return; }
      }
    });
    closeSec(lines.length);
    return doc;
  }

  function entries(doc) { return doc.sections.flatMap(s => s.entries); }
  function field(ent, label) { const f = ent.fields.find(x => x.label.toLowerCase() === label.toLowerCase()); return f ? f.value : ''; }

  /* The kinds of entry a section can take, best first. A section's own templates come first; otherwise
     the file's templates are ranked by how well they match the entries already there and the section's
     name. If the entries there all share a field list no template has (like the Ten Powers), that list
     is offered first as "Like the others here". */
  function templatesFor(doc, sec) {
    const all = doc.sections.flatMap(s => s.templates);
    const pool = sec.templates.length ? sec.templates.slice() : all.slice();
    const words = t => t.toLowerCase().replace(/[\[\]]/g, '').split(/[^a-z]+/).filter(w => w.length > 3 && w !== 'name' && w !== 'entry')
      .map(w => w.replace(/(ies)$/, 'y').replace(/s$/, ''));
    const secWords = words(sec.title);
    const used = sec.entries.filter(e => e.fields.length >= 2);
    const score = t => {
      const labels = templateLabels(t);
      const fit = used.length ? used.reduce((n, e) => n + labels.filter(l => e.fields.some(f => f.label === l)).length, 0) / used.length : 0;
      return fit * 2 + words(t.name).filter(w => secWords.some(x => x.startsWith(w) || w.startsWith(x))).length * 3;
    };
    pool.sort((a, b) => score(b) - score(a));
    if (used.length >= 2) {
      const count = {};
      used.forEach(e => e.fields.forEach(f => { count[f.label] = (count[f.label] || 0) + 1; }));
      const order = [];
      used.forEach(e => e.fields.forEach(f => { if (!order.includes(f.label)) order.push(f.label); }));
      const common = order.filter(l => l !== 'Retired' && count[l] >= used.length * 0.6);
      const best = pool[0] ? templateLabels(pool[0]) : [];
      if (common.length >= 2 && common.filter(l => best.includes(l)).length < common.length * 0.7)
        pool.unshift({ name: 'Like the others here', fields: common.map(label => ({ label, value: '' })), template: true, own: true });
    }
    return pool;
  }
  function templateLabels(t) { return t.fields.map(f => f.label); }

  /* ---------- edits (each returns new text) ---------- */
  function cleanValue(v) {
    v = String(v == null ? '' : v).replace(/\r/g, '').trim();
    if (!v) return '—';
    const parts = v.split('\n').map(s => s.trim()).filter(Boolean);
    return parts.map((p, i) => i === 0 ? p : '  ' + (/^(- |\d+\. )/.test(p) ? p : '- ' + p)).join('\n');
  }
  function findEntry(doc, name, secTitle) {
    const all = entries(doc).filter(e => e.name === name && (!secTitle || e.section.title === secTitle));
    return all[0] || null;
  }

  function setField(text, path, entryName, label, value) {
    const doc = parse(path, text), ent = findEntry(doc, entryName);
    if (!ent) throw new Error('Entry not found: ' + entryName);
    const lines = doc.lines.slice(), f = ent.fields.find(x => x.label === label);
    const newLines = ('- **' + label + ':** ' + cleanValue(value)).split('\n');
    if (f) lines.splice(f.line, f.endLine - f.line, ...newLines);
    else {
      const at = ent.fields.length ? ent.fields[ent.fields.length - 1].endLine : ent.start + 1;
      lines.splice(at, 0, ...newLines);
    }
    return lines.join('\n');
  }

  function setStatus(text, path, entryName, status) {
    const doc = parse(path, text), ent = findEntry(doc, entryName);
    if (!ent) throw new Error('Entry not found: ' + entryName);
    const lines = doc.lines.slice();
    lines[ent.start] = '#'.repeat(ent.level) + ' ' + ent.name + ' `[' + status + ']`';
    return lines.join('\n');
  }

  function rename(text, path, entryName, newName) {
    const doc = parse(path, text), ent = findEntry(doc, entryName);
    if (!ent) throw new Error('Entry not found: ' + entryName);
    const lines = doc.lines.slice();
    lines[ent.start] = '#'.repeat(ent.level) + ' ' + newName.trim() + ' `[' + ent.status + ']`';
    return lines.join('\n');
  }

  function addEntry(text, path, secTitle, name, status, fields, level) {
    const doc = parse(path, text), sec = doc.sections.find(s => s.title === secTitle);
    if (!sec) throw new Error('Section not found: ' + secTitle);
    const lines = doc.lines.slice();
    const lvl = level || (sec.entries[0] ? sec.entries[0].level : 3);
    const block = ['#'.repeat(lvl) + ' ' + name.trim() + ' `[' + (status || 'CANON') + ']`'];
    fields.forEach(f => block.push(...('- **' + f.label + ':** ' + cleanValue(f.value)).split('\n')));
    // Insert after the section's last entry, or replace a lone "- —" placeholder, else at section end.
    let at = sec.end;
    while (at > sec.start + 1 && (lines[at - 1] || '').trim() === '') at--;
    const placeholder = lines.slice(sec.start + 1, sec.end).findIndex(l => l.trim() === '- —' || /^- — \(none/.test(l.trim()));
    if (!sec.entries.length && placeholder >= 0 && !sec.templates.length) {
      lines.splice(sec.start + 1 + placeholder, 1, ...block);
    } else {
      if ((lines[at - 1] || '').trim() === '---') at--;
      lines.splice(at, 0, '', ...block);
    }
    return lines.join('\n').replace(/\n{3,}/g, '\n\n');
  }

  function setSectionBody(text, path, secTitle, body) {
    const doc = parse(path, text), sec = doc.sections.find(s => s.title === secTitle);
    if (!sec) throw new Error('Section not found: ' + secTitle);
    const lines = doc.lines.slice();
    let end = sec.end; while (end > sec.start + 1 && (lines[end - 1] || '').trim() === '') end--;
    lines.splice(sec.start + 1, end - sec.start - 1, ...String(body).replace(/\r/g, '').replace(/\s+$/, '').split('\n'));
    return lines.join('\n');
  }
  function sectionBody(doc, sec) {
    let end = sec.end; while (end > sec.start + 1 && (doc.lines[end - 1] || '').trim() === '') end--;
    return doc.lines.slice(sec.start + 1, end).join('\n');
  }


  /* ---------- moving, removing and rewriting ---------- */
  function entryRange(doc, name) {
    const e = entries(doc).find(x => x.name === name);
    if (!e) throw new Error('Entry not found: ' + name);
    let end = e.end; while (end > e.start + 1 && (doc.lines[end - 1] || '').trim() === '') end--;
    return { e, start: e.start, end };
  }
  function removeEntry(text, path, name) {
    const doc = parse(path, text), r = entryRange(doc, name), lines = doc.lines.slice();
    const block = lines.slice(r.start, r.end);
    let to = r.end; while (to < lines.length && lines[to].trim() === '') to++;
    lines.splice(r.start, to - r.start);
    return { text: lines.join('\n'), block };
  }
  function insertBlock(text, path, secTitle, block) {
    const doc = parse(path, text), sec = doc.sections.find(s => s.title === secTitle);
    if (!sec) throw new Error('Section not found: ' + secTitle);
    const lines = doc.lines.slice();
    let at = sec.end;
    while (at > sec.start + 1 && (lines[at - 1] || '').trim() === '') at--;
    if ((lines[at - 1] || '').trim() === '---') { at--; while (at > sec.start + 1 && lines[at - 1].trim() === '') at--; }
    const lvl = sec.entries[0] ? sec.entries[0].level : 3;
    block = block.slice(); block[0] = block[0].replace(/^#+/, '#'.repeat(lvl));
    const ph = lines.slice(sec.start + 1, sec.end).findIndex(l => l.trim() === '- —');
    if (!sec.entries.length && ph >= 0 && !sec.templates.length) lines.splice(sec.start + 1 + ph, 1, ...block);
    else lines.splice(at, 0, '', ...block);
    return lines.join('\n').replace(/\n{3,}/g, '\n\n');
  }
  function fieldLines(label, value) { return ('- **' + label + ':** ' + cleanValue(value)).split('\n'); }
  /* Rewrite an entry's fields in the given order; fields left out are removed. Other lines in the entry stay. */
  function rewriteFields(text, path, name, fields) {
    const doc = parse(path, text), ent = findEntry(doc, name);
    if (!ent) throw new Error('Entry not found: ' + name);
    const lines = doc.lines.slice();
    if (!ent.fields.length) return addFieldsAfterHead();
    const first = ent.fields[0].line, last = ent.fields[ent.fields.length - 1].endLine;
    const keep = [];
    for (let i = first; i < last; i++) if (!ent.fields.some(f => i >= f.line && i < f.endLine)) keep.push(lines[i]);
    lines.splice(first, last - first, ...fields.flatMap(f => fieldLines(f.label, f.value)), ...keep);
    return lines.join('\n');
    function addFieldsAfterHead() { lines.splice(ent.start + 1, 0, ...fields.flatMap(f => fieldLines(f.label, f.value))); return lines.join('\n'); }
  }
  function addSection(text, title) {
    return text.replace(/\s+$/, '') + '\n\n## ' + title.trim() + '\n- —\n';
  }
  function newFileText(num, name, purpose, labels, firstSection) {
    return ['# ' + num + ' — ' + name.trim(), '', '**Purpose:** ' + (purpose.trim() || '—'), '', '## Entry Template',
      '### [' + name.trim().replace(/s$/, '') + ' Name] `[status]`', ...labels.map(l => '- **' + l + ':** —'), '', '## ' + (firstSection || name).trim(), '- —', ''].join('\n');
  }
  function relink(text, num, from, to, toNum) {
    return text.split('[[' + num + ' > ' + from + ']]').join('[[' + (toNum || num) + ' > ' + to + ']]');
  }

  /* ---------- the changelog (file 15) ---------- */
  function logChanges(text, rows) {
    const lines = text.split('\n');
    const h = lines.findIndex(l => /^## Changelog/.test(l));
    if (h < 0) return text;
    const sep = lines.findIndex((l, i) => i > h && /^\|[-\s|]+\|$/.test(l.trim()));
    if (sep < 0) return text;
    const esc = v => String(v).replace(/\|/g, '/').replace(/\n/g, ' ');
    lines.splice(sep + 1, 0, ...rows.map(r => '| ' + r.date + ' | ' + esc(r.files) + ' | ' + esc(r.what) + ' |'));
    return lines.join('\n');
  }

  /* ---------- the glossary (file 16) — same output as tools/glossary.py ---------- */
  // Keep these numbered-file categories aligned with tools/glossary.py; 22–24 are the biological and pathology atlases.
  const G_TYPE = { '02': 'realm/concept', '03': 'region/feature', '04': 'place', '05': 'people', '06': 'culture/religion/language',
    '07': 'faction', '08': 'person/being', '09': 'creature/plant', '10': 'power/magic/invention', '11': 'item/material',
    '12': 'event/era', '13': 'government', '14': 'situation', '22': 'biological atlas', '23': 'creature biology', '24': 'pathology' };
  const G_KEYS = ['Role / title', 'Location on the map', 'Type (animal, monster, spirit, beast, etc.)', 'Type', 'Type (race, species, ancestry, hybrid):', 'What it is', 'What it does', 'Who they are',
    'Properties', 'Effect', 'Form of rule', 'What is happening', 'Who practices it', 'Followers', 'Speakers', 'Appearance', 'Appearance and size', 'Defining events', 'Date', 'Kind'].map(k => k.replace(/:+$/, ''));
  const G_MISHEARS = { Merci: 'Mercy', Vail: 'Veil, Vale', Luxna: 'Lux na, Luxnah', Marrow: 'Mirror', Ichor: 'Icor, Iker',
    Tithe: 'Tide', Tether: 'Teather', Kiln: 'Kill', Hush: '—', Strata: 'Strada', Lull: 'Lol', "Hogt'eg": 'Hog teg, Hogtag, Smoke', Grask: 'Grasp' };
  const G_EXTRA = [['Marrow', 'world', 'the world itself', '01'], ['Ichor', 'concept', "the beings' leftover power; sits outside physics", '02'],
    ['The Draw', 'concept', 'what people call magic in-world', '10'], ['Husk', 'creature', 'a body raised by Pall', '09'],
    ['Tither', 'person', 'a caster of Tithe', '10'], ['AV', 'calendar', "years After Varric's crowning", '12'],
    ['Being', 'concept', 'the in-world word for the gods Hunter calls the Ancients', '08'],
    ['Ancients, the', 'out-of-world label', "Hunter's name for the gods; never used in-world", '01']];
  const G_SKIP = new Set(['Rules shared by all ten', 'The Ancients and Physics', 'The Creation (fission version)', 'The Creation']);
  function buildGlossary(files) {
    const norm = n => n.toLowerCase().startsWith('the ') ? n.slice(4) : n;
    const all = [];
    files.filter(d => /^world\/\d\d_/.test(d.path)).sort((a, b) => a.path < b.path ? -1 : 1).forEach(d => {
      const num = d.path.slice(6, 8);
      if (num === '01' || num === '15' || num === '16' || num === '20' || num === '21') return;
      const lines = d.lines;
      lines.forEach((l, i) => {
        const m = /^#{3,4} (.+?) `\[(\w+)\]`/.exec(l);
        if (!m || m[1].startsWith('[') || G_SKIP.has(m[1])) return;
        const name = m[1].replace(/^\d+\. /, '').split(' — ')[0].split(' (')[0].trim();
        let meaning = '';
        for (let j = i + 1; j < Math.min(i + 25, lines.length); j++) {
          if (lines[j].startsWith('#')) break;
          const mm = /^- \*\*(.+?):?\*\*:? ?(.*)/.exec(lines[j]);
          if (mm && G_KEYS.includes(mm[1].replace(/:+$/, '')) && mm[2]) {
            meaning = mm[2].replace(/\[\[.*?\]\]/g, '').trim().replace(/\.+$/, ''); break;
          }
          if (!mm && lines[j].startsWith('- ') && !meaning) meaning = lines[j].slice(2).replace(/\[\[.*?\]\]/g, '').trim().replace(/\.+$/, '');
        }
        if ([...meaning].length > 110) { const cut = [...meaning].slice(0, 107).join(''); const k = cut.lastIndexOf(' '); meaning = (k >= 0 ? cut.slice(0, k) : cut) + '…'; }
        all.push([name, G_TYPE[num] || 'term', meaning, num, m[2]]);
      });
    });
    G_EXTRA.forEach(e => all.push([e[0], e[1], e[2], e[3], 'CANON']));
    const key = e => norm(e[0]).toLowerCase();
    const sorted = all.map((e, i) => [e, i]).sort((a, b) => key(a[0]) < key(b[0]) ? -1 : key(a[0]) > key(b[0]) ? 1 : a[1] - b[1]).map(x => x[0]);
    const seen = new Set(), uniq = [];
    sorted.forEach(e => { const k = key(e); if (!seen.has(k)) { seen.add(k); uniq.push(e); } });
    const out = ['# 16 — Glossary', '', '**Purpose:** Every proper name and special term, with the confirmed spelling. Because Hunter dictates by voice, this is the spelling authority. This file is rebuilt from the other files by `tools/glossary.py`.', '',
      '## Spelling Rules', '- Confirm the spelling of every new name before recording it.', '- List common misspellings or speech-to-text mishears so they can be recognized later.', '',
      '## Entry Format', '**Term** — type (person, place, faction, object, concept) — one-line meaning — file where it lives — _also heard as: (mishears)_', ''];
    let letter = null;
    uniq.forEach(([n, t, mn, num, st]) => {
      const L = norm(n)[0].toUpperCase();
      if (L !== letter) { letter = L; out.push('', '## ' + L); }
      const tag = st === 'CANON' ? '' : ' `[' + st + ']`';
      out.push('- **' + n + '**' + tag + ' — ' + t + ' — ' + (mn || '—') + ' — ' + num + ' — _also heard as: ' + (G_MISHEARS[n] || '—') + '_');
    });
    return out.join('\n') + '\n';
  }

  /* ---------- filters ---------- */
  function filter(files, o) {
    const q = (o.q || '').trim().toLowerCase(), out = [];
    files.forEach(doc => {
      if (o.file && doc.num !== o.file) return;
      entries(doc).forEach(e => {
        if (o.statuses && o.statuses.length && !o.statuses.includes(e.status)) return;
        if (!q) return out.push({ doc, entry: e, score: 3 });
        const pool = o.field ? e.fields.filter(f => f.label === o.field) : e.fields;
        const inName = !o.field && e.name.toLowerCase().includes(q);
        const hit = pool.find(f => f.value.toLowerCase().includes(q));
        if (inName || hit) out.push({ doc, entry: e, field: inName ? null : hit, score: inName ? (e.name.toLowerCase().startsWith(q) ? 0 : 1) : 2 });
      });
    });
    return out.sort((a, b) => a.score - b.score || (a.doc.num < b.doc.num ? -1 : a.doc.num > b.doc.num ? 1 : 0) || a.entry.name.localeCompare(b.entry.name));
  }

  /* ---------- timeline (file 12) ---------- */
  function yearOf(t) {
    t = String(t);
    let m = /(\d+)\s*(?:[–-]\s*(\d+))?\s*AV/.exec(t);
    if (m) return { y: +m[1], y2: m[2] ? +m[2] : null };
    m = /year\s*(\d+)/i.exec(t); if (m) return { y: +m[1], y2: null };
    if (/now/i.test(t)) { const n = /(\d+)/.exec(t); return n ? { y: +n[1], y2: null } : null; }
    return null;
  }
  function timeline(files) {
    const d = files.find(f => f.num === '12'); if (!d) return { ages: [], events: [], now: 0 };
    const now = calendar(files).year;
    const ageSec = d.sections.find(s => /^Ages and Eras$/.test(s.title));
    const ages = (ageSec ? ageSec.entries : []).map(e => { const se = field(e, 'Start and end'); const y = yearOf(se); return { name: e.name, entry: e, text: se, start: y ? y.y : null, end: /now/i.test(se) ? now : (y && y.y2 != null ? y.y2 : null) }; });
    const events = [];
    const L = d.lines, h = L.findIndex(l => /^## Master Timeline/.test(l));
    if (h >= 0) for (let i = h + 1; i < L.length && !/^## /.test(L[i]); i++) {
      const c = L[i].trim(); if (!/^\|/.test(c) || /^\|[-\s|]+\|$/.test(c)) continue;
      const cells = c.replace(/^\||\|$/g, '').split('|').map(x => x.trim());
      if (/^date$/i.test(cells[0])) continue;
      const y = yearOf(cells[0]), link = (/\[\[(.+?)\]\]/.exec(cells[2] || '') || [])[1] || null;
      events.push({ date: cells[0], what: cells[1] || '', link, y: y ? y.y : null, y2: y ? y.y2 : null });
    }
    return { ages, events, now };
  }

  /* ---------- who is tied to whom (allies and enemies) ---------- */
  function relations(files, nums) {
    nums = nums || ['08', '07'];
    const nodes = [];
    files.filter(d => nums.includes(d.num)).forEach(d => d.sections.forEach(sec => sec.entries.forEach(e => {
      if (e.status === 'RETIRED' || !e.fields.length || /\(group\)/.test(e.name)) return;
      nodes.push({ id: nodes.length, name: e.name, doc: d, entry: e, group: d.num === '07' ? 'faction' : /gods|beings/i.test(sec.title) ? 'being' : 'mortal' });
    })));
    const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pats = nodes.map(n => { const core = n.name.replace(/^the /i, '').replace(/\s*\(.*\)$/, ''); return new RegExp('(^|[^A-Za-z])(the\\s+)?' + escRe(core) + '(?![A-Za-z])'); });
    const edges = [], seen = {};
    nodes.forEach(a => [['Allies', 'ally'], ['Enemies', 'enemy']].forEach(([label, kind]) => {
      const v = field(a.entry, label); if (!v || v === '—') return;
      nodes.forEach((b, j) => {
        if (b === a || !pats[j].test(v)) return;
        const k = Math.min(a.id, b.id) + '-' + Math.max(a.id, b.id) + kind;
        if (seen[k]) return; seen[k] = 1; edges.push({ a: a.id, b: b.id, kind });
      });
    }));
    return { nodes, edges };
  }
  /* Lay out a graph with a simple force simulation (deterministic, so it looks the same every time).
     Nodes push apart, ties pull together, and a pull toward the middle keeps loners on the page. */
  function layout(g, w, h) {
    const n = g.nodes.length; if (!n) return;
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    g.nodes.forEach((p, i) => { const a = i / n * Math.PI * 2; p.x = w / 2 + Math.cos(a) * w * 0.3 + rnd() * 5; p.y = h / 2 + Math.sin(a) * h * 0.3 + rnd() * 5; });
    const k = 0.75 * Math.sqrt(w * h / n), N = 500, G = 0.4;
    for (let it = 0; it < N; it++) {
      const t = Math.max(1, w / 8 * (1 - it / N));
      g.nodes.forEach(p => { p.dx = 0; p.dy = 0; });
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const a = g.nodes[i], b = g.nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.max(0.5, Math.hypot(dx, dy)), f = k * k / d;
        a.dx += dx / d * f; a.dy += dy / d * f; b.dx -= dx / d * f; b.dy -= dy / d * f;
      }
      g.edges.forEach(e => {
        const a = g.nodes[e.a], b = g.nodes[e.b], dx = a.x - b.x, dy = a.y - b.y, d = Math.max(0.5, Math.hypot(dx, dy)), f = d * d / k;
        a.dx -= dx / d * f; a.dy -= dy / d * f; b.dx += dx / d * f; b.dy += dy / d * f;
      });
      g.nodes.forEach(p => {
        const cx = p.x - w / 2, cy = (p.y - h / 2) * w / h;
        p.dx -= cx * G * k / 10; p.dy -= cy * G * k / 10 * h / w;
        const m = Math.hypot(p.dx, p.dy); if (m > 0) { p.x += p.dx / m * Math.min(m, t); p.y += p.dy / m * Math.min(m, t); }
        p.x = Math.max(30, Math.min(w - 30, p.x)); p.y = Math.max(30, Math.min(h - 30, p.y));
      });
    }
  }

  /* ---------- map pins and pictures ---------- */
  function pins(files) {
    const out = [];
    files.forEach(doc => entries(doc).forEach(e => {
      const m = /(-?[\d.]+)\s*,\s*(-?[\d.]+)/.exec(field(e, 'Map pin')); if (m) out.push({ doc, entry: e, x: +m[1], y: +m[2] });
    }));
    return out;
  }
  function pictureOf(e) { const v = field(e, 'Picture'); return v && v !== '—' ? v.split(/[\s,]+/)[0] : ''; }
  function worldMap(files) {
    for (const d of files) for (const e of entries(d)) if (e.name === 'World Map' && pictureOf(e)) return { doc: d, entry: e, picture: pictureOf(e) };
    return null;
  }
  function nextFileNum(files) {
    const used = files.map(d => +d.num).filter(n => n > 0);
    let n = Math.max(19, ...used) + 1;
    return String(n).padStart(2, '0');
  }
  function slug(s) { return String(s).toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'item'; }

  /* Apply one queued change to a file's current text (used again if the file changed meanwhile). */
  function applyOp(text, op) {
    switch (op.type) {
      case 'field': return setField(text, op.path, op.entry, op.label, op.value);
      case 'fields': return op.fields.reduce((t, f) => setField(t, op.path, op.entry, f.label, f.value), text);
      case 'status': return setStatus(text, op.path, op.entry, op.status);
      case 'rename': return rename(text, op.path, op.entry, op.name);
      case 'relink': return relink(text, op.num, op.from, op.to, op.toNum);
      case 'move': return insertBlock(removeEntry(text, op.path, op.entry).text, op.path, op.section, removeEntry(text, op.path, op.entry).block);
      case 'cut': return removeEntry(text, op.path, op.entry).text;
      case 'paste': return insertBlock(text, op.path, op.section, op.block);
      case 'delfield': { const d = parse(op.path, text), e = findEntry(d, op.entry); if (!e) throw new Error('Entry not found: ' + op.entry);
        return rewriteFields(text, op.path, op.entry, e.fields.filter(f => f.label !== op.label)); }
      case 'entry': return rewriteFields(text, op.path, op.entry, op.fields);
      case 'newsection': return addSection(text, op.title);
      case 'log': return logChanges(text, op.rows);
      case 'retire': return setStatus(setField(text, op.path, op.entry, 'Retired', op.note), op.path, op.entry, 'RETIRED');
      case 'add': return addEntry(text, op.path, op.section, op.name, op.status, op.fields, op.level);
      case 'section': return setSectionBody(text, op.path, op.section, op.body);
      case 'raw': return op.text;
      default: throw new Error('Unknown change: ' + op.type);
    }
  }

  /* ---------- presets and autofill ---------- */
  const FIXED = [
    [/^alive \/ dead/i, ['Alive', 'Dead', 'Unknown', 'Exists']],
    [/^spectrum/i, ['Creation', 'Destruction', 'Neither']],
    [/^danger level/i, ['None', 'Low', 'Moderate', 'High', 'Deadly']],
    [/^intelligence/i, ['None', 'Animal', 'Clever animal', 'Human-like', 'Beyond human']],
    [/^rarity/i, ['Common', 'Uncommon', 'Rare', 'Very rare', 'One of a kind']],
    [/^stability/i, ['Strong', 'Stable', 'Shaky', 'Collapsing']],
  ];
  const TYPE_BY_FILE = {
    '03': ['River', 'Mountains', 'Forest', 'Desert', 'Lake', 'Sea', 'Landmark', 'Swamp'],
    '04': ['City', 'Town', 'Village', 'Fortress', 'Shrine', 'Ruin', 'Cave', 'Tavern', 'Market'],
    '05': ['Species', 'Human lineage', 'Hybrid'],
    '07': ['Kingdom', 'Noble house', 'Order', 'Guild', 'Company', 'Religious order', 'Cult', 'Secret society'],
    '09': ['Animal', 'Monster', 'Insect', 'Fish', 'Raised dead', 'Plant', 'Fungus'],
    '11': ['Weapon', 'Armor', 'Tool', 'Relic', 'Material', 'Device', 'Trade good'],
  };

  function names(files, num, secRe) {
    const d = files.find(f => f.num === num); if (!d) return [];
    return d.sections.filter(s => !secRe || secRe.test(s.title)).flatMap(s => s.entries)
      .filter(e => e.status !== 'RETIRED').map(e => e.name);
  }

  /* Options for a field: { list, fixed } — fixed lists autofill when left blank. */
  function presets(files, doc, label) {
    const L = label.toLowerCase();
    for (const [re, list] of FIXED) if (re.test(label)) return { list, fixed: true };
    if (/^type/.test(L) && TYPE_BY_FILE[doc.num]) return { list: TYPE_BY_FILE[doc.num], fixed: true };
    if (/^region$/.test(L)) return { list: names(files, '03', /regions/i), fixed: true };
    if (/people|species|race/.test(L)) return { list: names(files, '05').concat(['Being']), fixed: true };
    if (/created by|maker|patron/.test(L)) return { list: names(files, '08', /gods|beings/i), fixed: true };
    if (/^system$/.test(L)) return { list: names(files, '10', /ten powers/i).map(n => n.replace(/^\d+\.\s*/, '')), fixed: true };
    if (/faction/.test(L)) return { list: names(files, '07'), fixed: false };
    if (/region|homeland|habitat|home|where|location|headquarters/.test(L))
      return { list: names(files, '04').concat(names(files, '03', /regions/i)), fixed: false };
    if (/allies|enemies|family|important people|leader|famous|practitioners/.test(L))
      return { list: names(files, '08'), fixed: false };
    return { list: [], fixed: false };
  }

  function calendar(files) {
    const d = files.find(f => f.num === '12');
    const t = d ? d.lines.join('\n') : '';
    const m = /Months:\s*([^.]+)\./.exec(t);
    const y = /Current year:\*\*\s*(\d+)/.exec(t);
    return {
      months: m ? m[1].split(',').map(s => s.trim()) : ['Frostwake', 'Thaw', 'Seedfall', 'Greening', 'Bloom', 'Highsun', 'Ember', 'Harvest', 'Rot', 'Ashfall', 'Longdark', 'Deepcold'],
      year: y ? +y[1] : 1312,
      daysPerMonth: 32,
    };
  }

  function lifespanOf(files, people) {
    const d = files.find(f => f.num === '05'); if (!d || !people) return 70;
    const e = entries(d).find(x => x.name.toLowerCase() === String(people).toLowerCase());
    const m = e && /(\d+)/.exec(field(e, 'Lifespan'));
    return m ? +m[1] : 70;
  }

  /* Fill blank fields: fixed lists get a random pick, ages get a believable age and birth date.
     Everything else stays "—" so Claude can fill it in on the next review. */
  function autofill(files, doc, values, rnd, sectionTitle) {
    rnd = rnd || Math.random;
    const stem = w => w.toLowerCase().replace(/ies$/, 'y').replace(/(es|s)$/, '');
    const secWords = String(sectionTitle || '').split(/[^A-Za-z]+/).filter(Boolean).map(stem);
    const pick = a => a[Math.floor(rnd() * a.length)];
    const out = {};
    const people = Object.keys(values).find(k => /people|species|race/i.test(k));
    for (const label of Object.keys(values)) {
      let v = (values[label] || '').trim();
      if (!v || v === '—') {
        const p = presets(files, doc, label);
        if (/^age/i.test(label)) {
          const sp = people ? (values[people] || '') : '';
          if (/being/i.test(sp)) v = 'Has no birth; existed before the Creation';
          else {
            const max = lifespanOf(files, sp), age = 16 + Math.floor(rnd() * Math.max(1, max - 16));
            const c = calendar(files);
            v = age + '; born ' + (1 + Math.floor(rnd() * c.daysPerMonth)) + ' ' + pick(c.months) + ', ' + (c.year - age) + ' AV';
          }
        } else if (/^alive/i.test(label)) {
          v = /being/i.test(people ? values[people] || '' : '') ? 'Exists' : 'Alive';
        } else if (p.fixed && p.list.length) {
          const fit = /^type/i.test(label) && p.list.find(o => secWords.includes(stem(o.split(' ')[0])));
          v = fit || pick(p.list);
        }
        else v = '—';
      }
      out[label] = v;
    }
    return out;
  }

  /* ---------- search ---------- */
  function search(files, q) {
    q = q.trim().toLowerCase(); if (!q) return [];
    const out = [];
    files.forEach(doc => doc.sections.forEach(sec => sec.entries.forEach(e => {
      const inName = e.name.toLowerCase().includes(q);
      const hit = inName ? null : e.fields.find(f => f.value.toLowerCase().includes(q));
      if (inName || hit) out.push({ doc, entry: e, score: inName ? (e.name.toLowerCase().startsWith(q) ? 0 : 1) : 2, field: hit });
    })));
    return out.sort((a, b) => a.score - b.score || a.entry.name.localeCompare(b.entry.name)).slice(0, 80);
  }

  /* [[File > Entry]] links: find the entry (or section) they point to. */
  function resolveLink(files, target) {
    const [a, b] = target.split('>').map(s => s.trim());
    const num = (/^(\d\d)/.exec(a) || [])[1];
    const pool = num ? files.filter(f => f.num === num) : files;
    if (!b) return pool[0] ? { doc: pool[0] } : null;
    const bare = n => n.replace(/^\d+\.\s*/, '').replace(/\s*\(.*\)\s*$/, '').trim();
    for (const doc of pool) {
      if (doc.title === b) return { doc };
      const e = entries(doc).find(x => x.name === b || bare(x.name) === bare(b));
      if (e) return { doc, entry: e };
      const s = doc.sections.find(x => x.title === b || bare(x.title) === bare(b));
      if (s) return { doc, section: s };
      const headingLine = doc.lines.findIndex(line => {
        const match = /^\\s*(#{3,6})\\s+(.+?)\\s*$/.exec(line);
        return !!match && bare(match[2]) === bare(b);
      });
      if (headingLine >= 0) {
        const match = /^\\s*(#{3,6})\\s+(.+?)\\s*$/.exec(doc.lines[headingLine]);
        return { doc, heading: { title: match[2].trim(), level: match[1].length, line: headingLine + 1 } };
      }
    }
    for (const doc of files) { const e = entries(doc).find(x => bare(x.name) === bare(b)); if (e) return { doc, entry: e }; }
    return null;
  }

  const World = { STATUSES, parse, entries, field, templatesFor, templateLabels, setField, setStatus, rename, addEntry,
    setSectionBody, sectionBody, applyOp, presets, autofill, calendar, search, resolveLink, cleanValue,
    removeEntry, insertBlock, rewriteFields, addSection, newFileText, relink, logChanges, buildGlossary, filter, timeline, yearOf,
    relations, layout, pins, pictureOf, worldMap, nextFileNum, slug };
  if (typeof module !== 'undefined') module.exports = World; else root.World = World;
})(this);
