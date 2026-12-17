/* Explicit bridge from committed runtime presentation state to the mounted map.
   This module never creates, activates, resumes, or advances a world by itself. */
(function (root) {
  'use strict';

  const Spatial = typeof module !== 'undefined' && module.exports
    ? require('./spatial-state.js')
    : root.WorldSimulationSpatialState;

  function clone(value) {
    return value == null ? value : JSON.parse(JSON.stringify(value));
  }

  function createMapPresentationBridge(runtime, map, options) {
    if (!runtime || typeof runtime.presentationFrame !== 'function' ||
        typeof runtime.lifecycle !== 'function' || typeof runtime.advance !== 'function') {
      throw new Error('a compatible simulation runtime is required');
    }
    if (!map || typeof map.setSpatialState !== 'function') {
      throw new Error('a mounted map with setSpatialState is required');
    }
    const config = options || {};
    if (typeof config.isMapActive !== 'function') {
      throw new Error('an explicit active-map predicate is required');
    }

    let disposed = false;
    let last = null;

    function publish() {
      if (disposed) throw new Error('map presentation bridge has been disposed');
      if (!config.isMapActive()) return { published: false, reason: 'map-not-active' };
      if (runtime.lifecycle() !== 'active') return { published: false, reason: 'world-not-active' };

      const frame = runtime.presentationFrame();
      if (!frame || frame.lifecycle !== 'active' || frame.insideMarrow !== true) {
        return { published: false, reason: 'runtime-frame-not-active' };
      }
      const state = frame.spatialState;
      if (!state) throw new Error('runtime presentation frame has no spatial state');
      Spatial.validateState(state);
      if (state.worldId !== frame.worldId) throw new Error('presentation frame and spatial state world IDs differ');
      if (state.worldTimeMs !== frame.worldTimeMs) throw new Error('presentation frame and spatial state clocks differ');
      if (last) {
        if (state.worldId !== last.worldId || state.canonRevision !== last.canonRevision) {
          throw new Error('presentation bridge cannot change world or canon revision while mounted');
        }
        if (state.worldTimeMs < last.worldTimeMs || state.lastEventSequence < last.lastEventSequence) {
          throw new Error('stale spatial presentation frame rejected');
        }
        if (state.worldTimeMs === last.worldTimeMs && state.lastEventSequence === last.lastEventSequence) {
          return { published: false, reason: 'unchanged', worldTimeMs: state.worldTimeMs, lastEventSequence: state.lastEventSequence };
        }
      }

      map.setSpatialState(clone(state));
      last = {
        worldId: state.worldId,
        canonRevision: state.canonRevision,
        worldTimeMs: state.worldTimeMs,
        lastEventSequence: state.lastEventSequence
      };
      return { published: true, worldTimeMs: last.worldTimeMs, lastEventSequence: last.lastEventSequence };
    }

    return {
      publish,
      afterCommit: publish,
      advance(monotonicMs, resolver, limit) {
        if (disposed) throw new Error('map presentation bridge has been disposed');
        if (!config.isMapActive()) return { advanced: false, reason: 'map-not-active' };
        if (runtime.lifecycle() !== 'active') return { advanced: false, reason: 'world-not-active' };
        const result = runtime.advance(monotonicMs, resolver, limit);
        return { advanced: true, result, presentation: publish() };
      },
      lastPublished() { return clone(last); },
      dispose() { disposed = true; last = null; }
    };
  }

  const API = { createMapPresentationBridge };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationMapPresentationBridge = API;
})(typeof window !== 'undefined' ? window : this);
