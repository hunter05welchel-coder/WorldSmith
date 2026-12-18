/* Strict Deed execution-contract validation.
   This validates explicit authored contracts; it never derives missing rules from prose.
   A valid contract is necessary, not sufficient, for runtime execution. */
(function (root) {
  'use strict';

  const ROOT_FIELDS = new Set([
    'schemaVersion', 'deedId', 'sourceReferences', 'actorEligibility',
    'prerequisites', 'resourceReservations', 'resourceSettlement', 'duration', 'interruption',
    'failureModes', 'effects', 'atomicity', 'resolver'
  ]);
  const EFFECT_OPERATIONS = new Set(['set-attribute', 'create-entity', 'relationship', 'emit-event']);
  const INTERRUPTION_POLICIES = new Set(['pause', 'cancel']);
  const clone = value => value == null ? value : JSON.parse(JSON.stringify(value));

  function text(value) { return typeof value === 'string' && value.trim().length > 0; }
  function list(value) { return Array.isArray(value); }
  function sourceRef(value, label, issues) {
    if (!text(value)) issues.push(label + ' must cite an exact canon source reference');
  }
  function uniqueStrings(value, label, issues) {
    if (!list(value) || !value.length || value.some(item => !text(item))) {
      issues.push(label + ' must be a non-empty list of source references');
      return;
    }
    if (new Set(value).size !== value.length) issues.push(label + ' contains duplicate references');
  }
  function validate(contract) {
    const issues = [];
    if (!contract || typeof contract !== 'object' || Array.isArray(contract)) {
      return { valid: false, executable: false, issues: ['contract must be an object'] };
    }
    Object.keys(contract).forEach(key => {
      if (!ROOT_FIELDS.has(key)) issues.push('unsupported contract field: ' + key);
    });
    if (contract.schemaVersion !== 1) issues.push('schemaVersion must be 1');
    if (!text(contract.deedId)) issues.push('deedId is required');
    uniqueStrings(contract.sourceReferences, 'sourceReferences', issues);

    if (!list(contract.actorEligibility) || !contract.actorEligibility.length) {
      issues.push('actorEligibility must contain explicit rules');
    } else contract.actorEligibility.forEach((rule, index) => {
      if (!rule || !text(rule.rule)) issues.push('actorEligibility[' + index + '].rule is required');
      sourceRef(rule && rule.sourceReference, 'actorEligibility[' + index + ']', issues);
    });

    if (!list(contract.prerequisites)) issues.push('prerequisites must be an explicit list, including an empty list when none apply');
    else contract.prerequisites.forEach((rule, index) => {
      if (!rule || !text(rule.rule)) issues.push('prerequisites[' + index + '].rule is required');
      sourceRef(rule && rule.sourceReference, 'prerequisites[' + index + ']', issues);
    });

    if (!list(contract.resourceReservations)) issues.push('resourceReservations must be an explicit list');
    else contract.resourceReservations.forEach((item, index) => {
      const label = 'resourceReservations[' + index + ']';
      if (!item || !text(item.resource) || !text(item.unit) || !text(item.payer)) {
        issues.push(label + ' requires resource, unit, and payer');
      }
      if (!item || !Number.isSafeInteger(item.amount) || item.amount < 0) {
        issues.push(label + ' requires a non-negative exact integer amount');
      }
      sourceRef(item && item.sourceReference, label, issues);
    });

    const settlement = contract.resourceSettlement;
    if (!settlement || !['commit', 'none'].includes(settlement.onComplete) ||
        !['release', 'none'].includes(settlement.onCancel) ||
        !['release', 'none'].includes(settlement.onFailure)) {
      issues.push('resourceSettlement must explicitly declare onComplete (commit/none), onCancel (release/none), and onFailure (release/none)');
    }
    sourceRef(settlement && settlement.sourceReference, 'resourceSettlement', issues);
    if (list(contract.resourceReservations) && contract.resourceReservations.length &&
        (!settlement || settlement.onComplete !== 'commit' || settlement.onCancel !== 'release' || settlement.onFailure !== 'release')) {
      issues.push('resource-bearing Deeds must explicitly commit reservations on completion and release them on cancellation or failure');
    }

    const duration = contract.duration;
    if (!duration || !Number.isSafeInteger(duration.minimumMs) || !Number.isSafeInteger(duration.maximumMs) ||
        duration.minimumMs < 0 || duration.maximumMs < duration.minimumMs) {
      issues.push('duration requires explicit non-negative minimumMs and maximumMs');
    }
    sourceRef(duration && duration.sourceReference, 'duration', issues);

    const interruption = contract.interruption;
    if (!interruption || !INTERRUPTION_POLICIES.has(interruption.policy)) {
      issues.push('interruption policy must explicitly be pause or cancel');
    }
    sourceRef(interruption && interruption.sourceReference, 'interruption', issues);

    if (!list(contract.failureModes)) issues.push('failureModes must be an explicit list');
    else contract.failureModes.forEach((item, index) => {
      const label = 'failureModes[' + index + ']';
      if (!item || !text(item.condition) || !text(item.outcome)) {
        issues.push(label + ' requires a condition and a defined outcome');
      }
      sourceRef(item && item.sourceReference, label, issues);
    });

    if (!list(contract.effects) || !contract.effects.length) {
      issues.push('effects must contain at least one explicit state effect');
    } else contract.effects.forEach((effect, index) => {
      const label = 'effects[' + index + ']';
      if (!effect || !EFFECT_OPERATIONS.has(effect.operation) || !text(effect.target) ||
          !Object.prototype.hasOwnProperty.call(effect, 'value')) {
        issues.push(label + ' requires a supported operation, target, and explicit value');
      }
      sourceRef(effect && effect.sourceReference, label, issues);
    });

    const atomicity = contract.atomicity;
    if (!atomicity || atomicity.boundary !== 'single-transaction' ||
        atomicity.rollbackComplete !== true || !list(atomicity.rollbackOperations) ||
        !atomicity.rollbackOperations.length) {
      issues.push('atomicity requires one transaction boundary and a complete explicit rollback plan');
    } else atomicity.rollbackOperations.forEach((operation, index) => {
      if (!operation || !text(operation.operation) || !text(operation.target)) {
        issues.push('atomicity.rollbackOperations[' + index + '] requires operation and target');
      }
      sourceRef(operation && operation.sourceReference, 'atomicity.rollbackOperations[' + index + ']', issues);
    });

    const resolver = contract.resolver;
    if (!resolver || !text(resolver.type) || !text(resolver.version)) {
      issues.push('resolver requires a registered type and pinned version');
    }
    if (resolver) uniqueStrings(resolver.sourceReferences, 'resolver.sourceReferences', issues);

    return { valid: issues.length === 0, executable: false, issues };
  }

  function readiness(deed, contract) {
    if (!deed || !text(deed.id)) throw new Error('compiled Deed with a stable ID is required');
    if (!contract) return {
      deedId: deed.id, status: 'blocked', executable: false,
      issues: ['no separately authored structured execution contract exists']
    };
    const result = validate(contract);
    if (contract.deedId !== deed.id) result.issues.push('contract deedId does not match compiled Deed ID');
    return {
      deedId: deed.id,
      status: result.valid && result.issues.length === 0 ? 'contract-validated-awaiting-runtime-authorization' : 'blocked',
      executable: false,
      issues: result.issues
    };
  }

  function authorize(deed, contract, registry) {
    const ready = readiness(deed, contract);
    if (ready.issues.length) return { authorized: false, status: 'blocked', issues: ready.issues };
    if (!registry || typeof registry.descriptor !== 'function') {
      return { authorized: false, status: 'blocked', issues: ['registered deterministic resolver registry is required'] };
    }
    const registered = registry.descriptor(contract.resolver.type);
    if (!registered) return { authorized: false, status: 'blocked', issues: ['contract resolver type is not registered'] };
    if (registered.version !== contract.resolver.version) {
      return { authorized: false, status: 'blocked', issues: ['registered resolver version does not exactly match the contract'] };
    }
    const declared = contract.resolver.sourceReferences.slice().sort();
    const actual = registered.sourceReferences.slice().sort();
    if (JSON.stringify(declared) !== JSON.stringify(actual)) {
      return { authorized: false, status: 'blocked', issues: ['registered resolver source references do not exactly match the contract'] };
    }
    return {
      authorized: true, status: 'resolver-authorized',
      deedId: deed.id, resolver: { type: registered.type, version: registered.version, sourceReferences: actual },
      contract: clone(contract)
    };
  }

  const API = { validate, readiness, authorize };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationDeedContracts = API;
})(typeof window !== 'undefined' ? window : this);
