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
    const mobilePlaces = places.filter(isMobilePlace);
    const fixedPlaces = places.filter(record => !isMobilePlace(record));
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
      routes,
      politicalGroups,
      governments,
      regionControl,
      featureGeometryRequirements,
      mobilePlaces: mobilePlaces.map(record => ({ id: record.id, name: record.name, reason: record.fields.Type || record.fields.Description || 'mobile entity' })),
      politicalRaster: {
        available: !!(terrain && terrain.realm && terrain.rn),
        resolution: terrain && terrain.rn || null,
        renderer: 'app/src/main/assets/map.bundle.js',
        layerName: 'Realm borders',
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
        ]
      },
      boundaries: { polygons: [], status: 'no-vector-boundaries-yet', rule: 'Never infer a political or physical boundary from a point pin, a label, or prose territory claim. The existing political raster is a display layer, not editable authoritative vector geometry.' },
      audit: {
        regionCount: regions.length,
        placeCount: places.length,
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

  const API = { validPin, parsePath, build };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationGeography = API;
})(typeof window !== 'undefined' ? window : this);
