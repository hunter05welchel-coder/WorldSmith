/* Versioned spatial state shared by simulation and map presentation.
   Canon pins become point anchors only. This module never derives borders,
   settlement footprints, roads, elevations, or buildings from prose. */
(function (root) {
  'use strict';

  const VERSION = 1;
  const FRAME_WIDTH_KM = 1000;
  const LAYERS = new Set([
    'physical', 'settlement', 'infrastructure', 'sovereignty',
    'deFactoControl', 'claim', 'disputed', 'historicalBorder',
    'undergroundJurisdiction'
  ]);
  const GEOMETRIES = new Set(['Point', 'LineString', 'Polygon']);
  const SOURCES = new Set(['canon', 'simulation']);

  function clone(value) { return value == null ? value : JSON.parse(JSON.stringify(value)); }
  function object(value, label) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(label + ' must be an object');
    return value;
  }
  function nonEmpty(value, label) {
    if (typeof value !== 'string' || !value.trim()) throw new Error(label + ' must be a non-empty string');
    return value.trim();
  }
  function time(value, label) {
    if (!Number.isSafeInteger(value) || value < 0) throw new Error(label + ' must be a non-negative integer');
    return value;
  }
  function coordinate(value, label) {
    if (!Array.isArray(value) || value.length < 2 || value.length > 3 ||
        value.some(item => typeof item !== 'number' || !Number.isFinite(item))) {
      throw new Error(label + ' must be a finite [xKm,yKm] or [xKm,yKm,zMetres] coordinate');
    }
    if (value[0] < 0 || value[0] > FRAME_WIDTH_KM || value[1] < 0 || value[1] > FRAME_WIDTH_KM) {
      throw new Error(label + ' lies outside the 1,000 km terrain frame');
    }
    return value.slice();
  }
  function coordinatesFor(geometry) {
    const type = geometry.type, c = geometry.coordinates;
    if (type === 'Point') return coordinate(c, 'Point coordinate');
    if (type === 'LineString') {
      if (!Array.isArray(c) || c.length < 2) throw new Error('LineString requires at least two points');
      return c.map((p, i) => coordinate(p, 'LineString point ' + i));
    }
    if (type === 'Polygon') {
      if (!Array.isArray(c) || !c.length) throw new Error('Polygon requires at least one ring');
      return c.map((ring, ri) => {
        if (!Array.isArray(ring) || ring.length < 4) throw new Error('Polygon ring ' + ri + ' requires at least four points');
        const points = ring.map((p, pi) => coordinate(p, 'Polygon ring ' + ri + ' point ' + pi));
        if (points[0][0] !== points[points.length - 1][0] || points[0][1] !== points[points.length - 1][1]) {
          throw new Error('Polygon rings must be closed');
        }
        return points;
      });
    }
    if (type === 'Volume') {
      if (!Array.isArray(c) || !c.length) throw new Error('Volume requires explicit component geometry');
      return clone(c);
    }
    throw new Error('unsupported geometry type');
  }
  function validateFeature(input) {
    const feature = object(input, 'spatial feature');
    const source = object(feature.provenance, 'feature provenance');
    if (!SOURCES.has(source.sourceType)) throw new Error('feature provenance sourceType is invalid');
    if (!Array.isArray(source.references) || !source.references.length) throw new Error('feature provenance requires source references');
    source.references.forEach((ref, i) => nonEmpty(ref, 'provenance reference ' + i));
    if (!LAYERS.has(feature.layer)) throw new Error('unknown spatial layer: ' + feature.layer);
    if (!GEOMETRIES.has(feature.geometry && feature.geometry.type)) throw new Error('unsupported feature geometry');
    const validFrom = time(feature.validTime && feature.validTime.fromWorldTimeMs, 'valid-time start');
    const validTo = feature.validTime.toWorldTimeMs == null ? null : time(feature.validTime.toWorldTimeMs, 'valid-time end');
    if (validTo != null && validTo <= validFrom) throw new Error('valid-time end must be after its start');
    const confidence = feature.confidence;
    if (typeof confidence !== 'number' || !Number.isFinite(confidence) || confidence < 0 || confidence > 1) {
      throw new Error('feature confidence must be between zero and one');
    }
    const geometry = { type: feature.geometry.type, coordinates: coordinatesFor(feature.geometry) };
    return {
      id: nonEmpty(feature.id, 'feature ID'),
      name: nonEmpty(feature.name, 'feature name'),
      layer: feature.layer,
      geometry,
      validTime: { fromWorldTimeMs: validFrom, toWorldTimeMs: validTo },
      provenance: { sourceType: source.sourceType, references: source.references.map((ref, i) => nonEmpty(ref, 'provenance reference ' + i)) },
      confidence,
      status: nonEmpty(feature.status, 'feature status'),
      attributes: feature.attributes == null ? {} : clone(object(feature.attributes, 'feature attributes'))
    };
  }
  function validateState(input) {
    const state = object(input, 'spatial state');
    if (state.schemaVersion !== VERSION) throw new Error('unsupported spatial-state schema version');
    nonEmpty(state.worldId, 'world ID');
    nonEmpty(state.canonRevision, 'canon revision');
    const frame = object(state.coordinateSystem, 'spatial coordinate system');
    if (frame.id !== 'marrow-frame-km-v1' || frame.frameWidthKm !== FRAME_WIDTH_KM ||
        frame.units !== 'kilometres' || frame.origin !== 'upper-left' ||
        frame.xAxis !== 'east' || frame.yAxis !== 'south') {
      throw new Error('spatial coordinate system does not match marrow-frame-km-v1');
    }
    time(state.worldTimeMs, 'spatial world time');
    time(state.lastEventSequence, 'spatial event cursor');
    if (!Array.isArray(state.features)) throw new Error('spatial features must be an array');
    const grouped = new Map();
    state.features.forEach((raw, index) => {
      let feature;
      try { feature = validateFeature(raw); }
      catch (error) { throw new Error('spatial feature ' + index + ': ' + error.message); }
      if (!grouped.has(feature.id)) grouped.set(feature.id, []);
      grouped.get(feature.id).push(feature);
    });
    grouped.forEach((versions, featureId) => {
      versions.sort((a, b) => a.validTime.fromWorldTimeMs - b.validTime.fromWorldTimeMs);
      for (let i = 1; i < versions.length; i++) {
        const previousEnd = versions[i - 1].validTime.toWorldTimeMs;
        if (previousEnd == null || previousEnd > versions[i].validTime.fromWorldTimeMs) {
          throw new Error('spatial feature versions overlap: ' + featureId);
        }
      }
    });
    return { ok: true, featureCount: state.features.length };
  }
  function createState(worldId, canonRevision) {
    return {
      schemaVersion: VERSION,
      worldId: nonEmpty(worldId, 'world ID'),
      canonRevision: nonEmpty(canonRevision, 'canon revision'),
      coordinateSystem: {
        id: 'marrow-frame-km-v1',
        kind: 'local-metric-frame',
        units: 'kilometres',
        frameWidthKm: FRAME_WIDTH_KM,
        origin: 'upper-left',
        xAxis: 'east',
        yAxis: 'south',
        elevation: 'metres-above-local-datum-when-authored'
      },
      worldTimeMs: 0,
      lastEventSequence: 0,
      features: []
    };
  }
  function addFeature(state, input) {
    const feature = validateFeature(input);
    if (state.features.some(item => item.id === feature.id)) throw new Error('duplicate spatial feature ID: ' + feature.id);
    state.features.push(feature);
    return feature;
  }
  function fromCanonAtlas(atlas, worldId, canonRevision) {
    object(atlas, 'geography atlas');
    if (!Array.isArray(atlas.places)) throw new Error('geography atlas places are required');
    const state = createState(worldId, canonRevision);
    atlas.places.forEach(place => {
      if (!place.mapPin) return;
      const x = place.mapPin.xPercent, y = place.mapPin.yPercent;
      if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || x > 100 || y < 0 || y > 100) return;
      addFeature(state, {
        id: place.id,
        name: place.name,
        layer: 'settlement',
        geometry: { type: 'Point', coordinates: [x / 100 * FRAME_WIDTH_KM, y / 100 * FRAME_WIDTH_KM] },
        validTime: { fromWorldTimeMs: 0, toWorldTimeMs: null },
        provenance: { sourceType: 'canon', references: [place.sourcePath + '#' + place.id] },
        confidence: 1,
        status: 'anchor-only',
        attributes: { geometryMeaning: 'authored map pin; not a footprint, boundary, or building location' }
      });
    });
    return state;
  }
  function applyCommittedEvents(inputState, events) {
    const state = clone(object(inputState, 'spatial state'));
    validateState(state);
    if (!Array.isArray(events)) throw new Error('committed events must be an array');

    const versionsById = new Map();
    const activeById = new Map();
    state.features.forEach(feature => {
      if (!versionsById.has(feature.id)) versionsById.set(feature.id, []);
      versionsById.get(feature.id).push(feature);
      if (feature.validTime.toWorldTimeMs == null) activeById.set(feature.id, feature);
    });

    events.forEach(event => {
      object(event, 'committed journal event');
      const sequence = time(event.sequence, 'event sequence');
      const eventTime = time(event.worldTimeMs, 'event world time');
      if (sequence !== state.lastEventSequence + 1) throw new Error('spatial events must be applied exactly once in journal order');
      if (eventTime < state.worldTimeMs) throw new Error('spatial event time cannot move backwards');
      const mutation = event.payload && event.payload.spatialMutation;
      if (mutation != null) {
        object(mutation, 'spatial mutation');
        const operation = nonEmpty(mutation.operation, 'spatial mutation operation');
        const featureId = nonEmpty(mutation.featureId || (mutation.feature && mutation.feature.id), 'spatial mutation feature ID');
        if (operation === 'add') {
          if (versionsById.has(featureId)) throw new Error('spatial feature ID has already been used: ' + featureId);
          const feature = validateFeature(mutation.feature);
          if (feature.provenance.sourceType !== 'simulation') throw new Error('committed events cannot create canon-authored geometry');
          if (feature.validTime.fromWorldTimeMs !== eventTime) throw new Error('new simulation geometry must begin at its committed event time');
          state.features.push(feature);
          versionsById.set(featureId, [feature]);
          activeById.set(featureId, feature);
        } else if (operation === 'update' || operation === 'remove') {
          const previous = activeById.get(featureId);
          if (!previous) throw new Error('cannot ' + operation + ' missing active spatial feature: ' + featureId);
          if (previous.provenance.sourceType === 'canon') throw new Error('simulation events cannot ' + operation + ' canon geometry');
          if (eventTime <= previous.validTime.fromWorldTimeMs) throw new Error('spatial feature changes must advance its valid-time interval');
          previous.validTime.toWorldTimeMs = eventTime;
          activeById.delete(featureId);
          if (operation === 'update') {
            const feature = validateFeature(mutation.feature);
            if (feature.id !== featureId || feature.provenance.sourceType !== 'simulation') throw new Error('updated feature identity and provenance must remain simulation-owned');
            if (feature.validTime.fromWorldTimeMs !== eventTime) throw new Error('updated geometry must begin at its committed event time');
            state.features.push(feature);
            versionsById.get(featureId).push(feature);
            activeById.set(featureId, feature);
          }
        } else throw new Error('unsupported spatial mutation operation: ' + operation);
      }
      state.worldTimeMs = eventTime;
      state.lastEventSequence = sequence;
    });
    return state;
  }
  function applyCommittedEvent(inputState, event) {
    return applyCommittedEvents(inputState, [event]);
  }
  function visibleAt(state, worldTimeMs, layers) {
    const at = time(worldTimeMs, 'query world time');
    const allowed = layers == null ? null : new Set(layers);
    return state.features.filter(feature =>
      feature.validTime.fromWorldTimeMs <= at &&
      (feature.validTime.toWorldTimeMs == null || at < feature.validTime.toWorldTimeMs) &&
      (!allowed || allowed.has(feature.layer))
    ).map(clone);
  }

  const API = { VERSION, FRAME_WIDTH_KM, validateFeature, validateState, createState, fromCanonAtlas, applyCommittedEvent, applyCommittedEvents, visibleAt };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationSpatialState = API;
})(typeof window !== 'undefined' ? window : this);
