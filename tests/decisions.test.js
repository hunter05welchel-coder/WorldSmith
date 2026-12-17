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

console.log('AI decision gate: ' + checks + ' checks passed');
