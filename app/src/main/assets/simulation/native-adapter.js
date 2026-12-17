/* Adapts the synchronous Android/browser file bridge to the simulation save-store contract.
   Creating the adapter does not read or write any file. */
(function (root) {
  'use strict';

  function createNativeFileAdapter(bridge) {
    if (!bridge || typeof bridge.readFile !== 'function' || typeof bridge.writeFile !== 'function') {
      throw new Error('native file bridge must provide readFile and writeFile');
    }
    return {
      readFile(name) {
        if (typeof name !== 'string' || !name.trim()) throw new Error('file name must be a non-empty string');
        const value = bridge.readFile(name);
        if (typeof value !== 'string') throw new Error('native readFile must return a string');
        return value;
      },
      writeFile(name, value) {
        if (typeof name !== 'string' || !name.trim()) throw new Error('file name must be a non-empty string');
        if (typeof value !== 'string') throw new Error('file content must be a string');
        return bridge.writeFile(name, value) === true;
      }
    };
  }

  const API = { createNativeFileAdapter };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationNativeAdapter = API;
})(typeof window !== 'undefined' ? window : this);
