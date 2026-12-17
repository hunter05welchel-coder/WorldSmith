/* Crash-recoverable, two-slot save store over a synchronous file adapter.
   Each slot is verified before the manifest pointer is committed.
   The adapter must provide readFile(name) and writeFile(name, text)->true on success. */
(function (root) {
  'use strict';

  const FORMAT = 'worldsmith-state-slot';
  const MANIFEST_FORMAT = 'worldsmith-state-manifest';
  const VERSION = 1;

  function checksum(text) {
    let hash = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  }

  function createSaveStore(adapter, options) {
    if (!adapter || typeof adapter.readFile !== 'function' || typeof adapter.writeFile !== 'function') {
      throw new Error('save adapter must provide readFile and writeFile');
    }
    const config = options || {};
    const prefix = typeof config.prefix === 'string' && config.prefix.trim() ? config.prefix : 'marrow';
    const names = { a: prefix + '-save-a.json', b: prefix + '-save-b.json', manifest: prefix + '-save-manifest.json' };

    function read(name) {
      try { return adapter.readFile(name) || ''; } catch (error) { return ''; }
    }
    function write(name, value) {
      const result = adapter.writeFile(name, value);
      if (result === false) throw new Error('durable write failed: ' + name);
      if (read(name) !== value) throw new Error('save read-back verification failed: ' + name);
    }
    function parse(text) {
      if (!text) return null;
      try { return JSON.parse(text); } catch (error) { return null; }
    }
    function readSlot(slot) {
      if (slot !== 'a' && slot !== 'b') return null;
      const raw = read(names[slot]);
      const data = parse(raw);
      if (!data || data.format !== FORMAT || data.schemaVersion !== VERSION ||
          !Number.isSafeInteger(data.generation) || data.generation < 1 ||
          typeof data.payload !== 'string' || data.checksum !== checksum(data.payload)) return null;
      try { return { slot, generation: data.generation, state: JSON.parse(data.payload), raw }; }
      catch (error) { return null; }
    }
    function readManifest() {
      const data = parse(read(names.manifest));
      if (!data || data.format !== MANIFEST_FORMAT || data.schemaVersion !== VERSION) return null;
      if (data.currentSlot !== 'a' && data.currentSlot !== 'b') return null;
      if (!Number.isSafeInteger(data.currentGeneration) || data.currentGeneration < 1) return null;
      if (data.previousSlot != null && data.previousSlot !== 'a' && data.previousSlot !== 'b') return null;
      return data;
    }
    function bestAvailable() {
      const manifest = readManifest();
      if (manifest) {
        const current = readSlot(manifest.currentSlot);
        if (current && current.generation === manifest.currentGeneration) return { value: current, recovered: false };
        if (manifest.previousSlot) {
          const previous = readSlot(manifest.previousSlot);
          if (previous && previous.generation === manifest.previousGeneration) return { value: previous, recovered: true };
        }
      }
      const candidates = [readSlot('a'), readSlot('b')].filter(Boolean).sort((a, b) => b.generation - a.generation);
      return candidates.length ? { value: candidates[0], recovered: true } : null;
    }

    return {
      save(state) {
        const previous = bestAvailable();
        const generation = previous ? previous.value.generation + 1 : 1;
        const currentSlot = previous ? (previous.value.slot === 'a' ? 'b' : 'a') : 'a';
        const previousSlot = previous ? previous.value.slot : null;
        const payload = JSON.stringify(state);
        const slotData = {
          format: FORMAT,
          schemaVersion: VERSION,
          generation,
          payload,
          checksum: checksum(payload)
        };
        const slotText = JSON.stringify(slotData);
        write(names[currentSlot], slotText);
        const verified = readSlot(currentSlot);
        if (!verified || verified.generation !== generation) throw new Error('new save slot did not validate');
        const manifest = {
          format: MANIFEST_FORMAT,
          schemaVersion: VERSION,
          currentSlot,
          currentGeneration: generation,
          previousSlot,
          previousGeneration: previous ? previous.value.generation : null
        };
        write(names.manifest, JSON.stringify(manifest));
        return { generation, slot: currentSlot };
      },
      load() {
        const found = bestAvailable();
        if (!found) return { ok: false, state: null, generation: 0, recovered: false };
        return {
          ok: true,
          state: found.value.state,
          generation: found.value.generation,
          slot: found.value.slot,
          recovered: found.recovered
        };
      },
      inspect() {
        const manifestRaw = read(names.manifest);
        const aRaw = read(names.a);
        const bRaw = read(names.b);
        const a = readSlot('a'), b = readSlot('b');
        return {
          manifest: readManifest(),
          a: a ? { generation: a.generation } : null,
          b: b ? { generation: b.generation } : null,
          hasData: Boolean(manifestRaw || aRaw || bRaw),
          invalidFiles: [
            !manifestRaw || readManifest() ? null : names.manifest,
            !aRaw || a ? null : names.a,
            !bRaw || b ? null : names.b
          ].filter(Boolean)
        };
      },
      files() { return Object.assign({}, names); }
    };
  }

  const API = { FORMAT, MANIFEST_FORMAT, VERSION, checksum, createSaveStore };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationPersistence = API;
})(typeof window !== 'undefined' ? window : this);
