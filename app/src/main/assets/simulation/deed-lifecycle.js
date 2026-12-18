/* Deterministic Deed lifecycle state machine.
   This module governs lifecycle records only; world effects remain owned by
   the runtime transaction coordinator and are never applied here. */
(function (root) {
  'use strict';
  const clone = value => value == null ? value : JSON.parse(JSON.stringify(value));
  const text = (value, label) => {
    if (typeof value !== 'string' || !value.trim()) throw new Error(label + ' is required');
    return value.trim();
  };
  const time = (value, label) => {
    if (!Number.isSafeInteger(value) || value < 0) throw new Error(label + ' must be a non-negative integer world timestamp');
    return value;
  };
  const TERMINAL = new Set(['completed', 'cancelled', 'failed']);
  function create(input) {
    const deedId = text(input && input.deedId, 'Deed ID');
    const executionId = text(input && input.executionId, 'execution ID');
    const authorization = input && input.authorization;
    if (!authorization || authorization.authorized !== true || authorization.deedId !== deedId) {
      throw new Error('exact resolver authorization for this Deed is required');
    }
    const contract = authorization.contract;
    if (!contract || !contract.duration || !contract.interruption) throw new Error('authorized execution contract is incomplete');
    return {
      schemaVersion: 1, executionId, deedId, status: 'ready',
      resolver: clone(authorization.resolver),
      contract: clone(contract),
      reservationIds: [],
      sourceReferences: contract.sourceReferences.slice(),
      failureModes: clone(contract.failureModes),
      minimumDurationMs: contract.duration.minimumMs,
      maximumDurationMs: contract.duration.maximumMs,
      interruptionPolicy: contract.interruption.policy,
      createdAtMs: time(input.createdAtMs, 'creation time'),
      startedAtMs: null, pausedAtMs: null, accumulatedPauseMs: 0,
      finishedAtMs: null, outcome: null, revision: 0
    };
  }
  function transition(current, command) {
    const state = clone(current);
    if (!state || state.schemaVersion !== 1 || !Number.isSafeInteger(state.revision)) throw new Error('valid Deed execution state is required');
    if (!command || command.expectedRevision !== state.revision) throw new Error('Deed execution revision conflict');
    const at = time(command.worldTimeMs, 'transition time');
    if (TERMINAL.has(state.status)) throw new Error('terminal Deed execution cannot transition');
    if (state.status === 'ready' && command.action === 'start') {
      state.status = 'running'; state.startedAtMs = at;
    } else if (state.status === 'running' && command.action === 'pause') {
      if (at < state.startedAtMs + state.accumulatedPauseMs) throw new Error('pause time precedes active execution');
      if (state.interruptionPolicy !== 'pause') throw new Error('contract does not permit pausing this Deed');
      state.status = 'paused'; state.pausedAtMs = at;
    } else if (state.status === 'paused' && command.action === 'resume') {
      if (at < state.pausedAtMs) throw new Error('resume time precedes pause time');
      state.accumulatedPauseMs += at - state.pausedAtMs;
      state.pausedAtMs = null; state.status = 'running';
    } else if (state.status === 'running' && command.action === 'complete') {
      if (at < state.startedAtMs + state.accumulatedPauseMs) throw new Error('completion time precedes active execution');
      const elapsed = at - state.startedAtMs - state.accumulatedPauseMs;
      if (elapsed < state.minimumDurationMs) throw new Error('Deed minimum duration has not elapsed');
      if (elapsed > state.maximumDurationMs) throw new Error('Deed maximum duration has been exceeded');
      state.status = 'completed'; state.finishedAtMs = at; state.outcome = 'completed';
    } else if ((state.status === 'ready' || state.status === 'running' || state.status === 'paused') && command.action === 'cancel') {
      state.status = 'cancelled'; state.finishedAtMs = at; state.outcome = 'cancelled';
    } else if ((state.status === 'ready' || state.status === 'running' || state.status === 'paused') && command.action === 'fail') {
      if (!Number.isSafeInteger(command.failureModeIndex) || command.failureModeIndex < 0 || command.failureModeIndex >= state.failureModes.length) throw new Error('failure mode must reference an explicitly declared contract entry');
      state.status = 'failed'; state.finishedAtMs = at; state.outcome = { failureModeIndex: command.failureModeIndex, declaredFailure: clone(state.failureModes[command.failureModeIndex]) };
    } else throw new Error('invalid Deed lifecycle transition: ' + state.status + ' -> ' + command.action);
    state.revision += 1;
    return state;
  }
  const API = { create, transition, isTerminal: status => TERMINAL.has(status) };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationDeedLifecycle = API;
})(typeof window !== 'undefined' ? window : this);
