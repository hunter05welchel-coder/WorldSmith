/* Deterministic, idempotent first-waking transaction.
   This module prepares private mind deliveries and memory transitions.
   It never calls a model provider and never invents the curse's source or cause. */
(function (root) {
  'use strict';

  const Minds = typeof module !== 'undefined' && module.exports
    ? require('./minds.js') : root.WorldSimulationMinds;
  const EVENT_TYPE = 'stillness-curse-dissolved';
  const VERSION = 'stillness-awakening-v1';
  const clone = value => value == null ? value : JSON.parse(JSON.stringify(value));

  function opaqueMindKey(entityId) {
    let hash = 2166136261;
    for (let i = 0; i < entityId.length; i++) {
      hash ^= entityId.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16).padStart(8, '0');
  }

  function messageFor(bible) {
    const mode = bible.cognitionMode;
    const opening = mode === 'creature'
      ? 'Your life and awareness were held motionless by a curse.'
      : mode === 'distributed-mind'
        ? 'Your distributed awareness was held motionless by a curse.'
        : mode === 'being' || mode === 'ancient'
          ? 'Your existence was held motionless by a curse.'
          : 'Your existence was held motionless by a curse.';
    return {
      version: VERSION,
      delivery: 'direct-mental-meaning',
      recipient: bible.entityId,
      sourcePerceivedAs: 'a power greater than the recipient',
      meaning: {
        frozenByCurse: true,
        curseMysteriouslyDissolved: true,
        memoriesWipedByDissolution: true,
        sourceIdentityRevealed: false,
        curseOriginRevealed: false,
        cursePurposeRevealed: false
      },
      content: 'A power greater than you places this understanding directly within your mind: ' +
        opening + ' The curse has mysteriously dissolved and lost its power. ' +
        'Its dissolution has wiped away your memories. You are awake, but your past is no longer available to you. ' +
        'You may not know where you are, how you came to be here, or who those around you are; that uncertainty is a consequence of the lost memories. ' +
        'The identity of this power, and the origin and purpose of the curse, are not revealed.'
    };
  }

  function prepare(input) {
    if (!input || typeof input !== 'object') throw new Error('awakening input is required');
    const worldId = input.worldId;
    if (typeof worldId !== 'string' || !worldId.trim()) throw new Error('awakening world id is required');
    if (!Number.isSafeInteger(input.worldTimeMs) || input.worldTimeMs < 0) throw new Error('awakening world time is invalid');
    if (!Number.isSafeInteger(input.nextEventSequence) || input.nextEventSequence < 1) throw new Error('awakening event sequence is invalid');
    if (!Array.isArray(input.mindBibles) || !Array.isArray(input.entities)) throw new Error('awakening requires entity and Mind Bible arrays');

    const entityIds = new Set(input.entities.map(entity => entity && entity.id));
    const ordered = input.mindBibles.map(bible => Minds.createMindBible(bible))
      .sort((a, b) => a.entityId < b.entityId ? -1 : a.entityId > b.entityId ? 1 : 0);
    const seen = new Set();
    ordered.forEach(bible => {
      if (!entityIds.has(bible.entityId)) throw new Error('awakening Mind Bible has no world entity: ' + bible.entityId);
      if (seen.has(bible.entityId)) throw new Error('duplicate awakening Mind Bible: ' + bible.entityId);
      seen.add(bible.entityId);
    });
    seen.clear();
    const eventId = worldId + ':' + (input.nextEventSequence);
    const eligibleKinds = ['person', 'being', 'creature', 'leviathan', 'distributed-mind'];
    const expectedMinds = input.entities.filter(entity => {
      if (!entity || entity.active === false || !eligibleKinds.includes(entity.type || entity.kind)) return false;
      const fields = Array.isArray(entity.fields) ? entity.fields : [];
      const life = fields.find(field => field && field.label === 'Alive / dead / unknown');
      return !(life && /\b(dead|unknown)\b/i.test(life.value));
    });
    const seededIds = new Set(ordered.map(bible => bible.entityId));
    const cognitionModes = {
      person: 'mortal', being: 'being', creature: 'creature',
      leviathan: 'creature', 'distributed-mind': 'distributed-mind'
    };
    ordered.forEach(bible => {
      const entity = input.entities.find(item => item && item.id === bible.entityId);
      const expectedMode = entity && cognitionModes[entity.type || entity.kind];
      const fields = entity && Array.isArray(entity.fields) ? entity.fields : [];
      const life = fields.find(field => field && field.label === 'Alive / dead / unknown');
      const isLiving = entity && entity.active !== false && !(life && /\b(dead|unknown)\b/i.test(life.value));
      if (expectedMode && (!isLiving || bible.cognitionMode !== expectedMode)) {
        throw new Error('Mind Bible cognition mode or living status does not match canon entity kind: ' + bible.entityId);
      }
      if (!expectedMode && !(typeof module !== 'undefined' && module.exports)) {
        throw new Error('non-canonical entity kind cannot receive a production Mind Bible: ' + bible.entityId);
      }
    });
    expectedMinds.forEach(entity => {
      if (!seededIds.has(entity.id)) throw new Error('eligible living mind is missing from the Stillness Mind Bible seed: ' + entity.id);
    });

    const transitions = ordered.map(bible => {
      if (!entityIds.has(bible.entityId)) throw new Error('awakening Mind Bible has no world entity: ' + bible.entityId);
      if (seen.has(bible.entityId)) throw new Error('duplicate awakening Mind Bible: ' + bible.entityId);
      seen.add(bible.entityId);
      const message = messageFor(bible);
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
      next.revision = bible.revision + 1;
      next.memories.push({
        id: 'stillness-awakening:' + opaqueMindKey(bible.entityId),
        eventId,
        content: message.content,
        source: 'communication',
        visibility: 'recipient-only',
        experienceType: 'higher-power-communication',
        worldTimeMs: input.worldTimeMs
      });
      const validated = Minds.createMindBible(next);
      return {
        entityId: bible.entityId,
        priorRevision: bible.revision,
        nextBible: validated,
        delivery: {
          entityId: bible.entityId,
          messageId: 'stillness-awakening:' + opaqueMindKey(bible.entityId),
          messageVersion: VERSION,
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

  function isCompleted(journal) {
    return Array.isArray(journal) && journal.some(event => event && event.type === EVENT_TYPE &&
      event.payload && event.payload.version === VERSION);
  }

  const API = { EVENT_TYPE, VERSION, prepare, isCompleted };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationAwakening = API;
})(typeof window !== 'undefined' ? window : this);
