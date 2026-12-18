/* Unified Marrow runtime coordinator.
   All state-changing systems pass through this boundary.
   The app may load this module while Marrow remains in Stillness. */
(function (root) {
  'use strict';

  const Core = typeof module !== 'undefined' && module.exports ? require('./core.js') : root.WorldSimulationCore;
  const Minds = typeof module !== 'undefined' && module.exports ? require('./minds.js') : root.WorldSimulationMinds;
  const Decisions = typeof module !== 'undefined' && module.exports ? require('./decisions.js') : root.WorldSimulationDecisions;
  const Observer = typeof module !== 'undefined' && module.exports ? require('./observer.js') : root.WorldSimulationObserver;
  const Snapshots = typeof module !== 'undefined' && module.exports ? require('./snapshot.js') : root.WorldSimulationSnapshots;
  const Spatial = typeof module !== 'undefined' && module.exports ? require('./spatial-state.js') : root.WorldSimulationSpatialState;
  const ProcessResolvers = typeof module !== 'undefined' && module.exports ? require('./process-resolvers.js') : root.WorldSimulationProcessResolvers;
  const Readiness = typeof module !== 'undefined' && module.exports ? require('./readiness-evidence.js') : root.WorldSimulationReadiness;
  const Awakening = typeof module !== 'undefined' && module.exports ? require('./awakening.js') : root.WorldSimulationAwakening;
  const DecisionLedger = typeof module !== 'undefined' && module.exports ? require('./decision-ledger.js') : root.WorldSimulationDecisionLedger;
  const ResourceLedger = typeof module !== 'undefined' && module.exports ? require('./resource-ledger.js') : root.WorldSimulationResourceLedger;
  const DeedContracts = typeof module !== 'undefined' && module.exports ? require('./deed-contracts.js') : root.WorldSimulationDeedContracts;
  const DeedLifecycle = typeof module !== 'undefined' && module.exports ? require('./deed-lifecycle.js') : root.WorldSimulationDeedLifecycle;

  const REQUIRED = Readiness.REQUIRED.slice();

  function clone(value) { return value == null ? value : JSON.parse(JSON.stringify(value)); }
  function id(value, label) {
    if (typeof value !== 'string' || !value.trim()) throw new Error((label || 'id') + ' must be a non-empty string');
    return value;
  }
  function record(value, label) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error((label || 'record') + ' must be an object');
    return value;
  }
  function integer(value, label) {
    if (!Number.isSafeInteger(value) || value < 0) throw new Error((label || 'value') + ' must be a non-negative safe integer');
    return value;
  }
  function makeJournal(worldId, events) {
    const journal = Core.createEventJournal(worldId);
    (events || []).forEach((event, index) => {
      const created = journal.append(event);
      if (event.id && event.id !== created.id) throw new Error('journal identity mismatch at event ' + index);
      if (event.sequence != null && event.sequence !== created.sequence) throw new Error('journal sequence mismatch at event ' + index);
    });
    return journal;
  }
  function makeScheduler(processes) {
    const scheduler = Core.createScheduler();
    (processes || []).slice().sort((a, b) => (a.sequence || 0) - (b.sequence || 0)).forEach(job => scheduler.schedule(job));
    return scheduler;
  }
  function validateEvent(event, worldTimeMs, registry, journal) {
    record(event, 'event');
    id(event.type, 'event type');
    if (event.worldTimeMs !== worldTimeMs) throw new Error('transaction event must use the committed world time');
    ['actorIds', 'targetIds'].forEach(key => {
      const values = event[key] == null ? [] : event[key];
      if (!Array.isArray(values)) throw new Error(key + ' must be an array');
      values.forEach(entityId => {
        id(entityId, key + ' entity id');
        if (entityId !== Observer.OBSERVER_ID && !registry.get(entityId)) throw new Error('event references unknown entity: ' + entityId);
      });
    });
    const causes = event.causeIds == null ? [] : event.causeIds;
    if (!Array.isArray(causes)) throw new Error('causeIds must be an array');
    causes.forEach(eventId => {
      id(eventId, 'cause event id');
      if (!journal.has(eventId)) throw new Error('event references unknown cause: ' + eventId);
    });
    if (event.location != null && typeof event.location !== 'object') throw new Error('event location must be structured');
    if (event.payload != null) record(event.payload, 'event payload');
  }

  function createRuntime(initialSnapshot, options) {
    if (!Core || !Minds || !Decisions || !Observer || !Snapshots || !Spatial || !ProcessResolvers || !Readiness || !Awakening || !DecisionLedger || !ResourceLedger || !DeedContracts || !DeedLifecycle) throw new Error('all simulation modules must be loaded before creating the runtime');
    const input = clone(record(initialSnapshot, 'initial snapshot'));
    const valid = Snapshots.validateSnapshot(input);
    if (!valid.ok) throw new Error('invalid initial snapshot: ' + valid.errors.join('; '));
    if (input.activationState !== 'stillness' && input.activationState !== 'paused') throw new Error('runtime must be created from Stillness or a paused snapshot');
    if (input.activationState === 'stillness' && input.pendingSkip) throw new Error('Stillness cannot contain a pending time skip');
    const config = options || {};
    const worldId = id(input.worldId, 'world id');
    const clock = Core.createWorldClock(input.worldElapsedMs, input.worldFractionalMs);
    let registry = Core.createEntityRegistry(input.entities || []);
    let scheduler = makeScheduler(input.processes || []);
    const processResolverRegistry = config.processResolvers || ProcessResolvers.createRegistry([]);
    if (!ProcessResolvers.isRegistry(processResolverRegistry)) throw new Error('runtime processResolvers must be a registered deterministic resolver registry');
    if (!(typeof module !== 'undefined' && module.exports)) {
      scheduler.pending().forEach(job => { if (!processResolverRegistry.has(job.type)) throw new Error('saved process type has no registered resolver: ' + job.type); });
    }
    let journal = makeJournal(worldId, input.journal || []);
    let random = Core.createDeterministicRandom(input.randomState);
    let relationships = clone(input.relationships || []);
    let minds = new Map();
    (input.mindBibles || []).forEach(bible => {
      const validBible = Minds.createMindBible(bible);
      if (!registry.get(validBible.entityId)) throw new Error('Mind Bible has no entity: ' + validBible.entityId);
      if (minds.has(validBible.entityId)) throw new Error('duplicate Mind Bible: ' + validBible.entityId);
      minds.set(validBible.entityId, validBible);
    });
    const readiness = Object.create(null);
    REQUIRED.forEach(key => { readiness[key] = null; });
    if (input.activationState === 'paused') {
      const savedEvidence = input.activationEvidence;
      if (!savedEvidence || typeof savedEvidence !== 'object' || Array.isArray(savedEvidence)) throw new Error('paused snapshot is missing activation evidence');
      REQUIRED.forEach(key => {
        const verification = Readiness.validateEvidence(key, savedEvidence[key]);
        if (!verification.ok) throw new Error('paused snapshot has invalid activation evidence for ' + key + ': ' + verification.reason);
        readiness[key] = clone(savedEvidence[key]);
      });
    }
    let lifecycle = input.activationState === 'paused' ? 'paused' : 'stillness';
    let lastMonotonicMs = null;
    let transactionSequence = 1;
    let worldRevision = input.worldRevision == null ? 0 : integer(input.worldRevision, 'world revision');
    const pendingDecisionEnvelopes = new Map();
    const consumedDecisionIds = new Set();
    let decisionLedger = DecisionLedger.createLedger(input.decisionLedger);
    let resourceLedger = ResourceLedger.createLedger(input.resourceLedger);
    let deedExecutions = new Map();
    (input.deedExecutions || []).forEach(execution => {
      if (deedExecutions.has(execution.executionId)) throw new Error('duplicate saved Deed execution: ' + execution.executionId);
      deedExecutions.set(execution.executionId, clone(execution));
    });
    decisionLedger.entries.forEach(entry => {
      if (entry.status === 'pending') pendingDecisionEnvelopes.set(entry.envelope.decisionId, clone(entry.envelope));
      else consumedDecisionIds.add(entry.envelope.decisionId);
    });
    const saveStore = config.saveStore || null;
    let pendingSkip = input.pendingSkip == null ? null : clone(input.pendingSkip);
    let spatialState = input.spatialState == null
      ? Spatial.createState(worldId, input.canonRevision)
      : clone(input.spatialState);
    if (input.spatialState == null) {
      spatialState.worldTimeMs = clock.elapsedMs();
      spatialState.lastEventSequence = journal.lastSequence();
    } else {
      Spatial.validateState(spatialState);
      if (spatialState.worldId !== worldId || spatialState.canonRevision !== input.canonRevision ||
          spatialState.worldTimeMs !== clock.elapsedMs() || spatialState.lastEventSequence !== journal.lastSequence()) {
        throw new Error('saved spatial state does not match the world clock, canon revision, or journal cursor');
      }
    }

    function assertActive() { if (lifecycle !== 'active') throw new Error('the integrated Marrow world is not active'); }
    function buildSnapshot(overrides) {
      const staged = overrides || {};
      const frozenClock = clock.isActive() ? clock.checkpoint() : clock.snapshot();
      const snapshotJournal = staged.journal || journal;
      const snapshotSpatialState = clone(staged.spatialState || spatialState);
      snapshotSpatialState.worldTimeMs = frozenClock.elapsedMs;
      snapshotSpatialState.lastEventSequence = snapshotJournal.lastSequence();
      const snapshot = Snapshots.createSnapshot({
        worldId,
        worldRevision: staged.worldRevision == null ? worldRevision : staged.worldRevision,
        canonRevision: input.canonRevision,
        engineVersion: input.engineVersion,
        clock: frozenClock,
        randomState: random.snapshot(),
        lastEventSequence: snapshotJournal.lastSequence(),
        entities: staged.entities || registry.snapshot(),
        relationships: staged.relationships || relationships,
        processes: staged.processes || scheduler.pending(),
        journal: snapshotJournal.list(),
        mindBibles: staged.mindBibles || Array.from(minds.values()).map(clone),
        pendingSkip: clone(pendingSkip),
        decisionLedger: staged.decisionLedger || clone(decisionLedger),
        resourceLedger: staged.resourceLedger || clone(resourceLedger),
        deedExecutions: staged.deedExecutions || Array.from(deedExecutions.values()).map(clone),
        spatialState: snapshotSpatialState
      });
      snapshot.activationState = lifecycle === 'stillness' ? 'stillness' : 'paused';
      if (lifecycle !== 'stillness') snapshot.activationEvidence = clone(readiness);
      return snapshot;
    }
    function saveStagedCheckpoint(stage, worldTimeMs, fractionalMs, pendingSkipValue) {
      if (!saveStore) return null;
      const stagedSpatialState = clone(stage.stagedSpatialState);
      stagedSpatialState.worldTimeMs = worldTimeMs;
      stagedSpatialState.lastEventSequence = stage.stagedJournal.lastSequence();
      const checkpoint = Snapshots.createSnapshot({
        worldId,
        worldRevision: worldRevision + 1,
        canonRevision: input.canonRevision,
        engineVersion: input.engineVersion,
        clock: { elapsedMs: worldTimeMs, fractionalMs, running: false },
        randomState: stage.stagedRandom.snapshot(),
        lastEventSequence: stage.stagedJournal.lastSequence(),
        entities: stage.staged.snapshot(),
        relationships: stage.stagedRelationships,
        processes: stage.stagedScheduler.pending(),
        journal: stage.stagedJournal.list(),
        mindBibles: Array.from(stage.stagedMinds.values()).map(clone),
        pendingSkip: clone(pendingSkipValue),
        decisionLedger: clone(decisionLedger),
        resourceLedger: clone(resourceLedger),
        deedExecutions: Array.from(deedExecutions.values()).map(clone),
        spatialState: stagedSpatialState
      });
      checkpoint.activationState = 'paused';
      checkpoint.activationEvidence = clone(readiness);
      return Snapshots.saveSnapshot(saveStore, checkpoint);
    }

    function persistDecisionLedger(nextLedger) {
      const validated = DecisionLedger.createLedger(nextLedger);
      if (saveStore) {
        const previous = decisionLedger;
        decisionLedger = validated;
        try { Snapshots.saveSnapshot(saveStore, buildSnapshot()); }
        catch (error) { decisionLedger = previous; throw error; }
      } else decisionLedger = validated;
      return decisionLedger;
    }

    function stagedRegistry() { return Core.createEntityRegistry(registry.snapshot()); }

    function stageDueProcesses(startTimeMs, batchTargetWorldTimeMs, maxProcesses, selectedResolver, finalTargetWorldTimeMs) {
      const staged = stagedRegistry();
      const stagedJournal = makeJournal(worldId, journal.list());
      const stagedScheduler = makeScheduler(scheduler.pending());
      let stagedRandom = Core.createDeterministicRandom(random.snapshot());
      let stagedSpatialState = clone(spatialState);
      const stagedMinds = new Map(Array.from(minds.entries()).map(([key, value]) => [key, clone(value)]));
      const stagedRelationships = clone(relationships);
      const createdEntityIds = [];
      const processed = [];
      const emitted = [];
      const committedSpatialEvents = [];
      let lastProcessTimeMs = startTimeMs;

      while (processed.length < maxProcesses) {
        const next = stagedScheduler.takeDue(batchTargetWorldTimeMs, 1);
        if (!next.length) break;
        const job = next[0];
        const processTimeMs = Math.max(startTimeMs, job.dueAtMs);
        lastProcessTimeMs = processTimeMs;
        const entitySnapshot = staged.snapshot();
        const randomStart = stagedRandom.snapshot();
        const resolved = ProcessResolvers.resolve(selectedResolver, job, () => {
          const localEntities = Core.createEntityRegistry(entitySnapshot);
          const localRandom = Core.createDeterministicRandom(randomStart);
          return {
            context: {
              worldTimeMs: processTimeMs,
              scheduledTimeMs: job.dueAtMs,
              targetWorldTimeMs: finalTargetWorldTimeMs,
              entity: entityId => localEntities.get(entityId),
              entities: () => localEntities.list(),
              random: () => localRandom.next()
            },
            capture: () => ({ randomState: localRandom.snapshot() })
          };
        });
        stagedRandom = Core.createDeterministicRandom(resolved.state.randomState);
        const transaction = record(resolved.transaction, 'process transaction');
        const updates = transaction.updates == null ? [] : transaction.updates;
        const events = transaction.events == null ? [] : transaction.events;
        const schedules = transaction.schedule == null ? [] : transaction.schedule;
        const cancellations = transaction.cancel == null ? [] : transaction.cancel;
        const mindUpdates = transaction.mindUpdates == null ? [] : transaction.mindUpdates;
        const entityCreates = transaction.createEntities == null ? [] : transaction.createEntities;
        const mindCreates = transaction.createMinds == null ? [] : transaction.createMinds;
        const relationshipChanges = transaction.relationshipChanges == null ? [] : transaction.relationshipChanges;
        if (![updates, events, schedules, cancellations, mindUpdates, entityCreates, mindCreates, relationshipChanges].every(Array.isArray)) {
          throw new Error('process transaction fields must be arrays');
        }

        entityCreates.forEach(entityInput => {
          const entity = record(clone(entityInput), 'created entity');
          id(entity.id, 'created entity id');
          id(entity.type, 'created entity type');
          if (entity.stateKind !== 'simulation-generated') throw new Error('created entities must be marked simulation-generated');
          const provenance = record(entity.provenance, 'created entity provenance');
          if (provenance.processId !== job.id || provenance.processType !== job.type || provenance.worldTimeMs !== processTimeMs) {
            throw new Error('created entity provenance must identify its exact process and world time');
          }
          if (!Array.isArray(provenance.sourceReferences) || !provenance.sourceReferences.length ||
              provenance.sourceReferences.some(ref => typeof ref !== 'string' || !ref.trim())) {
            throw new Error('created entity provenance requires source references');
          }
          if (ProcessResolvers.isRegistry(selectedResolver)) {
            const descriptor = selectedResolver.descriptor(job.type);
            if (!descriptor || provenance.resolverVersion !== descriptor.version ||
                descriptor.sourceReferences.some(ref => !provenance.sourceReferences.includes(ref))) {
              throw new Error('created entity provenance does not match its registered resolver version and sources');
            }
          } else if (!(typeof module !== 'undefined' && module.exports)) {
            throw new Error('production entity creation requires a registered resolver descriptor');
          }
          staged.add(entity);
          createdEntityIds.push(entity.id);
        });

        updates.forEach(update => {
          record(update, 'entity update');
          const entityId = id(update.id, 'updated entity id');
          if (!staged.get(entityId)) throw new Error('cannot update unknown entity: ' + entityId);
          const changes = record(update.changes, 'entity changes');
          if (Object.prototype.hasOwnProperty.call(changes, 'id') || Object.prototype.hasOwnProperty.call(changes, 'type')) {
            throw new Error('entity identity and type are immutable');
          }
          staged.update(entityId, changes);
        });

        const committedEvents = [];
        events.forEach(event => {
          validateEvent(event, processTimeMs, staged, stagedJournal);
          const committed = stagedJournal.append(event);
          committedEvents.push(committed);
          emitted.push(clone(committed));
        });
        committedSpatialEvents.push.apply(committedSpatialEvents, committedEvents);


        if (relationshipChanges.length && !events.length) {
          throw new Error('relationship mutations require a causal event in the same process transaction');
        }
        relationshipChanges.forEach(change => {
          record(change, 'relationship change');
          const operation = id(change.operation, 'relationship operation');
          const relationshipId = id(change.id || (change.relationship && change.relationship.id), 'relationship id');
          const index = stagedRelationships.findIndex(item => item && item.id === relationshipId);
          if (operation === 'add') {
            if (index >= 0) throw new Error('cannot add duplicate relationship: ' + relationshipId);
            const relationship = record(clone(change.relationship), 'new relationship');
            id(relationship.id, 'relationship id');
            id(relationship.type, 'relationship type');
            if (!Array.isArray(relationship.participantIds) || !relationship.participantIds.length) {
              throw new Error('relationship participantIds must be a non-empty array');
            }
            const participants = new Set();
            relationship.participantIds.forEach(participantId => {
              id(participantId, 'relationship participant id');
              if (!staged.get(participantId)) throw new Error('relationship references unknown participant: ' + participantId);
              if (participants.has(participantId)) throw new Error('relationship contains duplicate participants');
              participants.add(participantId);
            });
            stagedRelationships.push(relationship);
          } else if (operation === 'update') {
            if (index < 0) throw new Error('cannot update unknown relationship: ' + relationshipId);
            const changes = record(change.changes, 'relationship changes');
            if (Object.prototype.hasOwnProperty.call(changes, 'id') || Object.prototype.hasOwnProperty.call(changes, 'type')) {
              throw new Error('relationship identity and type are immutable');
            }
            const next = Object.assign({}, stagedRelationships[index], clone(changes));
            if (!Array.isArray(next.participantIds) || !next.participantIds.length) throw new Error('relationship participantIds must be a non-empty array');
            const participants = new Set();
            next.participantIds.forEach(participantId => {
              id(participantId, 'relationship participant id');
              if (!staged.get(participantId)) throw new Error('relationship references unknown participant: ' + participantId);
              if (participants.has(participantId)) throw new Error('relationship contains duplicate participants');
              participants.add(participantId);
            });
            stagedRelationships[index] = next;
          } else if (operation === 'remove') {
            if (index < 0) throw new Error('cannot remove unknown relationship: ' + relationshipId);
            stagedRelationships.splice(index, 1);
          } else {
            throw new Error('unknown relationship operation: ' + operation);
          }
        });
        const cancelledProcessIds = new Set();
        cancellations.forEach(processId => {
          id(processId, 'cancelled process id');
          if (cancelledProcessIds.has(processId)) {
            throw new Error('process transaction cannot cancel the same process more than once: ' + processId);
          }
          cancelledProcessIds.add(processId);
          if (!stagedScheduler.cancel(processId)) {
            throw new Error('process transaction cannot cancel a process that is not pending: ' + processId);
          }
        });
        schedules.forEach(process => {
          record(process, 'scheduled process');
          if (process.dueAtMs <= processTimeMs) {
            throw new Error('a process created during a transaction must be scheduled strictly after its cause time');
          }
          if (!(typeof module !== 'undefined' && module.exports) && !processResolverRegistry.has(process.type)) {
            throw new Error('cannot schedule a process without a registered production resolver: ' + process.type);
          }
          stagedScheduler.schedule(process);
        });

        mindCreates.forEach(create => {
          record(create, 'mind creation');
          const entityId = id(create.entityId, 'created mind entity id');
          if (!createdEntityIds.includes(entityId) || !staged.get(entityId)) {
            throw new Error('new Mind Bibles must belong to an entity created in the same process transaction');
          }
          if (stagedMinds.has(entityId)) throw new Error('Mind Bible already exists for created entity: ' + entityId);
          const nextBible = Minds.createMindBible(create.bible);
          if (nextBible.entityId !== entityId || nextBible.revision !== 1) {
            throw new Error('new Mind Bible must retain entity identity and begin at revision one');
          }
          const createdEntity = staged.get(entityId);
          const expectedMode = ({
            person: 'mortal', being: 'being', creature: 'creature',
            leviathan: 'creature', 'distributed-mind': 'distributed-mind'
          })[createdEntity.type];
          const createdFields = Array.isArray(createdEntity.fields) ? createdEntity.fields : [];
          const createdLife = createdFields.find(field => field && field.label === 'Alive / dead / unknown');
          const createdIsLiving = createdEntity.active !== false && !(createdLife && /dead|unknown/i.test(createdLife.value));
          if (!expectedMode || !createdIsLiving || nextBible.cognitionMode !== expectedMode) {
            throw new Error('new Mind Bible cognition mode must match a canon-eligible living entity kind');
          }
          nextBible.memories.forEach(memory => {
            if (!stagedJournal.has(memory.eventId)) throw new Error('new mind memory references an event outside the staged transaction history: ' + memory.eventId);
          });
          nextBible.knowledge.forEach(item => {
            if (item.sourceEventId != null && !stagedJournal.has(item.sourceEventId)) {
              throw new Error('new mind knowledge references an event outside the staged transaction history: ' + item.sourceEventId);
            }
          });
          stagedMinds.set(entityId, nextBible);
        });
        createdEntityIds.forEach(entityId => {
          const entity = staged.get(entityId);
          const fields = Array.isArray(entity.fields) ? entity.fields : [];
          const life = fields.find(field => field && field.label === 'Alive / dead / unknown');
          const isLivingMind = entity.active !== false &&
            ['person', 'being', 'creature', 'leviathan', 'distributed-mind'].includes(entity.type) &&
            !(life && /dead|unknown/i.test(life.value));
          if (isLivingMind && !stagedMinds.has(entityId)) {
            throw new Error('created living mind entity requires a Mind Bible in the same transaction: ' + entityId);
          }
        });
        mindUpdates.forEach(update => {
          record(update, 'mind update');
          const entityId = id(update.entityId, 'mind update entity id');
          const current = stagedMinds.get(entityId);
          if (!current) throw new Error('cannot update a Mind Bible that does not exist: ' + entityId);
          const nextBible = Minds.createMindBible(update.bible);
          if (nextBible.entityId !== entityId) throw new Error('mind update cannot change entity identity');
          if (nextBible.revision <= current.revision) throw new Error('mind update revision must advance');
          nextBible.memories.forEach(memory => {
            if (!stagedJournal.has(memory.eventId)) throw new Error('mind memory references an event outside the staged transaction history: ' + memory.eventId);
          });
          nextBible.knowledge.forEach(item => {
            if (item.sourceEventId != null && !stagedJournal.has(item.sourceEventId)) {
              throw new Error('mind knowledge references an event outside the staged transaction history: ' + item.sourceEventId);
            }
          });
          stagedMinds.set(entityId, nextBible);
        });
        processed.push(job.id);
      }

      if (committedSpatialEvents.length) {
        stagedSpatialState = Spatial.applyCommittedEvents(stagedSpatialState, committedSpatialEvents);
      }
      return { staged, stagedJournal, stagedScheduler, stagedRandom, stagedSpatialState, stagedMinds, stagedRelationships, createdEntityIds, processed, emitted, lastProcessTimeMs };
    }


    function applyFirstAwakening() {
      if (!(typeof module !== 'undefined' && module.exports) && !saveStore) {
        throw new Error('first waking requires a durable save store before Marrow can be entered');
      }
      const currentBibles = Array.from(minds.values()).map(clone);
      const recovery = Awakening.recover(journal.list(), currentBibles, registry.snapshot());
      if (recovery && recovery.complete) return null;
      const prepared = recovery || Awakening.prepare({
        worldId,
        worldTimeMs: clock.elapsedMs(),
        nextEventSequence: journal.lastSequence() + 1,
        entities: registry.snapshot(),
        mindBibles: currentBibles
      });
      const stagedJournal = makeJournal(worldId, journal.list());
      let stagedEvent;
      if (recovery) {
        stagedEvent = recovery.event;
      } else {
        validateEvent(prepared.event, clock.elapsedMs(), registry, stagedJournal);
        stagedEvent = stagedJournal.append(prepared.event);
      }
      const stagedMinds = new Map(Array.from(minds.entries()).map(([key, value]) => [key, clone(value)]));
      prepared.transitions.forEach(transition => {
        const current = stagedMinds.get(transition.entityId);
        if ((!current && !transition.reconstructed) || (current && current.revision !== transition.priorRevision)) throw new Error('awakening mind revision changed during preparation or recovery');
        transition.nextBible.memories.forEach(memory => {
          if (!stagedJournal.has(memory.eventId)) throw new Error('awakening memory does not reference its committed opening event');
        });
        stagedMinds.set(transition.entityId, transition.nextBible);
      });
      const stagedSpatialState = recovery
        ? clone(spatialState)
        : Spatial.applyCommittedEvent(clone(spatialState), stagedEvent);
      stagedSpatialState.worldTimeMs = clock.elapsedMs();
      stagedSpatialState.lastEventSequence = stagedJournal.lastSequence();

      if (saveStore) {
        const checkpoint = Snapshots.createSnapshot({
          worldId,
          worldRevision: worldRevision + 1,
          canonRevision: input.canonRevision,
          engineVersion: input.engineVersion,
          clock: clock.snapshot(),
          randomState: random.snapshot(),
          lastEventSequence: stagedJournal.lastSequence(),
          entities: registry.snapshot(),
          relationships,
          processes: scheduler.pending(),
          journal: stagedJournal.list(),
          mindBibles: Array.from(stagedMinds.values()).map(clone),
          pendingSkip: clone(pendingSkip),
          resourceLedger: clone(resourceLedger),
          spatialState: clone(stagedSpatialState)
        });
        checkpoint.activationState = 'paused';
        checkpoint.activationEvidence = clone(readiness);
        Snapshots.saveSnapshot(saveStore, checkpoint);
      }

      journal = stagedJournal;
      minds = stagedMinds;
      spatialState = stagedSpatialState;
      worldRevision += 1;
      return clone(stagedEvent);
    }

    function commitStagedProcesses(stage, newWorldTimeMs) {
      // Every mutation was validated against isolated staged copies. Commit by swapping
      // complete state references, never by replaying individual mutations into live state.
      // This makes the commit boundary all-or-nothing even if a future subsystem adds
      // a mutation type whose application can fail.
      stage.stagedSpatialState.worldTimeMs = newWorldTimeMs;
      stage.stagedSpatialState.lastEventSequence = stage.stagedJournal.lastSequence();
      registry = stage.staged;
      journal = stage.stagedJournal;
      scheduler = stage.stagedScheduler;
      random = stage.stagedRandom;
      minds = stage.stagedMinds;
      relationships = stage.stagedRelationships;
      spatialState = stage.stagedSpatialState;
      worldRevision += 1;
    }

    return {
      worldId,
      lifecycle() { return lifecycle; },
      insideMarrow() { return lifecycle === 'active'; },
      readiness() {
        const audit = Readiness.audit();
        const verified = REQUIRED.filter(key => readiness[key] && Readiness.validateEvidence(key, readiness[key]).ok);
        const missing = REQUIRED.filter(key => !verified.includes(key));
        return { ready: missing.length === 0, missing, verified, evidence: clone(readiness), audit };
      },
      markReady(component, evidence) {
        if (lifecycle !== 'stillness') throw new Error('readiness evidence can only change in Stillness');
        if (!REQUIRED.includes(component)) throw new Error('unknown readiness component: ' + component);
        const verification = Readiness.validateEvidence(component, evidence);
        if (!verification.ok) throw new Error('readiness evidence failed verification for ' + component + ': ' + verification.reason);
        readiness[component] = clone(evidence);
        return this.readiness();
      },
      clearReadiness(component) {
        if (lifecycle !== 'stillness') throw new Error('readiness evidence can only change in Stillness');
        if (!REQUIRED.includes(component)) throw new Error('unknown readiness component: ' + component);
        readiness[component] = null;
        return this.readiness();
      },
      activate(approval, monotonicMs) {
        if (lifecycle !== 'stillness') throw new Error('only a world in Stillness can be approved for activation');
        if (approval !== true) throw new Error('explicit activation approval is required');
        const status = this.readiness();
        if (!status.ready) throw new Error('activation gate is closed: ' + status.missing.join(', '));
        if (monotonicMs != null && (typeof monotonicMs !== 'number' || !Number.isFinite(monotonicMs) || monotonicMs < 0)) {
          throw new Error('activation timestamp must be finite monotonic and non-negative');
        }
        // Approval opens the gate; it does not start time. The Observer must enter Marrow.
        lifecycle = 'paused';
        return { lifecycle, worldTimeMs: clock.elapsedMs(), insideMarrow: false };
      },
      enterMarrow(monotonicMs) {
        if (lifecycle !== 'paused') throw new Error('Marrow can only be entered after activation approval or from a saved pause');
        if (pendingSkip) throw new Error('finish the pending time skip before entering Marrow');
        if (!this.readiness().ready) throw new Error('Marrow cannot be entered without complete activation evidence');
        if (typeof monotonicMs !== 'number' || !Number.isFinite(monotonicMs) || monotonicMs < 0) {
          throw new Error('map entry requires a finite non-negative monotonic timestamp');
        }
        applyFirstAwakening();
        clock.resume(monotonicMs);
        lastMonotonicMs = monotonicMs;
        lifecycle = 'active';
        return { lifecycle, worldTimeMs: clock.elapsedMs(), insideMarrow: true };
      },
      leaveMarrow(monotonicMs, resolver) {
        assertActive();
        if (typeof monotonicMs !== 'number' || !Number.isFinite(monotonicMs) || monotonicMs < lastMonotonicMs) {
          throw new Error('map exit requires a finite monotonic timestamp that does not move backwards');
        }
        const selectedResolver = resolver || processResolverRegistry;
        let targetTime = clock.projectedElapsedMs(monotonicMs);
        while (scheduler.pending().some(job => job.dueAtMs <= targetTime)) {
          if (!ProcessResolvers.canResolve(selectedResolver)) {
            throw new Error('cannot suspend Marrow while due deterministic processes lack registered resolvers');
          }
          const stage = stageDueProcesses(clock.elapsedMs(), targetTime, 1000, selectedResolver, targetTime);
          if (!stage.processed.length) throw new Error('map exit could not drain the due process queue');
          const dueRemaining = stage.stagedScheduler.pending().some(job => job.dueAtMs <= targetTime);
          const nextWorldTime = dueRemaining ? stage.lastProcessTimeMs : targetTime;
          const preview = clock.previewAdvanceToBounded(monotonicMs, nextWorldTime);
          if (stage.processed.length) {
            saveStagedCheckpoint(stage, preview.elapsedMs, preview.fractionalMs, pendingSkip);
          }
          const bounded = clock.advanceToBounded(monotonicMs, nextWorldTime);
          if (bounded.elapsedMs !== preview.elapsedMs || bounded.monotonicMs !== preview.monotonicMs ||
              bounded.fractionalMs !== preview.fractionalMs) {
            throw new Error('bounded clock changed between transaction preview and commit');
          }
          commitStagedProcesses(stage, bounded.elapsedMs);
          lastMonotonicMs = bounded.monotonicMs;
          targetTime = clock.projectedElapsedMs(monotonicMs);
        }
        const timeBeforeSuspend = clock.elapsedMs();
        clock.suspend(monotonicMs);
        if (clock.elapsedMs() !== timeBeforeSuspend) worldRevision += 1;
        lastMonotonicMs = null;
        lifecycle = 'paused';
        const checkpoint = saveStore ? Snapshots.saveSnapshot(saveStore, buildSnapshot()) : null;
        return { lifecycle, worldTimeMs: clock.elapsedMs(), insideMarrow: false, checkpoint };
      },
      // Compatibility aliases retain the map-presence semantics. Neither is a generic app pause.
      pause(monotonicMs) { return this.leaveMarrow(monotonicMs); },
      resume(monotonicMs) { return this.enterMarrow(monotonicMs); },
      schedule(job) {
        assertActive();
        if (!(typeof module !== 'undefined' && module.exports) && !processResolverRegistry.has(job && job.type)) {
          throw new Error('cannot schedule a process without a registered production resolver: ' + (job && job.type));
        }
        if (job.dueAtMs < clock.elapsedMs()) throw new Error('new process cannot be scheduled in the past');
        const scheduled = scheduler.schedule(job);
        worldRevision += 1;
        return scheduled;
      },
      advance(monotonicMs, resolver, limit) {
        assertActive();
        const selectedResolver = resolver || processResolverRegistry;
        if (!ProcessResolvers.canResolve(selectedResolver)) throw new Error('a registered deterministic process resolver is required');
        if (typeof monotonicMs !== 'number' || !Number.isFinite(monotonicMs) || monotonicMs < lastMonotonicMs) {
          throw new Error('monotonic time is invalid or moved backwards');
        }
        const targetTime = clock.projectedElapsedMs(monotonicMs);
        const max = limit == null ? 1000 : integer(limit, 'process limit');
        if (max < 1) throw new Error('process limit must be a positive integer');
        const stage = stageDueProcesses(clock.elapsedMs(), targetTime, max, selectedResolver, targetTime);
        const dueRemaining = stage.stagedScheduler.pending().some(job => job.dueAtMs <= targetTime);
        const newTime = dueRemaining ? stage.lastProcessTimeMs : targetTime;
        const preview = clock.previewAdvanceToBounded(monotonicMs, newTime);
        const checkpoint = stage.processed.length
          ? saveStagedCheckpoint(stage, preview.elapsedMs, preview.fractionalMs, pendingSkip)
          : null;
        const bounded = clock.advanceToBounded(monotonicMs, newTime);
        if (bounded.elapsedMs !== preview.elapsedMs || bounded.monotonicMs !== preview.monotonicMs ||
            bounded.fractionalMs !== preview.fractionalMs) {
          throw new Error('bounded clock changed between transaction preview and commit');
        }
        commitStagedProcesses(stage, bounded.elapsedMs);
        lastMonotonicMs = bounded.monotonicMs;
        return {
          worldTimeMs: bounded.elapsedMs,
          targetWorldTimeMs: targetTime,
          processed: stage.processed,
          events: stage.emitted,
          transactionCount: stage.processed.length,
          pendingDueCount: scheduler.pending().filter(job => job.dueAtMs <= targetTime).length,
          checkpoint
        };
      },
      pendingSkip() { return clone(pendingSkip); },
      beginSkip(targetWorldTimeMs) {
        if (lifecycle !== 'paused') throw new Error('a time skip can only begin while Marrow is suspended');
        if (!saveStore) throw new Error('a durable save store is required for time skips');
        targetWorldTimeMs = integer(targetWorldTimeMs, 'skip target');
        const startTimeMs = clock.elapsedMs();
        if (targetWorldTimeMs < startTimeMs) throw new Error('skip target cannot move world time backwards');
        if (pendingSkip) {
          if (pendingSkip.targetWorldTimeMs !== targetWorldTimeMs) throw new Error('a different time skip is already in progress');
          return { complete: false, pendingSkip: clone(pendingSkip) };
        }
        const workDueNow = scheduler.pending().some(job => job.dueAtMs <= targetWorldTimeMs);
        if (targetWorldTimeMs === startTimeMs && !workDueNow) return { complete: true, worldTimeMs: startTimeMs, pendingSkip: null };
        pendingSkip = { targetWorldTimeMs, startedAtMs: startTimeMs, processedCount: 0, batchCount: 0 };
        try {
          const checkpoint = Snapshots.saveSnapshot(saveStore, buildSnapshot());
          return { complete: false, pendingSkip: clone(pendingSkip), checkpoint };
        } catch (error) {
          pendingSkip = null;
          throw error;
        }
      },
      advanceSkipBatch(resolver, limit, throughWorldTimeMs) {
        if (lifecycle !== 'paused') throw new Error('a time skip can only advance while Marrow is suspended');
        if (!pendingSkip) throw new Error('there is no pending time skip to advance');
        const selectedResolver = resolver || processResolverRegistry;
        if (!ProcessResolvers.canResolve(selectedResolver)) throw new Error('a registered deterministic process resolver is required');
        const max = limit == null ? 1000 : integer(limit, 'skip process limit');
        if (max < 1) throw new Error('skip process limit must be a positive integer');
        if (!saveStore) throw new Error('a durable save store is required for time skips');

        const startTimeMs = clock.elapsedMs();
        const targetWorldTimeMs = pendingSkip.targetWorldTimeMs;
        const skipStartedAtMs = pendingSkip.startedAtMs;
        const batchTargetWorldTimeMs = throughWorldTimeMs == null
          ? targetWorldTimeMs
          : Math.min(targetWorldTimeMs, integer(throughWorldTimeMs, 'skip batch target'));
        if (batchTargetWorldTimeMs < startTimeMs) throw new Error('skip batch target cannot move world time backwards');

        const stage = stageDueProcesses(startTimeMs, batchTargetWorldTimeMs, max, selectedResolver, targetWorldTimeMs);
        const dueRemaining = stage.stagedScheduler.pending().some(job => job.dueAtMs <= targetWorldTimeMs);
        const blockedInsideBatch = stage.stagedScheduler.pending().some(job => job.dueAtMs <= batchTargetWorldTimeMs);
        const newWorldTimeMs = blockedInsideBatch ? stage.lastProcessTimeMs : batchTargetWorldTimeMs;
        const complete = !dueRemaining && batchTargetWorldTimeMs >= targetWorldTimeMs;
        const nextPendingSkip = !complete ? Object.assign({}, pendingSkip, {
          processedCount: pendingSkip.processedCount + stage.processed.length,
          batchCount: pendingSkip.batchCount + 1
        }) : null;

        const stagedSpatial = clone(stage.stagedSpatialState);
        stagedSpatial.worldTimeMs = newWorldTimeMs;
        stagedSpatial.lastEventSequence = stage.stagedJournal.lastSequence();
        const frozenClock = clock.snapshot();
        const checkpointSnapshot = Snapshots.createSnapshot({
          worldId,
          worldRevision: worldRevision + 1,
          canonRevision: input.canonRevision,
          engineVersion: input.engineVersion,
          clock: { elapsedMs: newWorldTimeMs, fractionalMs: frozenClock.fractionalMs, running: false },
          randomState: stage.stagedRandom.snapshot(),
          lastEventSequence: stage.stagedJournal.lastSequence(),
          entities: stage.staged.snapshot(),
          relationships: stage.stagedRelationships,
          processes: stage.stagedScheduler.pending(),
          journal: stage.stagedJournal.list(),
          mindBibles: Array.from(stage.stagedMinds.values()).map(clone),
          pendingSkip: clone(nextPendingSkip),
          resourceLedger: clone(resourceLedger),
          deedExecutions: Array.from(deedExecutions.values()).map(clone),
          spatialState: stagedSpatial
        });
        checkpointSnapshot.activationState = 'paused';
        checkpointSnapshot.activationEvidence = clone(readiness);
        const checkpoint = Snapshots.saveSnapshot(saveStore, checkpointSnapshot);

        commitStagedProcesses(stage, newWorldTimeMs);
        clock.advanceSkip(newWorldTimeMs - startTimeMs);
        pendingSkip = nextPendingSkip;
        return {
          worldTimeMs: clock.elapsedMs(),
          targetWorldTimeMs,
          batchTargetWorldTimeMs,
          progress: complete || targetWorldTimeMs === skipStartedAtMs ? 1 : Math.max(0, Math.min(1, (clock.elapsedMs() - skipStartedAtMs) / (targetWorldTimeMs - skipStartedAtMs))),
          complete,
          pendingSkip: clone(pendingSkip),
          processed: stage.processed,
          events: stage.emitted,
          transactionCount: stage.processed.length,
          checkpoint
        };
      },
      skipTo(targetWorldTimeMs, resolver, limit) {
        if (!ProcessResolvers.canResolve(resolver || processResolverRegistry)) throw new Error('a registered deterministic process resolver is required');
        if (!pendingSkip) {
          const started = this.beginSkip(targetWorldTimeMs);
          if (started.complete) return { worldTimeMs: started.worldTimeMs, targetWorldTimeMs, complete: true, pendingSkip: null, processed: [], events: [], transactionCount: 0 };
        } else if (pendingSkip.targetWorldTimeMs !== targetWorldTimeMs) {
          throw new Error('a different time skip is already in progress');
        }
        return this.advanceSkipBatch(resolver, limit);
      },
      addMindBible(inputBible) {
        if (lifecycle !== 'stillness') throw new Error('new Mind Bibles can only be created in Stillness before activation');
        const bible = Minds.createMindBible(inputBible);
        const entity = registry.get(bible.entityId);
        if (!entity) throw new Error('Mind Bible has no matching entity');
        if (!(typeof module !== 'undefined' && module.exports)) {
          const expectedMode = ({
            person: 'mortal', being: 'being', creature: 'creature',
            leviathan: 'creature', 'distributed-mind': 'distributed-mind'
          })[entity.type];
          const fields = Array.isArray(entity.fields) ? entity.fields : [];
          const life = fields.find(field => field && field.label === 'Alive / dead / unknown');
          const isLiving = entity.active !== false && !(life && /dead|unknown/i.test(life.value));
          if (!expectedMode || bible.cognitionMode !== expectedMode || !isLiving) {
            throw new Error('Mind Bibles may only be assigned to canon-eligible living minds with matching cognition');
          }
        }
        if (minds.has(bible.entityId)) throw new Error('Mind Bible already exists');
        minds.set(bible.entityId, bible);
        worldRevision += 1;
        readiness.minds = null;
        return clone(bible);
      },
      mindContext(entityId, situation) {
        const bible = minds.get(id(entityId, 'entity id'));
        if (!bible) throw new Error('entity has no Mind Bible');
        return Minds.buildContext(bible, situation);
      },
      createDecisionEnvelope(entityId, situation, metadata) {
        assertActive();
        const actualEntityId = id(entityId, 'entity id');
        const bible = minds.get(actualEntityId);
        if (!bible) throw new Error('entity has no Mind Bible');
        const details = record(metadata, 'decision envelope metadata');
        const decisionId = id(details.decisionId, 'decision id');
        if (pendingDecisionEnvelopes.has(decisionId) || consumedDecisionIds.has(decisionId)) {
          throw new Error('decision id has already been issued or consumed: ' + decisionId);
        }
        const envelope = Decisions.createEnvelope(Object.assign({}, details, {
          entityId: actualEntityId,
          worldRevision,
          mindRevision: bible.revision,
          context: this.mindContext(actualEntityId, situation)
        }));
        const nextLedger = DecisionLedger.issue(decisionLedger, envelope);
        persistDecisionLedger(nextLedger);
        pendingDecisionEnvelopes.set(decisionId, envelope);
        return envelope;
      },
      acceptDecisionResponse(envelope, response) {
        if (lifecycle !== 'active') return { ok: false, stale: true, reason: 'world is not active' };
        const decisionId = id(envelope && envelope.decisionId, 'decision envelope decision id');
        const pendingEnvelope = pendingDecisionEnvelopes.get(decisionId);
        if (!pendingEnvelope) return { ok: false, stale: true, reason: 'decision is unknown, expired, or already consumed' };
        const actualEntityId = id(envelope && envelope.entityId, 'decision envelope entity id');
        const bible = minds.get(actualEntityId);
        if (!bible) return { ok: false, stale: true, reason: 'decision mind no longer exists' };
        const freshness = Decisions.checkFreshness(envelope, { worldRevision, mindRevision: bible.revision });
        if (!freshness.fresh) {
          persistDecisionLedger(DecisionLedger.expire(decisionLedger, decisionId));
          pendingDecisionEnvelopes.delete(decisionId);
          consumedDecisionIds.add(decisionId);
          return { ok: false, stale: true, reason: freshness.reason };
        }
        if (JSON.stringify(pendingEnvelope) !== JSON.stringify(envelope)) return { ok: false, stale: false, errors: ['response envelope does not match the durably issued decision'] };
        const validation = Decisions.validateEnvelopeResponse(envelope, response);
        if (!validation.ok) return { ok: false, stale: false, errors: validation.errors };
        const contextProposal = clone(validation.proposal);
        validation.proposal.entityId = actualEntityId;
        if (validation.proposal.action.targetId === 'self') validation.proposal.action.targetId = actualEntityId;
        const settledLedger = DecisionLedger.settle(decisionLedger, decisionId, 'accepted', {
          decisionId, entityId: actualEntityId,
          worldRevision: envelope.worldRevision, mindRevision: envelope.mindRevision,
          contextSchemaVersion: envelope.contextSchemaVersion,
          providerConfigVersion: envelope.providerConfigVersion,
          idempotencyKey: envelope.idempotencyKey,
          proposal: contextProposal
        });
        persistDecisionLedger(settledLedger);
        pendingDecisionEnvelopes.delete(decisionId);
        consumedDecisionIds.add(decisionId);
        return { ok: true, stale: false, proposal: validation.proposal };
      },
      applyResourceTransaction(command) {
        assertActive();
        if (!saveStore) throw new Error('a durable save store is required before changing resource balances');
        const stagedResult = ResourceLedger.transact(resourceLedger, command);
        if (stagedResult.replayed) return { ok: true, replayed: true, result: clone(stagedResult.result), revision: stagedResult.ledger.revision };
        const now = clock.elapsedMs();
        const stagedJournal = makeJournal(worldId, journal.list());
        const event = {
          type: 'resource-transaction-committed',
          worldTimeMs: now,
          actorIds: [],
          targetIds: [],
          payload: { transactionId: command.transactionId, action: command.action, ledgerRevision: stagedResult.ledger.revision, result: clone(stagedResult.result) }
        };
        validateEvent(event, now, registry, stagedJournal);
        const committedEvent = stagedJournal.append(event);
        const nextWorldRevision = worldRevision + 1;
        const stagedSpatialState = clone(spatialState);
        stagedSpatialState.worldTimeMs = now;
        stagedSpatialState.lastEventSequence = stagedJournal.lastSequence();
        const stagedSnapshot = buildSnapshot({
          worldRevision: nextWorldRevision,
          journal: stagedJournal,
          resourceLedger: stagedResult.ledger,
          spatialState: stagedSpatialState
        });
        Snapshots.saveSnapshot(saveStore, stagedSnapshot);
        resourceLedger = stagedResult.ledger;
        journal = stagedJournal;
        spatialState = stagedSpatialState;
        worldRevision = nextWorldRevision;
        return { ok: true, replayed: false, result: clone(stagedResult.result), event: clone(committedEvent), revision: resourceLedger.revision };
      },
      resourceLedger() { return clone(resourceLedger); },
      registerDeedExecution(deed, contract, executionId) {
        assertActive();
        if (!saveStore) throw new Error('a durable save store is required before registering a Deed execution');
        const actualId = id(executionId, 'execution ID');
        if (deedExecutions.has(actualId)) throw new Error('Deed execution ID already exists: ' + actualId);
        const authorization = DeedContracts.authorize(deed, contract, processResolverRegistry);
        if (!authorization.authorized) return { ok: false, status: 'blocked', issues: authorization.issues };
        const execution = DeedLifecycle.create({
          deedId: deed.id, executionId: actualId, authorization,
          createdAtMs: clock.elapsedMs()
        });
        const stagedExecutions = new Map(deedExecutions);
        stagedExecutions.set(actualId, execution);
        const stagedJournal = makeJournal(worldId, journal.list());
        const event = {
          type: 'deed-execution-registered', worldTimeMs: clock.elapsedMs(),
          actorIds: [], targetIds: [],
          payload: { executionId: actualId, deedId: deed.id, resolver: clone(execution.resolver), sourceReferences: clone(execution.sourceReferences) }
        };
        validateEvent(event, clock.elapsedMs(), registry, stagedJournal);
        const committedEvent = stagedJournal.append(event);
        const nextWorldRevision = worldRevision + 1;
        const stagedSpatialState = clone(spatialState);
        stagedSpatialState.lastEventSequence = stagedJournal.lastSequence();
        const stagedSnapshot = buildSnapshot({
          worldRevision: nextWorldRevision, journal: stagedJournal,
          deedExecutions: Array.from(stagedExecutions.values()).map(clone),
          spatialState: stagedSpatialState
        });
        Snapshots.saveSnapshot(saveStore, stagedSnapshot);
        deedExecutions = stagedExecutions;
        journal = stagedJournal;
        spatialState = stagedSpatialState;
        worldRevision = nextWorldRevision;
        return { ok: true, execution: clone(execution), event: clone(committedEvent) };
      },
      transitionDeedExecution(executionId, command) {
        assertActive();
        if (!saveStore) throw new Error('a durable save store is required before changing a Deed execution');
        const actualId = id(executionId, 'execution ID');
        const current = deedExecutions.get(actualId);
        if (!current) throw new Error('unknown Deed execution: ' + actualId);
        const action = command && command.action;
        if (action === 'complete') {
          throw new Error('Deed completion remains blocked until resolver-produced world effects are mapped and validated against the declared contract effects in the same transaction');
        }
        const next = DeedLifecycle.transition(current, Object.assign({}, command, {
          worldTimeMs: command.worldTimeMs == null ? clock.elapsedMs() : command.worldTimeMs
        }));
        let stagedResourceLedger = clone(resourceLedger);
        const resourceCommands = [];
        if (action === 'start') {
          current.contract.resourceReservations.forEach((reservation, index) => {
            const matches = stagedResourceLedger.accounts.filter(account =>
              account.owner === reservation.payer && account.resource === reservation.resource &&
              account.unit === reservation.unit);
            if (matches.length !== 1) {
              throw new Error('Deed resource reservation requires exactly one existing, explicitly sourced account for payer/resource/unit: ' +
                reservation.payer + '/' + reservation.resource + '/' + reservation.unit);
            }
            resourceCommands.push({
              transactionId: actualId + ':reserve:' + index,
              expectedRevision: stagedResourceLedger.revision + resourceCommands.length,
              action: 'reserve', accountId: matches[0].id,
              reservationId: actualId + ':reservation:' + index,
              deedId: current.deedId, amount: reservation.amount,
              sourceReference: reservation.sourceReference
            });
            next.reservationIds.push(actualId + ':reservation:' + index);
          });
        } else if (action === 'cancel' || action === 'fail') {
          const settlement = current.contract.resourceSettlement;
          const policy = action === 'cancel' ? settlement.onCancel : settlement.onFailure;
          if (policy !== 'release' && current.reservationIds.length) {
            throw new Error('contract does not authorize release of outstanding Deed reservations');
          }
          current.reservationIds.forEach((reservationId, index) => {
            const reservation = stagedResourceLedger.reservations.find(item => item.id === reservationId);
            if (reservation && reservation.status === 'reserved') {
              resourceCommands.push({
                transactionId: actualId + ':release:' + index,
                expectedRevision: stagedResourceLedger.revision + resourceCommands.length,
                action: 'release', reservationId
              });
            }
          });
        }
        if (resourceCommands.length) {
          stagedResourceLedger = ResourceLedger.transactBatch(stagedResourceLedger, resourceCommands).ledger;
        }
        const stagedExecutions = new Map(deedExecutions);
        stagedExecutions.set(actualId, next);
        const stagedJournal = makeJournal(worldId, journal.list());
        const committedEvent = stagedJournal.append({
          type: 'deed-execution-' + next.status,
          worldTimeMs: clock.elapsedMs(), actorIds: [], targetIds: [],
          payload: {
            executionId: actualId, deedId: next.deedId, revision: next.revision,
            resourceLedgerRevision: stagedResourceLedger.revision,
            reservationIds: clone(next.reservationIds)
          }
        });
        const nextWorldRevision = worldRevision + 1;
        const stagedSpatialState = clone(spatialState);
        stagedSpatialState.lastEventSequence = stagedJournal.lastSequence();
        const stagedSnapshot = buildSnapshot({
          worldRevision: nextWorldRevision, journal: stagedJournal,
          deedExecutions: Array.from(stagedExecutions.values()).map(clone),
          resourceLedger: stagedResourceLedger,
          spatialState: stagedSpatialState
        });
        Snapshots.saveSnapshot(saveStore, stagedSnapshot);
        deedExecutions = stagedExecutions;
        resourceLedger = stagedResourceLedger;
        journal = stagedJournal;
        spatialState = stagedSpatialState;
        worldRevision = nextWorldRevision;
        return { ok: true, execution: clone(next), event: clone(committedEvent), resourceLedgerRevision: resourceLedger.revision };
      },
      deedExecutions() { return Array.from(deedExecutions.values()).map(clone); },
      commitDecisionProposal(decisionId) {
        assertActive();
        if (!saveStore) throw new Error('a durable save store is required before committing an accepted intention');
        const actualDecisionId = id(decisionId, 'decision ID');
        const entry = decisionLedger.entries.find(item => item.envelope.decisionId === actualDecisionId);
        if (!entry) throw new Error('unknown decision ID: ' + actualDecisionId);
        if (entry.status !== 'accepted') throw new Error('only accepted decisions can become active intentions');
        const actualEntityId = entry.envelope.entityId;
        const bible = minds.get(actualEntityId);
        if (!bible) throw new Error('decision mind no longer exists');
        const freshness = Decisions.checkFreshness(entry.envelope, { worldRevision, mindRevision: bible.revision });
        if (!freshness.fresh) return { ok: false, stale: true, reason: freshness.reason };
        const checked = Decisions.validateEnvelopeResponse(entry.envelope, entry.response);
        if (!checked.ok) throw new Error('stored accepted proposal no longer validates: ' + checked.errors.join('; '));
        const proposal = clone(checked.proposal);
        proposal.entityId = actualEntityId;
        if (proposal.action.targetId === 'self') proposal.action.targetId = actualEntityId;
        const intentionId = 'intention:' + actualDecisionId;
        const now = clock.elapsedMs();
        const stagedBible = Minds.addIntention(bible, {
          id: intentionId, decisionId: actualDecisionId,
          content: proposal.intention, action: clone(proposal.action), createdAtMs: now
        });
        const stagedMinds = new Map(minds);
        stagedMinds.set(actualEntityId, stagedBible);
        const stagedJournal = makeJournal(worldId, journal.list());
        const event = {
          type: 'mind-intention-formed',
          worldTimeMs: now,
          actorIds: [actualEntityId],
          targetIds: proposal.action.targetId && proposal.action.targetId !== actualEntityId ? [proposal.action.targetId] : [],
          payload: { decisionId: actualDecisionId, intentionId, intention: proposal.intention, actionId: proposal.action.id }
        };
        validateEvent(event, now, registry, stagedJournal);
        const committedEvent = stagedJournal.append(event);
        const eventId = committedEvent.id;
        const nextWorldRevision = worldRevision + 1;
        const nextLedger = DecisionLedger.commit(decisionLedger, actualDecisionId, {
          eventId, worldRevision: nextWorldRevision, mindRevision: stagedBible.revision
        });
        const stagedSpatialState = clone(spatialState);
        stagedSpatialState.worldTimeMs = now;
        stagedSpatialState.lastEventSequence = stagedJournal.lastSequence();
        const stagedSnapshot = buildSnapshot({
          worldRevision: nextWorldRevision,
          journal: stagedJournal,
          mindBibles: Array.from(stagedMinds.values()).map(clone),
          decisionLedger: nextLedger,
          spatialState: stagedSpatialState
        });
        Snapshots.saveSnapshot(saveStore, stagedSnapshot);
        minds = stagedMinds;
        journal = stagedJournal;
        decisionLedger = nextLedger;
        spatialState = stagedSpatialState;
        worldRevision = nextWorldRevision;
        consumedDecisionIds.add(actualDecisionId);
        return { ok: true, intention: clone(stagedBible.activeIntentions[stagedBible.activeIntentions.length - 1]), event: clone(committedEvent) };
      },
      validateDecision(entityId, situation, proposal) {
        const result = Decisions.validateProposal(this.mindContext(entityId, situation), proposal);
        if (result.ok) {
          const actualEntityId = id(entityId, 'entity id');
          result.proposal.entityId = actualEntityId;
          if (result.proposal.action.targetId === 'self') result.proposal.action.targetId = actualEntityId;
        }
        return result;
      },
      inspect(entityId) {
        return Observer.inspect(registry, journal, entityId);
      },
      plantThought(targetId, thought, causeIds) {
        assertActive();
        const targetEntityId = id(targetId, 'target id');
        const content = id(thought, 'thought');
        const causes = causeIds == null ? [] : causeIds;
        if (!Array.isArray(causes)) throw new Error('thought causeIds must be an array');
        const staged = stagedRegistry();
        const stagedJournal = makeJournal(worldId, journal.list());
        causes.forEach(eventId => {
          id(eventId, 'thought cause event id');
          if (!stagedJournal.has(eventId)) throw new Error('thought references unknown cause event: ' + eventId);
        });
        const result = Observer.plantThought(staged, stagedJournal, {
          targetId: targetEntityId,
          thought: content,
          causeIds: causes,
          worldTimeMs: clock.elapsedMs()
        });
        const stagedEvent = stagedJournal.list()[stagedJournal.list().length - 1];
        const stagedMinds = new Map(Array.from(minds.entries()).map(([key, value]) => [key, clone(value)]));
        const bible = stagedMinds.get(targetEntityId);
        if (bible) {
          const memory = {
            id: 'observer-thought:' + stagedEvent.id,
            eventId: stagedEvent.id,
            content,
            source: 'observer-intervention',
            worldTimeMs: clock.elapsedMs()
          };
          stagedMinds.set(targetEntityId, Minds.addMemory(bible, memory));
        }
        const stagedSpatialState = Spatial.applyCommittedEvent(clone(spatialState), stagedEvent);
        stagedSpatialState.worldTimeMs = clock.elapsedMs();
        stagedSpatialState.lastEventSequence = stagedJournal.lastSequence();

        staged.snapshot().forEach(entity => {
          const changes = Object.assign({}, entity);
          delete changes.id;
          delete changes.type;
          registry.update(entity.id, changes);
        });
        journal.append(stagedEvent);
        minds.clear();
        stagedMinds.forEach((value, key) => minds.set(key, value));
        spatialState = stagedSpatialState;
        worldRevision += 1;
        return clone({
          event: stagedEvent,
          target: registry.get(targetEntityId),
          note: 'The thought is an input to later simulation, not a forced action.'
        });
      },
      getEntity(entityId) { return registry.get(entityId); },
      listEntities() { return registry.list(); },
      journal() { return journal.list(); },
      presentationFrame() {
        return {
          worldId,
          lifecycle,
          insideMarrow: lifecycle === 'active',
          worldTimeMs: clock.elapsedMs(),
          entities: registry.list(),
          events: journal.list(),
          relationships: clone(relationships),
          spatialState: clone(spatialState)
        };
      },
      snapshot() {
        if (lifecycle === 'active') throw new Error('pause the integrated world before taking a snapshot');
        return buildSnapshot();
      },
      save() {
        if (!saveStore) throw new Error('no durable save store was supplied');
        if (lifecycle === 'stillness') throw new Error('Stillness is source canon, not a live-world save');
        if (lifecycle === 'active') throw new Error('pause the integrated world before saving');
        const snapshot = buildSnapshot();
        return Snapshots.saveSnapshot(saveStore, snapshot);
      },
      diagnostics() {
        return {
          lifecycle,
          insideMarrow: lifecycle === 'active',
          worldTimeMs: clock.elapsedMs(),
          worldRevision,
          entityCount: registry.list().length,
          relationshipCount: relationships.length,
          pendingProcessCount: scheduler.pending().length,
          eventCount: journal.list().length,
          resourceAccountCount: resourceLedger.accounts.length,
          resourceReservationCount: resourceLedger.reservations.filter(item => item.status === 'reserved').length,
          mindCount: minds.size,
          spatialFeatureCount: spatialState.features.length,
          pendingSkip: clone(pendingSkip),
          randomState: random.snapshot(),
          activation: this.readiness()
        };
      }
    };
  }

  function loadRuntime(saveStore, options) {
    if (!saveStore || typeof saveStore.load !== 'function') throw new Error('a durable save store is required to restore the world');
    const loaded = Snapshots.loadSnapshot(saveStore);
    if (!loaded.ok) return { ok: false, runtime: null, generation: loaded.generation || 0, recovered: false, errors: loaded.errors || [] };
    const expected = options || {};
    if (expected.expectedWorldId && loaded.state.worldId !== expected.expectedWorldId) {
      return { ok: false, runtime: null, generation: loaded.generation, recovered: loaded.recovered, errors: ['saved world ID does not match the current world'] };
    }
    if (expected.expectedCanonRevision && loaded.state.canonRevision !== expected.expectedCanonRevision) {
      return { ok: false, runtime: null, generation: loaded.generation, recovered: loaded.recovered, errors: ['saved canon revision does not match current canon; restore is blocked to prevent mixing world histories'] };
    }
    if (expected.requirePaused === true && loaded.state.activationState !== 'paused') {
      return { ok: false, runtime: null, generation: loaded.generation, recovered: loaded.recovered, errors: ['only a previously activated, suspended world can be restored from durable runtime storage'] };
    }
    try {
      const config = Object.assign({}, expected, { saveStore });
      const runtime = createRuntime(loaded.state, config);
      return { ok: true, runtime, generation: loaded.generation, recovered: loaded.recovered, slot: loaded.slot, errors: [] };
    } catch (error) {
      return { ok: false, runtime: null, generation: loaded.generation, recovered: loaded.recovered, errors: [error.message] };
    }
  }

  const API = { REQUIRED_READINESS: REQUIRED.slice(), createRuntime, loadRuntime };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationRuntime = API;
})(typeof window !== 'undefined' ? window : this);
