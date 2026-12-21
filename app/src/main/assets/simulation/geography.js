/* Canon-grounded geospatial index.
   Point pins and prose are not boundary polygons. This module deliberately refuses
   to manufacture borders or physical measurements that the source does not contain. */
(function (root) {
  'use strict';

  function text(value) { return String(value == null ? '' : value).trim(); }
  function field(entry, label, World) { return text(World.field(entry, label)); }
  function validPin(value) {
    const match = /^\s*(-?(?:\d+(?:\.\d*)?|\.\d+))\s*,\s*(-?(?:\d+(?:\.\d*)?|\.\d+))\s*$/.exec(text(value));
    if (!match) return null;
    const x = Number(match[1]), y = Number(match[2]);
    if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || x > 100 || y < 0 || y > 100) return null;
    return { xPercent: x, yPercent: y };
  }
  function parsePath(value) {
    const raw = text(value);
    if (!raw || raw === '—') return [];
    return raw.split('·').map(part => validPin(part)).filter(Boolean);
  }
  function linkedNames(value) {
    return Array.from(text(value).matchAll(/\[\[(\d\d)\s*>\s*([^\]]+)\]\]/g))
      .map(match => ({ fileNumber: match[1], name: match[2].trim() }));
  }
  const NUMBER_ATOM = '(?:a\s+quarter|a\s+half|half\s+a|a\s+couple(?:\s+of)?|couple(?:\s+of)?|a\s+few|few|\d+(?:\.\d+)?|a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|quarter|half)';
  const NUMBER_PHRASE = '(?:' + NUMBER_ATOM + ')(?:[ -]+' + NUMBER_ATOM + ')*';
  const UNIT_METRES = {
    mile: 1609.344, miles: 1609.344, yard: 0.9144, yards: 0.9144,
    foot: 0.3048, feet: 0.3048, metre: 1, metres: 1, meter: 1, meters: 1,
    kilometre: 1000, kilometres: 1000, kilometer: 1000, kilometers: 1000, km: 1000
  };
  const NUMBER_VALUES = {
    one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
    ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16,
    seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40,
    fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90
  };

  function numberValue(raw) {
    const phrase = text(raw).toLowerCase().replace(/-/g, ' ').replace(/\s+/g, ' ');
    if (/^\d+(?:\.\d+)?$/.test(phrase)) return Number(phrase);
    if (/^(?:a )?half(?: a)?$/.test(phrase)) return 0.5;
    if (/^(?:a )?quarter$/.test(phrase)) return 0.25;
    if (/^(?:a )?couple(?: of)?$/.test(phrase)) return 2;
    if (/^(?:a )?few(?: hundred)?$/.test(phrase)) return null;
    let total = 0, current = 0;
    for (const token of phrase.split(' ')) {
      if (token === 'a' || token === 'an') { current = Math.max(current, 1); continue; }
      if (Object.prototype.hasOwnProperty.call(NUMBER_VALUES, token)) { current += NUMBER_VALUES[token]; continue; }
      if (token === 'hundred') { current = (current || 1) * 100; continue; }
      if (token === 'thousand') { total += (current || 1) * 1000; current = 0; continue; }
      if (token === 'of' || token === 'and') continue;
      return null;
    }
    const value = total + current;
    return Number.isFinite(value) && value > 0 ? value : null;
  }

  function measurementAxis(prefix, suffix, sentence) {
    const after = text(suffix).toLowerCase();
    if (/^across\b/.test(after)) return 'diameter-or-span';
    if (/^wide\b/.test(after)) return 'width';
    if (/^long\b/.test(after)) return 'length';
    if (/^deep\b/.test(after)) return 'depth';
    if (/^around\b/.test(after)) return 'circumference';
    if (/^on a side\b/.test(after)) return 'side-length';
    if (/^from\b/.test(after)) return 'span';
    if (/^along\b/.test(after) || /strung along/i.test(sentence)) return 'length';
    if (/^up\b/.test(after)) return 'slope-distance';
    if (/\bwithin\s*$/i.test(prefix)) return 'proximity';
    return 'unspecified';
  }

  function extractMeasurements(layout) {
    const source = text(layout);
    if (!source || source === '—') return [];
    const pattern = new RegExp('\\b(about|roughly|approximately|nearly|no more than|never more than)?\\s*(' + NUMBER_PHRASE + ')\\s*(miles?|yards?|feet|foot|metres?|meters?|kilometres?|kilometers?|km)\\b', 'gi');
    const output = [];
    for (const match of source.matchAll(pattern)) {
      const value = numberValue(match[2]), unit = match[3].toLowerCase();
      if (value == null || !UNIT_METRES[unit]) continue;
      const start = match.index, end = start + match[0].length;
      const sentenceStart = Math.max(source.lastIndexOf('.', start), source.lastIndexOf(';', start), source.lastIndexOf('!', start), source.lastIndexOf('?', start)) + 1;
      const nextStops = ['.', ';', '!', '?'].map(mark => source.indexOf(mark, end)).filter(index => index >= 0);
      const sentenceEnd = nextStops.length ? Math.min(...nextStops) : source.length;
      const sentence = source.slice(sentenceStart, sentenceEnd).trim();
      const suffix = source.slice(end, Math.min(source.length, end + 48)).trim();
      const prefix = source.slice(Math.max(sentenceStart, start - 28), start);
      const qualifier = text(match[1]).toLowerCase();
      const historical = /when it stood|formerly|before (?:the|its|town|city)/i.test(sentence);
      output.push({
        value, unit, metres: Number((value * UNIT_METRES[unit]).toFixed(3)),
        axis: measurementAxis(prefix, suffix, sentence),
        approximate: !!qualifier || /\babout\b/i.test(sentence),
        temporalStatus: historical ? 'historical-or-changed' : 'current-or-unspecified',
        sourceText: sentence, matchedText: match[0].trim()
      });
    }
    return output;
  }

  function sourceRecord(entry, doc, World) {
    const mapPin = validPin(field(entry, 'Map pin', World));
    return {
      id: 'canon:' + doc.num + ':' + World.slug(entry.name),
      name: entry.name,
      status: entry.status,
      section: entry.section ? entry.section.title : '',
      sourcePath: doc.path,
      sourceNumber: doc.num,
      mapPin,
      fields: Object.fromEntries(entry.fields.map(item => [item.label, text(item.value)])),
      links: entry.fields.flatMap(item => linkedNames(item.value).map(link => Object.assign({ field: item.label }, link)))
    };
  }
  function build(docs, World, terrain) {
    if (!Array.isArray(docs) || !World || typeof World.entries !== 'function' || typeof World.field !== 'function') {
      throw new Error('parsed canon documents and the World parser are required');
    }
    const byNumber = number => docs.find(doc => String(doc.num) === number);
    const geographyDoc = byNumber('03');
    const placesDoc = byNumber('04');
    const factionsDoc = byNumber('07');
    const governmentsDoc = byNumber('13');
    if (!geographyDoc || !placesDoc || !factionsDoc || !governmentsDoc) {
      throw new Error('geography, places, factions, and government canon files are required');
    }
    const all = (doc, predicate) => World.entries(doc)
      .filter(entry => entry.status === 'CANON' && (!predicate || predicate(entry)))
      .map(entry => sourceRecord(entry, doc, World));
    const regions = all(geographyDoc, entry => /region/i.test(entry.section && entry.section.title || ''));
    const geographicFeatures = all(geographyDoc, entry => !/region|route/i.test(entry.section && entry.section.title || ''));
    const routes = all(geographyDoc, entry => /route/i.test(entry.section && entry.section.title || ''))
      .map(record => Object.assign(record, { path: parsePath(record.fields.Path), authoredLength: record.fields.Length || null }));
    const places = all(placesDoc);
    const settlementScale = places.map(record => ({
      id: record.id,
      name: record.name,
      mapPin: record.mapPin,
      layoutText: record.fields.Layout || null,
      notableBuildingsText: record.fields['Notable buildings / districts'] || null,
      measurements: extractMeasurements(record.fields.Layout),
      geometryStatus: record.mapPin ? 'point-anchor-only' : 'no-map-pin',
      placementStatus: 'relative-description-only'
    }));
    const politicalGroups = all(factionsDoc, entry => /kingdom|nation|empire|realm|clan|concord|court|hold/i.test(entry.section && entry.section.title || '') || /kingdom|concord|courts|holds|clans/i.test(entry.name))
      .map(record => ({ id: record.id, name: record.name, status: record.status, type: record.fields.Type || null, headquarters: record.fields.Headquarters || null, territoryText: record.fields['Territory / reach'] || null, currentState: record.fields['Current state'] || null, sourcePath: record.sourcePath, sourceNumber: record.sourceNumber }));
    const governments = all(governmentsDoc);
    const regionControl = regions.map(region => ({
      regionId: region.id,
      regionName: region.name,
      controllerText: region.fields['Who controls it'] || null,
      populationText: region.fields.Population || null,
      neighborsText: region.fields.Neighbors || null,
      mapPin: region.mapPin,
      links: region.links
    }));
    const terrainInfo = terrain && Number.isFinite(terrain.size_km) ? {
      rasterFrameWidthKm: terrain.size_km,
      gridResolution: Number.isInteger(terrain.n) ? terrain.n : null,
      sink: Array.isArray(terrain.sink) ? { center: terrain.sink.slice(0, 2), radiusFractionOfFrame: terrain.sink[2], derivedDiameterKm: terrain.sink[2] * 2 * terrain.size_km } : null
    } : null;
    const knownWorldWidthKm = 940;
    const sinkCanonDiameterKm = 65;
    const sinkTerrainDiameterKm = terrainInfo && terrainInfo.sink ? terrainInfo.sink.derivedDiameterKm : null;
    const scaleChecks = {
      canonKnownWorldWidthKm: knownWorldWidthKm,
      terrainRasterFrameWidthKm: terrainInfo ? terrainInfo.rasterFrameWidthKm : null,
      canonSinkDiameterKm: sinkCanonDiameterKm,
      terrainSinkDiameterKm: sinkTerrainDiameterKm,
      sinkDiameterWithinTenPercent: sinkTerrainDiameterKm == null ? null : Math.abs(sinkTerrainDiameterKm - sinkCanonDiameterKm) / sinkCanonDiameterKm <= 0.10,
      note: 'The 940 km known-world span and 1,000 km terrain frame are distinct source measurements; do not rescale pins until the frame margins and projection are verified.'
    };
    const isMobilePlace = record => /mobile|travell?ing|nomadic|itinerant|roving/i.test(
      [record.fields.Type, record.fields.Description, record.fields.Layout].filter(Boolean).join(' ')
    );
    // places beyond the known lands are placed on the globe (a "Globe position" field), not on the known lands' map
    const isBeyond = record => !!record.fields['Globe position'];
    const beyondPlaces = places.filter(isBeyond);
    const mobilePlaces = places.filter(record => !isBeyond(record) && isMobilePlace(record));
    const fixedPlaces = places.filter(record => !isBeyond(record) && !isMobilePlace(record));
    const missingPins = regions.concat(fixedPlaces).filter(record => !record.mapPin).map(record => record.id);
    const featureGeometryRequirements = geographicFeatures.map(record => ({
      id: record.id,
      name: record.name,
      sourceSection: record.section,
      spatialForm: record.fields['Spatial form'] || null,
      role: /^weather$/i.test(record.section) ? 'time-varying-phenomenon' : 'physical-feature',
      status: record.fields['Spatial form'] ? 'form-specified' : 'geometry-not-yet-authored'
    }));
    const routeIssues = routes.filter(route => route.path.length < 2).map(route => route.id);
    return {
      version: 1,
      source: { geography: geographyDoc.path, places: placesDoc.path, factions: factionsDoc.path, governments: governmentsDoc.path },
      coordinateSystem: { kind: 'authored-normalized-map-frame', origin: 'upper-left', xAxis: 'east', yAxis: 'south', units: 'percent', pinsArePointsNotAreas: true },
      physicalScale: scaleChecks,
      regions,
      geographicFeatures,
      places,
      settlementScale,
      routes,
      politicalGroups,
      governments,
      regionControl,
      featureGeometryRequirements,
      mobilePlaces: mobilePlaces.map(record => ({ id: record.id, name: record.name, reason: record.fields.Type || record.fields.Description || 'mobile entity' })),
      beyondPlaces: beyondPlaces.map(record => ({ id: record.id, name: record.name, globePosition: record.fields['Globe position'] })),
      politicalRaster: {
        available: !!(terrain && terrain.realm && terrain.rn),
        resolution: terrain && terrain.rn || null,
        renderer: 'app/src/main/assets/map.bundle.js',
        layerName: 'Political regions (approx.)',
        boundaryPrecision: 'procedural-approximation',
        uncertaintyNote: 'Approximate regional control. Edges are not surveyed borders.',
        defaultVisible: true,
        classes: [
          { value: 0, label: "The Warm Barrens — no one's", meaning: 'unclaimed' },
          { value: 1, label: 'Kingdom of Varrow', meaning: 'realm' },
          { value: 2, label: 'The Pale Holds', meaning: 'realm' },
          { value: 3, label: 'The Deep Clans', meaning: 'realm' },
          { value: 4, label: 'The Tide Courts', meaning: 'realm' },
          { value: 5, label: 'The Ash Concord', meaning: 'realm' },
          { value: 6, label: 'The Sink — claimed by Varrow and the Deep Clans', meaning: 'contested-claim' },
          { value: 7, label: 'Greyroot — claimed by Varrow, held by the Mycel', meaning: 'claim-versus-de-facto-control' }
        ],
        unassigned: { value: 255, label: 'Unassigned / unverified raster cells', meaning: 'unassigned-after-conservative-interior-hole-repair' }
      },
      boundaries: { polygons: [], status: 'no-vector-boundaries-yet', rule: 'Never infer a political or physical boundary from a point pin, a label, or prose territory claim. The existing political raster is a display layer, not editable authoritative vector geometry.' },
      audit: {
        regionCount: regions.length,
        placeCount: places.length,
        settlementScaleCount: settlementScale.length,
        explicitSettlementMeasurementCount: settlementScale.reduce((count, record) => count + record.measurements.length, 0),
        featureCount: geographicFeatures.length,
        routeCount: routes.length,
        politicalGroupCount: politicalGroups.length,
        missingMapPins: missingPins,
        mobilePlacesWithoutFixedPins: mobilePlaces.filter(record => !record.mapPin).map(record => record.id),
        featuresWithoutSpatialForm: featureGeometryRequirements.filter(record => !record.spatialForm).map(record => record.id),
        routesWithoutUsablePath: routeIssues,
        mapFrameScaleVerified: !!(terrainInfo && scaleChecks.sinkDiameterWithinTenPercent),
        boundaryGeometryAuthored: false,
        politicalRasterAvailable: !!(terrain && terrain.realm && terrain.rn)
      }
    };
  }

  const API = { validPin, parsePath, numberValue, extractMeasurements, build };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationGeography = API;
})(typeof window !== 'undefined' ? window : this);
