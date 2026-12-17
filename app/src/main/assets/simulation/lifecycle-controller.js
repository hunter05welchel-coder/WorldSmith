/* Lifecycle boundary for the app shell.
   It reconstructs Stillness from canon, restores only identity-matched paused saves,
   and never exposes activation approval or readiness mutation to the UI. */
(function (root) {
  'use strict';
  const Runtime = typeof module !== 'undefined' && module.exports
    ? require('./runtime.js') : root.WorldSimulationRuntime;
  const PresentationBridge = typeof module !== 'undefined' && module.exports
    ? require('./map-presentation-bridge.js') : root.WorldSimulationMapPresentationBridge;

  function createLifecycleController(options) {
    const config = options || {};
    if (!Runtime || !config.initialSnapshot || !config.saveStore) {
      throw new Error('Stillness snapshot and durable save store are required');
    }
    if (typeof config.isMapActive !== 'function' || typeof config.monotonicNow !== 'function') {
      throw new Error('map activity and monotonic clock providers are required');
    }
    const seed = config.initialSnapshot;
    if (seed.activationState !== 'stillness') throw new Error('lifecycle controller must be seeded from Stillness');
    if (seed.worldId !== config.expectedWorldId || seed.canonRevision !== config.expectedCanonRevision) {
      throw new Error('Stillness seed identity does not match lifecycle expectations');
    }

    const stored = config.saveStore.load();
    let runtime;
    let restore = { restored: false, recovered: false, generation: 0 };
    if (stored.ok) {
      const result = Runtime.loadRuntime(config.saveStore, {
        expectedWorldId: config.expectedWorldId,
        expectedCanonRevision: config.expectedCanonRevision,
        requirePaused: true
      });
      if (!result.ok) throw new Error('durable world restore blocked: ' + result.errors.join('; '));
      runtime = result.runtime;
      restore = { restored: true, recovered: result.recovered, generation: result.generation };
    } else {
      const inspection = typeof config.saveStore.inspect === 'function' ? config.saveStore.inspect() : null;
      if (inspection && inspection.hasData) {
        throw new Error('durable runtime files exist but no valid save can be restored; refusing to replace potentially recoverable world history');
      }
      runtime = Runtime.createRuntime(seed, { saveStore: config.saveStore });
    }

    let disposed = false;
    function assertLive() { if (disposed) throw new Error('lifecycle controller has been disposed'); }
    function leaveMap() {
      assertLive();
      if (runtime.lifecycle() !== 'active') return { suspended: false, reason: 'world-not-active' };
      const result = runtime.leaveMarrow(config.monotonicNow());
      return { suspended: true, result };
    }
    function connectMap(map) {
      assertLive();
      if (!config.isMapActive()) throw new Error('a successfully mounted, visible map is required');
      if (!PresentationBridge) throw new Error('map presentation bridge is unavailable');
      const bridge = PresentationBridge.createMapPresentationBridge(runtime, map, {
        isMapActive: () => !disposed && config.isMapActive()
      });
      let connectionDisposed = false;
      return {
        publish() {
          assertLive();
          if (connectionDisposed) throw new Error('map presentation connection has been disposed');
          return bridge.publish();
        },
        dispose() {
          if (connectionDisposed) return { disposed: true };
          bridge.dispose();
          connectionDisposed = true;
          return { disposed: true };
        }
      };
    }

    return {
      lifecycle() { return runtime.lifecycle(); },
      restoreInfo() { return Object.assign({}, restore); },
      connectMap,
      enterMap() {
        assertLive();
        if (!config.isMapActive()) return { entered: false, reason: 'map-not-active' };
        if (runtime.lifecycle() !== 'paused') return { entered: false, reason: 'world-not-approved-or-not-paused' };
        const result = runtime.enterMarrow(config.monotonicNow());
        return { entered: true, result };
      },
      leaveMap,
      onAppBackground() { return leaveMap(); },
      onAppForeground() {
        assertLive();
        // Foregrounding is not map entry. Never resume time or perform catch-up here.
        return { resumed: false, lifecycle: runtime.lifecycle() };
      },
      presentationFrame() { assertLive(); return runtime.presentationFrame(); },
      diagnostics() {
        assertLive();
        return { lifecycle: runtime.lifecycle(), restore: Object.assign({}, restore), runtime: runtime.diagnostics() };
      },
      dispose() {
        if (disposed) return { disposed: true };
        const result = leaveMap();
        disposed = true;
        return { disposed: true, result };
      }
    };
  }

  const API = { createLifecycleController };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationLifecycleController = API;
})(typeof window !== 'undefined' ? window : this);
