/* Deterministic, idempotent first-waking transaction.
   Private mind deliveries are recoverable independently, without repeating a completed memory wipe.
   This module never calls a model provider or invents the curse's source or cause. */
(function (root) {
  'use strict';

  const Minds = typeof module !== 'undefined' && module.exports
    ? require('./minds.js') : root.WorldSimulationMinds;
  const EVENT_TYPE = 'stillness-curse-dissolved';
  const VERSION = 'stillness-awakening-v2';
  const clone = value => value == null ? value : JSON.parse(JSON.stringify(value));

  function opaqueMindKey(entityId) {
    let hash = 2166136261;
    for (let i = 0; i < entityId.length; i++) {
      hash ^= entityId.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  }

  function messageIdFor(entityId) {
    return 'stillness-awakening:' + opaqueMindKey(entityId);
  }

  function stable(value) {
    if (value === null || typeof value !== 'object') return JSON.stringify(value);
    if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
    return '{' + Object.keys(value).sort().map(key => JSON.stringify(key) + ':' + stable(value[key])).join(',') + '}';
  }

  function fingerprint(value) {
    const source = stable(value);
    let first = 2166136261;
    let second = 2246822519;
    for (let i = 0; i < source.length; i++) {
      const code = source.charCodeAt(i);
      first = Math.imul(first ^ code, 16777619);
      second = Math.imul(second ^ code, 3266489917);
    }
    return (first >>> 0).toString(16).padStart(8, '0') + (second >>> 0).toString(16).padStart(8, '0');
  }

  function messageFor(bible) {
    const mode = bible.cognitionMode;
    const opening = mode === 'creature'
      ? 'Your life and awareness were held motionless by a curse.'
      : mode === 'distributed-mind'
        ? 'Your distributed awareness was held motionless by a curse.'
        : 'Your existence was held motionless by a curse.';
    return {
      version: VERSION,
      delivery: 'direct-mental-meaning',
      sourcePerceivedAs: 'a power greater than the recipient',
      content: 'A power greater than you places this understanding directly within your mind: ' +
        opening + ' The curse has mysteriously dissolved and lost its power. ' +
        'Its dissolution has wiped away your memories. You are awake, but your past is no longer available to you. ' +
        'You may not know where you are, how you came to be here, or who those around you are; that uncertainty is a consequence of the lost memories. ' +
        'The identity of this power, and the origin and purpose of the curse, are not revealed.'
    };
  }

  function communicationMemory(bible, eventId, worldTimeMs, messageId) {
    const message = messageFor(bible);
    return {
      id: messageId,
      eventId,
      content: message.content,
      source: 'communication',
      visibility: 'recipient-only',
      experienceType: 'higher-power-communication',
      messageVersion: VERSION,
      worldTimeMs
    };
  }

  function hasWipeMarkers(bible) {
    return bible.identity.selfNameKnown === false &&
      bible.identity.biography === '' &&
      bible.identity.role === '' &&
      bible.identity.species === '' &&
      bible.identity.ageAndLifeStage === '' &&
      bible.identity.home === '' &&
      Array.isArray(bible.identity.canonConnections) && bible.identity.canonConnections.length === 0 &&
      bible.identity.alsoKnownAs === '' &&
      bible.nature.origin === '' &&
      bible.nature.familyAndRelationships === '' &&
      bible.nature.bondSummary === '' &&
      bible.nature.allies === '' &&
      bible.nature.enemies === '' &&
      bible.perception.home === '' &&
      bible.voice.languages === '' &&
      bible.voice.speechHabits === '' &&
      bible.capabilities.skills === '';
  }

  function wipeBible(bible, eventId, worldTimeMs, messageId, nextRevision) {
    const next = clone(bible);
    next.memories = [];
    next.knowledge = [];
    next.relationships = [];
    next.activeIntentions = [];
    next.identity.biography = '';
    next.identity.selfNameKnown = false;
    next.identity.role = '';
    next.identity.species = '';
    next.identity.ageAndLifeStage = '';
    next.identity.home = '';
    next.identity.canonConnections = [];
    next.identity.alsoKnownAs = '';
    next.nature.origin = '';
    next.nature.familyAndRelationships = '';
    next.nature.bondSummary = '';
    next.nature.allies = '';
    next.nature.enemies = '';
    next.perception.home = '';
    next.voice.languages = '';
    next.voice.speechHabits = '';
    next.capabilities.skills = '';
    next.revision = nextRevision;
    next.memories.push(communicationMemory(bible, eventId, worldTimeMs, messageId));
    return Minds.createMindBible(next);
  }

  function eligibleMindEntities(entities) {
    const eligibleKinds = ['person', 'being', 'creature', 'leviathan', 'distributed-mind'];
    return entities.filter(entity => {
      if (!entity || entity.active === false || entity.stateKind === 'simulation-generated' || !eligibleKinds.includes(entity.type || entity.kind)) return false;
      const fields = Array.isArray(entity.fields) ? entity.fields : [];
      const life = fields.find(field => field && field.label === 'Alive / dead / unknown');
      return !(life && /dead|unknown/i.test(life.value));
    });
  }

  function cognitionModeFor(entity) {
    return ({
      person: 'mortal', being: 'being', creature: 'creature',
      leviathan: 'creature', 'distributed-mind': 'distributed-mind'
    })[entity.type || entity.kind] || null;
  }

  function prepare(input) {
    if (!input || typeof input !== 'object') throw new Error('awakening input is required');
    const worldId = input.worldId;
    if (typeof worldId !== 'string' || !worldId.trim()) throw new Error('awakening world id is required');
    if (!Number.isSafeInteger(input.worldTimeMs) || input.worldTimeMs < 0) throw new Error('awakening world time is invalid');
    if (!Number.isSafeInteger(input.nextEventSequence) || input.nextEventSequence < 1) throw new Error('awakening event sequence is invalid');
    if (!Array.isArray(input.mindBibles) || !Array.isArray(input.entities)) throw new Error('awakening requires entity and Mind Bible arrays');

    const entitiesById = new Map(input.entities.map(entity => [entity && entity.id, entity]));
    const ordered = input.mindBibles.map(bible => Minds.createMindBible(bible))
      .sort((a, b) => a.entityId < b.entityId ? -1 : a.entityId > b.entityId ? 1 : 0);
    const seen = new Set();
    ordered.forEach(bible => {
      if (!entitiesById.has(bible.entityId)) throw new Error('awakening Mind Bible has no world entity: ' + bible.entityId);
      if (seen.has(bible.entityId)) throw new Error('duplicate awakening Mind Bible: ' + bible.entityId);
      seen.add(bible.entityId);
      const entity = entitiesById.get(bible.entityId);
      const expectedMode = cognitionModeFor(entity);
      const fields = Array.isArray(entity.fields) ? entity.fields : [];
      const life = fields.find(field => field && field.label === 'Alive / dead / unknown');
      const isLiving = entity.active !== false && !(life && /dead|unknown/i.test(life.value));
      if (expectedMode && (!isLiving || bible.cognitionMode !== expectedMode)) {
        throw new Error('Mind Bible cognition mode or living status does not match canon entity kind: ' + bible.entityId);
      }
      if (!expectedMode && !(typeof module !== 'undefined' && module.exports)) {
        throw new Error('non-canonical entity kind cannot receive a production Mind Bible: ' + bible.entityId);
      }
    });

    const expectedMinds = eligibleMindEntities(input.entities);
    const seededIds = new Set(ordered.map(bible => bible.entityId));
    expectedMinds.forEach(entity => {
      if (!seededIds.has(entity.id)) throw new Error('eligible living mind is missing from the Stillness Mind Bible seed: ' + entity.id);
    });

    const eventId = worldId + ':' + input.nextEventSequence;
    const transitions = ordered.map(bible => {
      const messageId = messageIdFor(bible.entityId);
      const nextBible = wipeBible(bible, eventId, input.worldTimeMs, messageId, bible.revision + 1);
      const message = messageFor(bible);
      return {
        entityId: bible.entityId,
        priorRevision: bible.revision,
        nextBible,
        delivery: {
          entityId: bible.entityId,
          messageId,
          messageVersion: VERSION,
          priorRevision: bible.revision,
          nextRevision: nextBible.revision,
          sourceRevision: bible.sourceRevision,
          seedFingerprint: fingerprint(bible),
          delivery: message.delivery,
          sourcePerceivedAs: message.sourcePerceivedAs
        }
      };
    });

    return {
      event: {
        type: EVENT_TYPE,
        worldTimeMs: input.worldTimeMs,
        actorIds: [],
        targetIds: transitions.map(item => item.entityId),
        causeIds: [],
        payload: {
          version: VERSION,
          cause: 'curse-dissolution',
          scope: 'all-established-living-minds',
          memoryTransitionCount: transitions.length,
          recipientManifestHash: fingerprint(transitions.map(item => item.entityId).sort()),
          deliveries: transitions.map(item => item.delivery),
          presentation: {
            action: 'mental-communication',
            phase: 'delivery',
            summary: 'A private message is placed directly within every waking mind.',
            durationMs: 2400,
            effects: transitions.map(item => ({
              kind: 'private-mental-impression',
              targetId: item.entityId,
              durationMs: 2400
            }))
          }
        }
      },
      transitions
    };
  }

  function recover(journal, mindBibles, entities) {
    if (!Array.isArray(journal) || !Array.isArray(mindBibles)) throw new Error('awakening recovery requires journal and Mind Bible arrays');
    const openingEvents = journal.filter(item => item && item.type === EVENT_TYPE);
    if (!openingEvents.length) {
      const orphaned = mindBibles.some(inputBible => {
        const bible = Minds.createMindBible(inputBible);
        return bible.memories.some(memory => memory &&
          (memory.messageVersion === VERSION || (typeof memory.id === 'string' && memory.id.indexOf('stillness-awakening:') === 0)));
      });
      if (orphaned) throw new Error('first-waking memory exists without its authoritative journal event; refusing to repeat the wipe');
      return null;
    }
    if (openingEvents.length !== 1) throw new Error('world history contains multiple first-waking events');
    const event = openingEvents[0];
    if (!event.payload || event.payload.version !== VERSION) {
      throw new Error('first-waking event version is unsupported; refusing to repeat the memory wipe');
    }
    const targetIds = Array.isArray(event.targetIds) ? event.targetIds : [];
    const deliveries = event.payload.deliveries;
    if (!Array.isArray(deliveries) || deliveries.length !== targetIds.length ||
        event.payload.memoryTransitionCount !== targetIds.length) {
      throw new Error('first-waking event delivery manifest is incomplete');
    }
    const targetSet = new Set(targetIds);
    if (targetSet.size !== targetIds.length) throw new Error('first-waking event contains duplicate recipients');
    const deliveriesById = new Map();
    deliveries.forEach(delivery => {
      if (!delivery || !targetSet.has(delivery.entityId) || deliveriesById.has(delivery.entityId) ||
          delivery.messageVersion !== VERSION || delivery.messageId !== messageIdFor(delivery.entityId) ||
          typeof delivery.sourceRevision !== 'string' || typeof delivery.seedFingerprint !== 'string' ||
          !Number.isSafeInteger(delivery.priorRevision) || delivery.nextRevision !== delivery.priorRevision + 1) {
        throw new Error('first-waking event contains an invalid private delivery record');
      }
      deliveriesById.set(delivery.entityId, delivery);
    });
    const biblesById = new Map();
    mindBibles.forEach(inputBible => {
      const bible = Minds.createMindBible(inputBible);
      if (biblesById.has(bible.entityId)) throw new Error('duplicate Mind Bible during first-waking recovery: ' + bible.entityId);
      biblesById.set(bible.entityId, bible);
    });
    const entitiesById = entities ? new Map(entities.map(entity => [entity && entity.id, entity])) : new Map();
    if (event.payload.recipientManifestHash !== fingerprint(targetIds.slice().sort())) {
      throw new Error('first-waking recipient manifest does not match its recorded integrity fingerprint');
    }
    if (entities) {
      targetIds.forEach(entityId => {
        if (!entitiesById.has(entityId)) throw new Error('first-waking event references a missing world entity: ' + entityId);
      });
    }

    const transitions = [];
    targetIds.forEach(entityId => {
      let bible = biblesById.get(entityId);
      const delivery = deliveriesById.get(entityId);
      let reconstructed = false;
      if (!bible && entitiesById.has(entityId)) {
        const entity = entitiesById.get(entityId);
        if (entity.stateKind === 'simulation-generated') {
          throw new Error('first-waking recovery cannot reconstruct a post-awakening entity: ' + entityId);
        }
        bible = Minds.createCanonMindBible(Object.assign({}, entity, { kind: entity.type || entity.kind }), {
          sourceRevision: delivery.sourceRevision
        });
        if (bible.revision !== delivery.priorRevision || fingerprint(bible) !== delivery.seedFingerprint) {
          throw new Error('missing first-waking Mind Bible cannot be safely reconstructed from canonical source: ' + entityId);
        }
        reconstructed = true;
      }
      if (!bible || !delivery) throw new Error('first-waking recovery cannot find a recipient Mind Bible: ' + entityId);
      const matching = bible.memories.filter(memory => memory && memory.id === delivery.messageId && memory.eventId === event.id);
      if (matching.length > 1) throw new Error('first-waking message was duplicated for recipient: ' + entityId);
      if (matching.length === 1) {
        const memory = matching[0];
        if (memory.source !== 'communication' || memory.visibility !== 'recipient-only' ||
            memory.messageVersion !== VERSION || memory.experienceType !== 'higher-power-communication') {
          throw new Error('first-waking recipient memory does not match its private delivery manifest: ' + entityId);
        }
        return;
      }

      let nextBible;
      if (bible.revision === delivery.priorRevision) {
        nextBible = wipeBible(bible, event.id, event.worldTimeMs, delivery.messageId, delivery.nextRevision);
      } else {
        if (bible.revision !== delivery.nextRevision || !hasWipeMarkers(bible) ||
            bible.memories.length || bible.knowledge.length || bible.relationships.length || bible.activeIntentions.length) {
          throw new Error('incomplete first-waking state cannot be safely resumed without risking a repeated memory wipe: ' + entityId);
        }
        const next = clone(bible);
        next.memories.push(communicationMemory(bible, event.id, event.worldTimeMs, delivery.messageId));
        next.revision = bible.revision + 1;
        nextBible = Minds.createMindBible(next);
      }
      transitions.push({ entityId, priorRevision: bible.revision, nextBible, delivery, reconstructed });
    });
    return { event, transitions, complete: transitions.length === 0 };
  }

  function isCompleted(journal, mindBibles, entities) {
    const result = recover(journal, mindBibles || [], entities);
    return !!result && result.complete;
  }

  const API = { EVENT_TYPE, VERSION, prepare, recover, isCompleted };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationAwakening = API;
})(typeof window !== 'undefined' ? window : this);
