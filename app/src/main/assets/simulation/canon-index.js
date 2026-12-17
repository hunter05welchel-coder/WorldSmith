/* Stable identity index over the authored canon.
   This indexes source entries only. It does not create mutable simulation state. */
(function (root) {
  'use strict';

  const EXCLUDED = new Set(['01', '15', '16', '20', '21', '22', '23', '24', '25']);
  const TYPES = {
    '02': 'realm-concept',
    '03': 'region-feature',
    '04': 'place',
    '05': 'people',
    '06': 'culture-religion-language',
    '07': 'faction',
    '08': 'person',
    '09': 'creature-plant',
    '10': 'power-magic-invention',
    '11': 'item-material',
    '12': 'event-era',
    '13': 'government',
    '14': 'situation',
    '19': 'document'
  };

  function entityKind(number, entry, fields, fallback) {
    const section = entry.section ? entry.section.title : '';
    const value = label => {
      const field = fields.find(item => item.label === label);
      return field ? field.value : '';
    };
    if (number === '08') {
      if (section === 'Gods, Spirits, and Beings of Power') {
        if (entry.name === 'The Observer') return 'observer';
        if (entry.name === 'The Ancients (group)') return 'ancient-group';
        return 'being';
      }
      if (section === 'Named Beasts') return /^leviathan\\b/i.test(value('Kind')) ? 'leviathan' : 'creature';
      if (section === 'Historical Figures (dead or legendary)') return 'historical-person';
      return 'person';
    }
    if (number === '07' && entry.name === 'The Choir') return 'distributed-mind';
    return fallback || 'canon-entry';
  }

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function normalizeName(value) { return String(value || '').trim().toLowerCase(); }
  function refKey(fileNumber, name) { return String(fileNumber).padStart(2, '0') + ':' + normalizeName(name); }

  function build(docs, world) {
    const W = world || root.World;
    if (!W || typeof W.entries !== 'function' || typeof W.field !== 'function' || typeof W.slug !== 'function') {
      throw new Error('World parser with entries, field, and slug is required');
    }
    if (!Array.isArray(docs)) throw new Error('world documents must be an array');

    const ordered = docs.slice().sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
    const entities = [];
    const byId = Object.create(null);
    const byRef = Object.create(null);
    const byName = Object.create(null);
    const slugCounts = Object.create(null);

    ordered.forEach(doc => {
      const number = String(doc.num || '');
      if (!number || EXCLUDED.has(number)) return;
      W.entries(doc).forEach(entry => {
        if (entry.status !== 'CANON' && entry.status !== 'RETIRED') return;
        const baseSlug = W.slug(entry.name);
        const collisionKey = number + ':' + baseSlug;
        const collisionNumber = (slugCounts[collisionKey] || 0) + 1;
        slugCounts[collisionKey] = collisionNumber;
        const id = 'canon:' + number + ':' + baseSlug + (collisionNumber > 1 ? '-' + collisionNumber : '');
        if (byId[id]) throw new Error('duplicate canonical entity id: ' + id);

        const fields = entry.fields.map(field => ({ label: field.label, value: field.value }));
        const links = [];
        fields.forEach(field => {
          const re = /\[\[(\d\d)\s*>\s*([^\]]+?)\]\]/g;
          let match;
          while ((match = re.exec(field.value)) !== null) {
            links.push({ fileNumber: match[1], name: match[2].trim(), targetId: null, field: field.label });
          }
        });
        const pinText = W.field(entry, 'Map pin');
        const pinMatch = /(-?[\d.]+)\s*,\s*(-?[\d.]+)/.exec(pinText);
        const entity = {
          id,
          name: entry.name,
          kind: entityKind(number, entry, fields, TYPES[number]),
          status: entry.status,
          active: entry.status === 'CANON',
          section: entry.section ? entry.section.title : '',
          sourcePath: doc.path,
          sourceNumber: number,
          fields,
          links,
          mapPin: pinMatch ? { x: Number(pinMatch[1]), y: Number(pinMatch[2]) } : null
        };
        entities.push(entity);
        byId[id] = entity;
        const rk = refKey(number, entry.name);
        if (byRef[rk]) throw new Error('duplicate canonical reference: ' + rk);
        byRef[rk] = id;
        const nk = normalizeName(entry.name);
        if (!byName[nk]) byName[nk] = [];
        byName[nk].push(id);
      });
    });

    entities.forEach(entity => entity.links.forEach(link => {
      link.targetId = byRef[refKey(link.fileNumber, link.name)] || null;
    }));

    const revisionSource = entities.map(entity => entity.id + '\u001f' + entity.status + '\u001f' + entity.fields.map(field => field.label + ':' + field.value).join('\u001e')).join('\u001d');
    let hash = 2166136261;
    for (let i = 0; i < revisionSource.length; i++) {
      hash ^= revisionSource.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const revision = 'canon-' + ('00000000' + (hash >>> 0).toString(16)).slice(-8);

    return {
      count: entities.length,
      revision,
      get(id) { return byId[id] ? clone(byId[id]) : null; },
      idFor(fileNumber, name) { return byRef[refKey(fileNumber, name)] || null; },
      resolve(reference) {
        const raw = String(reference || '').replace(/^\[\[/, '').replace(/\]\]$/, '').trim();
        const match = /^(\d\d)\s*>\s*(.+)$/.exec(raw);
        if (match) return this.get(this.idFor(match[1], match[2]));
        const ids = byName[normalizeName(raw)] || [];
        return ids.length ? this.get(ids[0]) : null;
      },
      findByName(name) { return (byName[normalizeName(name)] || []).map(id => this.get(id)); },
      all() { return entities.map(entity => clone(entity)); }
    };
  }

  const API = { build, normalizeName, refKey };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationCanonIndex = API;
})(typeof window !== 'undefined' ? window : this);
