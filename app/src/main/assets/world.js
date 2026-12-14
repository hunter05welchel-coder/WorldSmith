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

  /* Apply one queued change to a file's current text (used again if the file changed meanwhile). */
  function applyOp(text, op) {
    switch (op.type) {
      case 'field': return setField(text, op.path, op.entry, op.label, op.value);
      case 'fields': return op.fields.reduce((t, f) => setField(t, op.path, op.entry, f.label, f.value), text);
      case 'status': return setStatus(text, op.path, op.entry, op.status);
      case 'rename': return rename(text, op.path, op.entry, op.name);
      case 'relink': return text.split('[[' + op.num + ' > ' + op.from + ']]').join('[[' + op.num + ' > ' + op.to + ']]');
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
      const s = doc.sections.find(x => x.title === b);
      if (s) return { doc, section: s };
    }
    for (const doc of files) { const e = entries(doc).find(x => bare(x.name) === bare(b)); if (e) return { doc, entry: e }; }
    return null;
  }

  const World = { STATUSES, parse, entries, field, templatesFor, templateLabels, setField, setStatus, rename, addEntry,
    setSectionBody, sectionBody, applyOp, presets, autofill, calendar, search, resolveLink, cleanValue };
  if (typeof module !== 'undefined') module.exports = World; else root.World = World;
})(this);
