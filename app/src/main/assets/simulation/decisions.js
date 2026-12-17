/* Strict gate for AI-proposed intentions and actions.
   The model may choose among actions already made eligible by the simulation.
   This module validates proposals only; authoritative resolvers commit effects. */
(function (root) {
  'use strict';

  function id(value, label) {
    if (typeof value !== 'string' || !value.trim()) throw new Error((label || 'id') + ' must be a non-empty string');
    return value;
  }
  function text(value, label, max) {
    if (typeof value !== 'string' || !value.trim() || value.length > max) throw new Error((label || 'text') + ' is invalid');
    return value.trim();
  }
  function scalar(value) {
    return value === null || typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean';
  }

  function validateProposal(context, proposal) {
    const errors = [];
    if (!context || typeof context !== 'object' || !context.entity || !context.situation) {
      return { ok: false, errors: ['validated mind context is required'], proposal: null };
    }
    if (!proposal || typeof proposal !== 'object' || Array.isArray(proposal)) {
      return { ok: false, errors: ['model proposal must be an object'], proposal: null };
    }

    let intention = '';
    try { intention = text(proposal.intention, 'intention', 1000); }
    catch (error) { errors.push(error.message); }

    const proposedAction = proposal.action;
    if (!proposedAction || typeof proposedAction !== 'object' || Array.isArray(proposedAction)) {
      errors.push('action selection is required');
      return { ok: false, errors, proposal: null };
    }

    let actionId = null;
    try { actionId = id(proposedAction.id, 'action id'); }
    catch (error) { errors.push(error.message); }

    const eligible = Array.isArray(context.situation.eligibleActions) ? context.situation.eligibleActions : [];
    const action = eligible.find(candidate => candidate && candidate.id === actionId);
    if (!action) errors.push('action is not currently eligible for this entity');

    let targetId = proposedAction.targetId == null ? null : proposedAction.targetId;
    if (targetId != null && (typeof targetId !== 'string' || !targetId.trim())) errors.push('target id is invalid');
    if (action && Array.isArray(action.targetIds)) {
      if (targetId != null && !action.targetIds.includes(targetId)) errors.push('target is not permitted for this action');
      if (action.requiresTarget && targetId == null) errors.push('this action requires a target');
    } else if (action && action.requiresTarget) {
      errors.push('action has no validated target list');
    }

    const supplied = proposedAction.parameters == null ? {} : proposedAction.parameters;
    if (!supplied || typeof supplied !== 'object' || Array.isArray(supplied)) errors.push('action parameters must be an object');
    const parameters = {};
    if (action && supplied && typeof supplied === 'object' && !Array.isArray(supplied)) {
      const rules = action.parameterRules || {};
      Object.keys(supplied).forEach(key => {
        if (!Object.prototype.hasOwnProperty.call(rules, key)) errors.push('parameter is not permitted: ' + key);
      });
      Object.keys(rules).forEach(key => {
        const rule = rules[key] || {};
        const value = supplied[key];
        if (value === undefined) {
          if (rule.required) errors.push('required parameter is missing: ' + key);
          return;
        }
        if (!scalar(value)) { errors.push('parameter must be a scalar: ' + key); return; }
        if (rule.type && typeof value !== rule.type) { errors.push('parameter has wrong type: ' + key); return; }
        if (Array.isArray(rule.enum) && !rule.enum.includes(value)) { errors.push('parameter value is not allowed: ' + key); return; }
        if (typeof value === 'number') {
          if (!Number.isFinite(value)) { errors.push('parameter must be finite: ' + key); return; }
          if (typeof rule.min === 'number' && value < rule.min) errors.push('parameter is below minimum: ' + key);
          if (typeof rule.max === 'number' && value > rule.max) errors.push('parameter exceeds maximum: ' + key);
        }
        parameters[key] = value;
      });
    }

    const knownEvidence = new Set();
    (context.entity.memories || []).forEach(memory => knownEvidence.add(memory.id));
    (context.entity.knowledge || []).forEach(item => knownEvidence.add(item.id));
    const claims = [];
    if (proposal.knowledgeClaims != null && !Array.isArray(proposal.knowledgeClaims)) errors.push('knowledge claims must be an array');
    (Array.isArray(proposal.knowledgeClaims) ? proposal.knowledgeClaims : []).forEach((claim, index) => {
      if (!claim || typeof claim !== 'object' || Array.isArray(claim)) {
        errors.push('knowledge claim ' + index + ' is invalid');
        return;
      }
      try {
        const statement = text(claim.statement, 'knowledge claim', 1000);
        const evidenceIds = Array.isArray(claim.evidenceIds) ? claim.evidenceIds : [];
        if (!evidenceIds.length || evidenceIds.some(evidenceId => !knownEvidence.has(evidenceId))) {
          errors.push('knowledge claim ' + index + ' cites unavailable evidence');
          return;
        }
        claims.push({ statement, evidenceIds: evidenceIds.slice() });
      } catch (error) { errors.push(error.message); }
    });

    let dialogue = null;
    if (proposal.dialogue != null) {
      if (typeof proposal.dialogue !== 'string' || proposal.dialogue.length > 2000) errors.push('dialogue is invalid');
      else dialogue = proposal.dialogue;
    }

    if (errors.length) return { ok: false, errors, proposal: null };
    return {
      ok: true,
      errors: [],
      proposal: {
        entityId: context.entity.id,
        intention,
        action: { id: action.id, type: action.type, targetId, parameters },
        knowledgeClaims: claims,
        dialogue
      }
    };
  }

  function object(value, label) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error((label || 'value') + ' must be an object');
    return value;
  }

  function safeRevision(value, label) {
    if (!Number.isSafeInteger(value) || value < 0) throw new Error((label || 'revision') + ' must be a non-negative safe integer');
    return value;
  }
  function deepFreeze(value) {
    if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
    Object.keys(value).forEach(key => deepFreeze(value[key]));
    return Object.freeze(value);
  }
  function createEnvelope(input) {
    object(input, 'decision envelope input');
    const context = object(input.context, 'decision context');
    if (!context.entity || !context.situation) throw new Error('decision context must contain entity and situation');
    const envelope = {
      schemaVersion: 1,
      decisionId: id(input.decisionId, 'decision id'),
      entityId: id(input.entityId, 'entity id'),
      worldRevision: safeRevision(input.worldRevision, 'world revision'),
      mindRevision: safeRevision(input.mindRevision, 'mind revision'),
      contextSchemaVersion: id(input.contextSchemaVersion, 'context schema version'),
      providerConfigVersion: id(input.providerConfigVersion, 'provider config version'),
      idempotencyKey: id(input.idempotencyKey, 'idempotency key'),
      context: JSON.parse(JSON.stringify(context))
    };
    if (envelope.context.entity.id !== 'self') throw new Error('decision context must use the private self identity alias');
    if (envelope.context.entity.memories == null || !Array.isArray(envelope.context.entity.memories)) {
      throw new Error('decision context must contain the mind memory boundary');
    }
    return deepFreeze(envelope);
  }

  function validateEnvelopeResponse(envelope, response) {
    const errors = [];
    if (!envelope || envelope.schemaVersion !== 1) return { ok: false, errors: ['known decision envelope is required'], proposal: null };
    if (!response || typeof response !== 'object' || Array.isArray(response)) {
      return { ok: false, errors: ['decision response must be an object'], proposal: null };
    }
    ['decisionId', 'entityId', 'worldRevision', 'mindRevision', 'contextSchemaVersion', 'providerConfigVersion', 'idempotencyKey']
      .forEach(key => { if (response[key] !== envelope[key]) errors.push('decision response identity mismatch: ' + key); });
    if (errors.length) return { ok: false, errors, proposal: null };
    const validated = validateProposal(envelope.context, response.proposal);
    return { ok: validated.ok, errors: validated.errors, proposal: validated.proposal };
  }

  function checkFreshness(envelope, current) {
    if (!envelope || envelope.schemaVersion !== 1) return { fresh: false, reason: 'known decision envelope is required' };
    if (!current || typeof current !== 'object') return { fresh: false, reason: 'current authoritative revisions are required' };
    if (current.worldRevision !== envelope.worldRevision) return { fresh: false, reason: 'world revision changed' };
    if (current.mindRevision !== envelope.mindRevision) return { fresh: false, reason: 'Mind Bible revision changed' };
    return { fresh: true, reason: null };
  }

  function orderForArbitration(candidates) {
    if (!Array.isArray(candidates)) throw new Error('arbitration candidates must be an array');
    const seen = new Set();
    const ordered = candidates.map(candidate => {
      object(candidate, 'arbitration candidate');
      const decisionId = id(candidate.decisionId, 'decision id');
      const entityId = id(candidate.entityId, 'entity id');
      const worldRevision = safeRevision(candidate.worldRevision, 'world revision');
      if (seen.has(decisionId)) throw new Error('duplicate decision id in arbitration batch: ' + decisionId);
      seen.add(decisionId);
      return Object.assign({}, candidate, { decisionId, entityId, worldRevision });
    });
    ordered.sort((a, b) => a.worldRevision - b.worldRevision ||
      (a.entityId < b.entityId ? -1 : a.entityId > b.entityId ? 1 : 0) ||
      (a.decisionId < b.decisionId ? -1 : a.decisionId > b.decisionId ? 1 : 0));
    return ordered;
  }

  const API = { validateProposal, createEnvelope, validateEnvelopeResponse, checkFreshness, orderForArbitration };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationDecisions = API;
})(typeof window !== 'undefined' ? window : this);
