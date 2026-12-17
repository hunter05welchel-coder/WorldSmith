/* Closed process-type registry with replay-based determinism checks.
   Production resolvers must be registered with versioned source provenance.
   Arbitrary callbacks are accepted only by the Node test harness. */
(function (root) {
  'use strict';

  const registries = new WeakSet();
  const clone = value => value == null ? value : JSON.parse(JSON.stringify(value));
  function stable(value) {
    if (value === null || typeof value !== 'object') return JSON.stringify(value);
    if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
    return '{' + Object.keys(value).sort().map(key => JSON.stringify(key) + ':' + stable(value[key])).join(',') + '}';
  }
  function requireText(value, label) {
    if (typeof value !== 'string' || !value.trim()) throw new Error(label + ' must be a non-empty string');
    return value.trim();
  }
  function compareRuns(first, second, firstState, secondState) {
    if (stable(first) !== stable(second)) throw new Error('process resolver produced different transactions when replayed with identical inputs');
    if (stable(firstState) !== stable(secondState)) throw new Error('process resolver consumed a different deterministic state when replayed');
  }
  function run(resolve, job, contextFactory) {
    if (typeof resolve !== 'function' || typeof contextFactory !== 'function') throw new Error('resolver and context factory are required');
    const firstContext = contextFactory(), secondContext = contextFactory();
    if (!firstContext || !secondContext || typeof firstContext.capture !== 'function' ||
        typeof secondContext.capture !== 'function' || !firstContext.context || !secondContext.context) {
      throw new Error('resolver context factory must provide context and deterministic-state capture');
    }
    const first = clone(resolve(clone(job), firstContext.context));
    const firstState = clone(firstContext.capture());
    const second = clone(resolve(clone(job), secondContext.context));
    const secondState = clone(secondContext.capture());
    compareRuns(first, second, firstState, secondState);
    if (!first || typeof first !== 'object' || Array.isArray(first)) throw new Error('process resolver must return a transaction object');
    const allowedFields = new Set([
      'updates', 'events', 'schedule', 'cancel', 'mindUpdates',
      'createEntities', 'createMinds', 'relationshipChanges', 'payload'
    ]);
    Object.keys(first).forEach(key => {
      if (!allowedFields.has(key)) throw new Error('process transaction contains unsupported field: ' + key);
    });
    allowedFields.forEach(key => {
      if (key === 'payload') {
        if (first[key] != null && (!first[key] || typeof first[key] !== 'object' || Array.isArray(first[key]))) {
          throw new Error('process transaction payload must be an object');
        }
        return;
      }
      if (first[key] != null && !Array.isArray(first[key])) {
        throw new Error('process transaction field must be an array: ' + key);
      }
    });
    return { transaction: first, state: firstState };
  }
  function createRegistry(definitions) {
    if (!Array.isArray(definitions)) throw new Error('process resolver definitions must be an array');
    const handlers = new Map();
    definitions.forEach((definition, index) => {
      if (!definition || typeof definition !== 'object') throw new Error('resolver definition ' + index + ' is invalid');
      const type = requireText(definition.type, 'process type');
      const version = requireText(definition.version, type + ' resolver version');
      if (!Array.isArray(definition.sourceReferences) || !definition.sourceReferences.length ||
          definition.sourceReferences.some(ref => typeof ref !== 'string' || !ref.trim())) {
        throw new Error(type + ' resolver requires source references');
      }
      if (definition.determinismContract !== 'replay-verified-v1') throw new Error(type + ' resolver must declare replay-verified-v1');
      if (typeof definition.resolve !== 'function') throw new Error(type + ' resolver requires an implementation');
      if (handlers.has(type)) throw new Error('duplicate process resolver type: ' + type);
      handlers.set(type, Object.freeze({
        type, version, sourceReferences: definition.sourceReferences.map(ref => ref.trim()).sort(),
        resolve: definition.resolve
      }));
    });
    const registry = {
      has(type) { return handlers.has(type); },
      types() { return Array.from(handlers.keys()).sort(); },
      descriptor(type) {
        const item = handlers.get(type);
        return item ? { type: item.type, version: item.version, sourceReferences: item.sourceReferences.slice(), determinismContract: 'replay-verified-v1' } : null;
      },
      resolve(job, contextFactory) {
        if (!job || typeof job !== 'object') throw new Error('scheduled process is required');
        const handler = handlers.get(job.type);
        if (!handler) throw new Error('no registered deterministic resolver for process type: ' + job.type);
        return run(handler.resolve, job, contextFactory);
      }
    };
    registries.add(registry);
    return Object.freeze(registry);
  }
  function isRegistry(value) { return !!value && registries.has(value); }
  function canResolve(value) {
    return isRegistry(value) || (typeof module !== 'undefined' && module.exports && typeof value === 'function');
  }
  function resolve(resolver, job, contextFactory) {
    if (isRegistry(resolver)) return resolver.resolve(job, contextFactory);
    if (typeof module !== 'undefined' && module.exports && typeof resolver === 'function') {
      return run(resolver, job, contextFactory);
    }
    throw new Error('a registered deterministic process resolver is required');
  }
  const API = { createRegistry, isRegistry, canResolve, resolve };
  if (typeof module !== 'undefined' && module.exports) {
    API.resolveTestCallback = resolve;
    module.exports = API;
  } else root.WorldSimulationProcessResolvers = API;
})(typeof window !== 'undefined' ? window : this);
