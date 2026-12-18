/* Conservative compiler for the authored Deed catalogue.
   It preserves source prose and extracts only unambiguous values.
   It does not make actions executable or invent costs, eligibility, or outcomes. */
(function (root) {
  'use strict';

  const REQUIRED_FIELDS = [
    'Kind', 'Who can do it', 'Needs', 'Why someone would want it',
    'What it costs', 'How long it takes', 'Forms', 'What can go wrong',
    'What it changes', 'Connected entries'
  ];
  const NUMBER_WORDS = {
    one: 1, two: 2, three: 3, four: 4, five: 5,
    six: 6, seven: 7, eight: 8, nine: 9, ten: 10
  };
  const DAY_HOURS = 26, YEAR_DAYS = 388;
  const UNIT_MS = {
    hour: 60 * 60 * 1000,
    day: DAY_HOURS * 60 * 60 * 1000,
    week: 7 * DAY_HOURS * 60 * 60 * 1000,
    month: 32 * DAY_HOURS * 60 * 60 * 1000,
    year: YEAR_DAYS * DAY_HOURS * 60 * 60 * 1000
  };
  const CURRENCY_PATTERN = /\b(\d+(?:,\d{3})*(?:\.\d+)?)\s*(crowns?|silver|gold|marks?|salt)\b/gi;
  const DURATION_PATTERN = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s+(hours?|days?|weeks?|months?|years?)\b/gi;

  function clone(value) { return value == null ? value : JSON.parse(JSON.stringify(value)); }
  function missing(value) { return !String(value == null ? '' : value).trim() || String(value).trim() === '—'; }
  function slug(value) {
    return String(value).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function parseCurrencyMentions(text) {
    const found = [];
    for (const match of String(text || '').matchAll(CURRENCY_PATTERN)) {
      found.push({ amount: Number(match[1].replace(/,/g, '')), unit: match[2].toLowerCase(), sourceText: match[0] });
    }
    return found;
  }
  function parseDuration(text) {
    const raw = String(text || '');
    const mentions = [];
    for (const match of raw.matchAll(DURATION_PATTERN)) {
      const token = match[1].toLowerCase();
      const amount = /^\d+$/.test(token) ? Number(token) : NUMBER_WORDS[token];
      const unit = match[2].toLowerCase().replace(/s$/, '');
      mentions.push({ amount, unit, sourceText: match[0] });
    }
    const uncertain = /\b(about|around|roughly|approximately|or more|at least|up to|to|between)\b|[-–—]/i.test(raw);
    const exact = mentions.length === 1 && !uncertain && Number.isFinite(mentions[0].amount);
    return {
      sourceText: raw,
      mentions,
      exact: exact ? { amount: mentions[0].amount, unit: mentions[0].unit, durationMs: mentions[0].amount * UNIT_MS[mentions[0].unit] } : null,
      status: exact ? 'source-explicit-exact-duration' : mentions.length ? 'source-numeric-but-not-exact' : 'unresolved-prose'
    };
  }
  function formExamples(text) {
    return String(text || '').split('\n').map(line => line.trim())
      .filter(line => /^-\s+/.test(line)).map(line => line.replace(/^-\s+/, ''));
  }
  function linkedTargets(text, files, World) {
    const found = [];
    for (const match of String(text || '').matchAll(/\[\[(.+?)\]\]/g)) {
      const target = match[1].trim();
      const resolved = World.resolveLink(files, target);
      found.push({
        target,
        resolved: !!resolved,
        fileNumber: resolved && resolved.doc ? resolved.doc.num : null,
        entryName: resolved && resolved.entry ? resolved.entry.name : null,
        sectionName: resolved && resolved.section ? resolved.section.title : null
      });
    }
    return found;
  }
  function compileEntry(entry, doc, files, World, executionContracts, Contracts) {
    const values = Object.create(null);
    REQUIRED_FIELDS.forEach(label => { values[label] = World.field(entry, label); });
    const missingFields = REQUIRED_FIELDS.filter(label => missing(values[label]));
    const links = linkedTargets(values['Connected entries'], files, World);
    const forms = formExamples(values.Forms);
    const currency = parseCurrencyMentions(values['What it costs']);
    const duration = parseDuration(values['How long it takes']);
    const deedId = 'deed:' + slug(entry.name);
    const executionReadiness = Contracts
      ? Contracts.readiness({ id: deedId }, executionContracts && executionContracts[deedId])
      : { deedId, status: 'blocked', executable: false, issues: ['Deed contract validator is unavailable'] };
    return {
      id: deedId,
      name: entry.name,
      status: entry.status,
      domain: entry.section.title,
      source: { path: doc.path, fileNumber: doc.num, section: entry.section.title, entry: entry.name },
      fields: values,
      contract: {
        kind: values.Kind,
        actorEligibility: { sourceText: values['Who can do it'], parsed: false },
        prerequisites: { sourceText: values.Needs, parsed: false },
        motives: { sourceText: values['Why someone would want it'], parsed: false },
        costs: { sourceText: values['What it costs'], explicitMentions: currency, normalized: false },
        duration,
        forms: { examples: forms, exhaustive: false, mandatoryRecipes: false },
        failureModes: { sourceText: values['What can go wrong'], parsed: false },
        effects: { sourceText: values['What it changes'], parsed: false },
        connectedEntries: links
      },
      readiness: {
        missingFields,
        unresolvedLinks: links.filter(link => !link.resolved).map(link => link.target),
        sourceComplete: missingFields.length === 0,
        machineExecutable: false
      },
      executionReadiness
    };
  }
  function build(files, World, executionContracts, Contracts) {
    if (!Array.isArray(files) || !World || typeof World.entries !== 'function') throw new Error('world files and the World parser are required');
    const doc = files.find(file => file.num === '20');
    if (!doc) throw new Error('authoritative Deeds file 20 is missing');
    const entries = World.entries(doc);
    const actions = entries.filter(entry => !missing(World.field(entry, 'Kind')));
    const catalogues = entries.filter(entry => missing(World.field(entry, 'Kind')));
    const validator = Contracts || root.WorldSimulationDeedContracts || null;
    const deeds = actions.map(entry => compileEntry(entry, doc, files, World, executionContracts || null, validator));
    const ids = new Set();
    deeds.forEach(deed => {
      if (ids.has(deed.id)) throw new Error('duplicate stable Deed ID: ' + deed.id);
      ids.add(deed.id);
    });
    const formsCount = deeds.reduce((sum, deed) => sum + deed.contract.forms.examples.length, 0);
    const missingCount = deeds.reduce((sum, deed) => sum + deed.readiness.missingFields.length, 0);
    const brokenLinkCount = deeds.reduce((sum, deed) => sum + deed.readiness.unresolvedLinks.length, 0);
    return {
      version: 1,
      sourcePath: doc.path,
      deeds,
      catalogues: catalogues.map(entry => ({ name: entry.name, status: entry.status, section: entry.section.title })),
      summary: {
        actionCount: deeds.length,
        catalogueCount: catalogues.length,
        formsExampleCount: formsCount,
        missingFieldCount: missingCount,
        unresolvedLinkCount: brokenLinkCount,
        executableCount: 0
      }
    };
  }

  const API = { REQUIRED_FIELDS: REQUIRED_FIELDS.slice(), parseCurrencyMentions, parseDuration, formExamples, build };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationDeeds = API;
})(typeof window !== 'undefined' ? window : this);
