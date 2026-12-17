// AI decision proposals can select eligible actions but cannot author state changes.
const assert = require('assert');
const Minds = require('../app/src/main/assets/simulation/minds.js');
const Decisions = require('../app/src/main/assets/simulation/decisions.js');
let checks = 0;
function ok(value, message) { assert.ok(value, message); checks++; }

const mind = Minds.createMindBible({
  entityId: 'miller-001',
  cognitionMode: 'mortal',
  identity: { name: 'Miller' },
  memories: [{ id: 'mem-1', eventId: 'world:1', worldTimeMs: 1, source: 'direct-experience', content: 'The axle is cracked.' }],
  knowledge: [{ id: 'know-1', acquiredAtMs: 2, basis: 'taught', sourceEventId: 'world:2', content: 'The smith can repair axles.' }]
});
const context = Minds.buildContext(mind, {
  eligibleActions: [{
    id: 'ask-smith',
    type: 'speak',
    targetIds: ['smith-001'],
    requiresTarget: true,
    parameterRules: {
      subject: { type: 'string', required: true, enum: ['axle repair', 'wheel repair'] },
      urgency: { type: 'number', min: 0, max: 2 }
    }
  }, {
    id: 'wait',
    type: 'wait',
    targetIds: [],
    parameterRules: {}
  }]
});
const valid = Decisions.validateProposal(context, {
  intention: 'Find out whether the axle can be repaired.',
  action: { id: 'ask-smith', targetId: 'smith-001', parameters: { subject: 'axle repair', urgency: 1 } },
  knowledgeClaims: [{ statement: 'The smith can repair axles.', evidenceIds: ['know-1'] }],
  dialogue: 'Can you repair this axle?'
});
ok(valid.ok, 'eligible action with permitted target, parameters, and evidence is accepted');
ok(valid.proposal.entityId === 'self', 'low-level proposal validation uses a private self alias rather than exposing the canonical mind ID');
ok(valid.proposal.action.parameters.urgency === 1, 'only validated scalar parameters are retained');
ok(!Object.prototype.hasOwnProperty.call(valid.proposal, 'worldState'), 'proposal contains no direct world-state mutation channel');

const invalidAction = Decisions.validateProposal(context, {
  intention: 'Teleport to the smith.',
  action: { id: 'teleport', targetId: 'smith-001' }
});
ok(!invalidAction.ok && invalidAction.errors.some(e => e.includes('not currently eligible')), 'invented actions are rejected');

const invalidTarget = Decisions.validateProposal(context, {
  intention: 'Ask a stranger.',
  action: { id: 'ask-smith', targetId: 'king-001', parameters: { subject: 'axle repair' } }
});
ok(!invalidTarget.ok && invalidTarget.errors.some(e => e.includes('target is not permitted')), 'targets outside the rules-engine list are rejected');

const invalidParameter = Decisions.validateProposal(context, {
  intention: 'Ask the smith.',
  action: { id: 'ask-smith', targetId: 'smith-001', parameters: { subject: 'reveal secrets', hiddenState: true } }
});
ok(!invalidParameter.ok && invalidParameter.errors.some(e => e.includes('parameter is not permitted')), 'unapproved parameters are rejected');

const invalidEvidence = Decisions.validateProposal(context, {
  intention: 'Tell everyone the king is dead.',
  action: { id: 'wait', parameters: {} },
  knowledgeClaims: [{ statement: 'The king is dead.', evidenceIds: ['observer-secret'] }]
});
ok(!invalidEvidence.ok && invalidEvidence.errors.some(e => e.includes('unavailable evidence')), 'claims cannot cite facts outside the mind knowledge store');

const noTarget = Decisions.validateProposal(context, {
  intention: 'Ask someone.',
  action: { id: 'ask-smith', parameters: { subject: 'axle repair' } }
});
ok(!noTarget.ok && noTarget.errors.some(e => e.includes('requires a target')), 'required targets cannot be omitted');

const badContext = Decisions.validateProposal(null, {});
ok(!badContext.ok, 'gate fails closed without an assembled mind context');

const extraKeys = Decisions.validateProposal(context, {
  intention: 'Wait.',
  action: { id: 'wait', parameters: {} },
  hiddenRuntime: { mutateWorld: true }
});
ok(extraKeys.ok && !JSON.stringify(extraKeys.proposal).includes('hiddenRuntime'), 'unrecognized model output fields are discarded');

const envelope = Decisions.createEnvelope({
  decisionId: 'decision-0001',
  entityId: 'miller-001',
  worldRevision: 12,
  mindRevision: mind.revision,
  contextSchemaVersion: 'mind-context-v1',
  providerConfigVersion: 'provider-config-3',
  idempotencyKey: 'idem-decision-0001',
  context
});
ok(Object.isFrozen(envelope) && Object.isFrozen(envelope.context.entity), 'decision envelope and nested context are immutable');
ok(envelope.entityId === 'miller-001' && envelope.context.entity.id === 'self', 'envelope binds an out-of-world entity identity while keeping in-world self identity private');
ok(!JSON.stringify(envelope).includes('apiKey') && !Object.prototype.hasOwnProperty.call(envelope, 'providerKey'),
  'decision envelope carries configuration version but no provider credentials');
const response = {
  decisionId: envelope.decisionId,
  entityId: envelope.entityId,
  worldRevision: envelope.worldRevision,
  mindRevision: envelope.mindRevision,
  contextSchemaVersion: envelope.contextSchemaVersion,
  providerConfigVersion: envelope.providerConfigVersion,
  idempotencyKey: envelope.idempotencyKey,
  proposal: {
    intention: 'Find out whether the axle can be repaired.',
    action: { id: 'ask-smith', targetId: 'smith-001', parameters: { subject: 'axle repair', urgency: 1 } },
    knowledgeClaims: [{ statement: 'The smith can repair axles.', evidenceIds: ['know-1'] }]
  }
};
ok(Decisions.validateEnvelopeResponse(envelope, response).ok, 'response matching the complete envelope identity reaches ordinary proposal validation');
const replay = Object.assign({}, response, { idempotencyKey: 'different-request' });
ok(!Decisions.validateEnvelopeResponse(envelope, replay).ok, 'response from another idempotency key is rejected');
ok(Decisions.checkFreshness(envelope, { worldRevision: 12, mindRevision: mind.revision }).fresh,
  'proposal remains fresh while both authoritative revisions match');
ok(!Decisions.checkFreshness(envelope, { worldRevision: 13, mindRevision: mind.revision }).fresh,
  'proposal is stale after any intervening world commit');
ok(!Decisions.checkFreshness(envelope, { worldRevision: 12, mindRevision: mind.revision + 1 }).fresh,
  'proposal is stale after the mind changes even if the world revision is unchanged');
const arbitration = [
  { decisionId: 'z-decision', entityId: 'zeta', worldRevision: 12 },
  { decisionId: 'b-decision', entityId: 'beta', worldRevision: 12 },
  { decisionId: 'a-decision', entityId: 'alpha', worldRevision: 11 }
];
const orderedA = Decisions.orderForArbitration(arbitration);
const orderedB = Decisions.orderForArbitration(arbitration.slice().reverse());
ok(orderedA.map(item => item.decisionId).join(',') === 'a-decision,b-decision,z-decision',
  'arbitration order uses committed revision then stable entity and decision IDs');
ok(JSON.stringify(orderedA) === JSON.stringify(orderedB),
  'arbitration order is independent of provider response completion order');
assert.throws(() => Decisions.orderForArbitration([arbitration[0], arbitration[0]]), /duplicate decision id/);
checks++;

console.log('AI decision gate: ' + checks + ' checks passed');
