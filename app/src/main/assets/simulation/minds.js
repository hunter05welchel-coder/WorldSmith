/* Persistent, canon-bounded mind records and entity-specific context assembly.
   Pure JavaScript. No provider, network, storage, or app dependency.
   Model output is advisory; this module never mutates world state from prose. */
(function (root) {
  'use strict';

  const MIND_SCHEMA_VERSION = 1;
  const MEMORY_SOURCES = ['direct-experience', 'communication', 'observation', 'inference', 'canon-initialization', 'observer-intervention'];
  const KNOWLEDGE_BASES = ['direct', 'taught', 'reported', 'inferred', 'believed', 'uncertain'];
  const MODES = ['mortal', 'creature', 'distributed-mind', 'being', 'ancient', 'other'];

  function clone(value) { return value == null ? value : JSON.parse(JSON.stringify(value)); }
  function safeContext(value) {
    if (Array.isArray(value)) return value.map(safeContext);
    if (!value || typeof value !== 'object') return value;
    const blocked = /observer|runtime|provider|api.?key|prompt|developer|simulation|save.?file|token|secret|instruction|system.?message/i;
    const result = {};
    Object.keys(value).forEach(key => {
      if (!blocked.test(key)) result[key] = safeContext(value[key]);
    });
    return result;
  }
  function redactSelfReferences(value, selfId) {
    if (value === selfId) return 'self';
    if (Array.isArray(value)) return value.map(item => redactSelfReferences(item, selfId));
    if (!value || typeof value !== 'object') return value;
    const result = {};
    Object.keys(value).forEach(key => { result[key] = redactSelfReferences(value[key], selfId); });
    return result;
  }

  function id(value, label) {
    if (typeof value !== 'string' || !value.trim()) throw new Error((label || 'id') + ' must be a non-empty string');
    return value;
  }
  function object(value, label) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error((label || 'value') + ' must be an object');
    return value;
  }
  function list(value, label) {
    if (!Array.isArray(value)) throw new Error((label || 'value') + ' must be an array');
    return value;
  }

  function createMindBible(input) {
    object(input, 'Mind Bible');
    const entityId = id(input.entityId, 'entity id');
    const mode = id(input.cognitionMode, 'cognition mode');
    if (!MODES.includes(mode)) throw new Error('unsupported cognition mode');
    const identity = object(input.identity, 'identity');
    id(identity.name, 'in-world name');
    const bible = {
      schemaVersion: MIND_SCHEMA_VERSION,
      entityId,
      cognitionMode: mode,
      sourceRevision: id(input.sourceRevision || 'unversioned', 'source revision'),
      identity: clone(identity),
      nature: clone(object(input.nature || {}, 'nature')),
      perception: clone(object(input.perception || {}, 'perception')),
      personality: clone(object(input.personality || {}, 'personality')),
      drives: clone(object(input.drives || {}, 'drives')),
      capabilities: clone(object(input.capabilities || {}, 'capabilities')),
      voice: clone(object(input.voice || {}, 'voice')),
      relationships: clone(list(input.relationships || [], 'relationships')),
      memories: clone(list(input.memories || [], 'memories')),
      knowledge: clone(list(input.knowledge || [], 'knowledge')),
      activeIntentions: clone(list(input.activeIntentions || [], 'active intentions')),
      conditions: clone(object(input.conditions || {}, 'conditions')),
      revision: Number.isSafeInteger(input.revision) && input.revision >= 1 ? input.revision : 1
    };
    bible.memories.forEach(validateMemory);
    bible.knowledge.forEach(validateKnowledge);
    return bible;
  }

  function validateMemory(memory) {
    object(memory, 'memory');
    id(memory.id, 'memory id');
    id(memory.eventId, 'memory event id');
    id(memory.content, 'memory content');
    if (!MEMORY_SOURCES.includes(memory.source)) throw new Error('memory source is invalid');
    if (!Number.isSafeInteger(memory.worldTimeMs) || memory.worldTimeMs < 0) throw new Error('memory world time is invalid');
    return memory;
  }

  function validateKnowledge(item) {
    object(item, 'knowledge');
    id(item.id, 'knowledge id');
    id(item.content, 'knowledge content');
    if (!KNOWLEDGE_BASES.includes(item.basis)) throw new Error('knowledge basis is invalid');
    if (!Number.isSafeInteger(item.acquiredAtMs) || item.acquiredAtMs < 0) throw new Error('knowledge acquisition time is invalid');
    if (item.sourceEventId != null) id(item.sourceEventId, 'knowledge source event id');
    return item;
  }

  function createCanonMindBible(entityInput, options) {
    const entity = object(entityInput, 'canonical entity');
    const entityId = id(entity.id, 'entity id');
    const name = id(entity.name, 'in-world name');
    const o = options || {};
    const fields = list(entity.fields || [], 'canonical fields');
    const value = (...labels) => {
      for (const label of labels) {
        const field = fields.find(item => item && item.label === label);
        if (field && typeof field.value === 'string' && field.value.trim() && field.value.trim() !== '—') return field.value.replace(/\[\[.*?\]\]/g, '').replace(/\s+/g, ' ').trim();
      }
      return '';
    };
    if (['observer', 'ancient-group', 'historical-person'].includes(entity.kind)) {
      throw new Error('this canonical record is not an AI-driven living individual: ' + entity.kind);
    }
    const inferred = entity.kind === 'being' ? 'being'
      : entity.kind === 'distributed-mind' ? 'distributed-mind'
      : entity.kind === 'person' ? 'mortal'
      : ['creature', 'leviathan'].includes(entity.kind) ? 'creature' : null;
    const cognitionMode = o.cognitionMode || inferred;
    if (!cognitionMode) throw new Error('canonical entity requires an explicit cognition mode');
    const connectedCanon = (entity.links || []).filter(link => link && link.targetId).map(link => ({
      entityId: link.targetId, sourceField: link.field
    }));
    const identity = {
      name,
      role: value('Role / title', 'Who they are', 'Kind'),
      species: value('People / species', 'Kind'),
      ageAndLifeStage: value('Age and birth date'),
      home: value('Home / where found', 'Where'),
      biography: value('Backstory'),
      alsoKnownAs: value('Also known as'),
      canonConnections: connectedCanon
    };
    const nature = {
      kind: entity.kind,
      section: entity.section || '',
      appearance: value('Appearance'),
      notableTrait: value('Notable trait'),
      origin: value('Backstory'),
      nature: value('Nature'),
      description: value('Description', 'What it is', 'Who they are'),
      familyAndRelationships: value('Family and relationships'),
      bondSummary: value('Bonds'),
      allies: value('Allies'),
      enemies: value('Enemies'),
      fearsAndWeaknesses: value('Fears and weaknesses')
    };
    const perception = {
      sensoryDescription: value('Notable trait'),
      home: value('Home / where found', 'Where')
    };
    if (cognitionMode === 'being') {
      perception.worldAwarenessScope = 'Canon-defined awareness of events, deeds, deaths, and locations throughout Marrow.';
      perception.hiddenMindAwareness = name === 'Luxna'
        ? 'Luxna alone has the canon-defined awareness of what happens inside minds and behind hidden things.'
        : 'The shared being-wide awareness does not include the private contents of minds or hidden things.';
    }
    const personality = {
      description: value('Personality'),
      temperament: value('Temper')
    };
    const drives = {
      goals: value('Goals and motivations', 'Drives', 'What moves it to act'),
      fears: value('Fears and weaknesses')
    };
    const capabilities = {
      skills: value('Skills and abilities'),
      magic: value('Magic'),
      worldInfluence: value('How it can change the world'),
      means: value('Means')
    };
    const voice = {
      speechHabits: value('Voice / speech habits'),
      languages: value('Speaks')
    };
    const health = value('Health');
    const situation = value('Current situation');
    const knowledgeText = value('Knows', 'What they know');
    const knowledge = knowledgeText ? [{
      id: 'canon-knowledge:' + entityId,
      content: knowledgeText,
      basis: cognitionMode === 'mortal' ? 'believed' : 'direct',
      acquiredAtMs: 0
    }] : [];
    const bible = createMindBible({
      entityId,
      cognitionMode,
      sourceRevision: o.sourceRevision || 'unversioned',
      identity,
      nature,
      perception,
      personality,
      drives,
      capabilities,
      voice,
      relationships: Array.isArray(o.relationships) ? o.relationships : [],
      memories: [],
      knowledge,
      activeIntentions: [],
      conditions: { health, currentSituation: situation, lifecycle: value('Alive / dead / unknown') }
    });
    return bible;
  }

  function createCanonMindBibles(entities, options) {
    list(entities, 'canonical entities');
    const o = options || {};
    const eligible = entities.filter(entity => entity && entity.active !== false &&
      ['person', 'being', 'creature', 'leviathan', 'distributed-mind'].includes(entity.kind));
    const result = [];
    eligible.slice().sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0).forEach(entity => {
      const fields = Array.isArray(entity.fields) ? entity.fields : [];
      const life = fields.find(field => field.label === 'Alive / dead / unknown');
      if (life && /\b(dead|unknown)\b/i.test(life.value)) return;
      result.push(createCanonMindBible(entity, o));
    });
    return result;
  }

  function addMemory(bibleInput, memoryInput) {
    const bible = createMindBible(bibleInput);
    const memory = clone(validateMemory(clone(memoryInput)));
    if (bible.memories.some(item => item.id === memory.id)) throw new Error('duplicate memory id');
    bible.memories.push(memory);
    bible.revision++;
    return bible;
  }

  function addIntention(bibleInput, intentionInput) {
    const bible = createMindBible(bibleInput);
    const input = object(intentionInput, 'active intention');
    const intentionId = id(input.id, 'intention id');
    const decisionId = id(input.decisionId, 'intention decision id');
    const content = id(input.content, 'intention content');
    if (!Number.isSafeInteger(input.createdAtMs) || input.createdAtMs < 0) throw new Error('intention creation time is invalid');
    const action = clone(object(input.action, 'intention action'));
    if (action.targetId != null) id(action.targetId, 'intention target id');
    if (bible.activeIntentions.some(item => item && (item.id === intentionId || item.decisionId === decisionId))) {
      throw new Error('intention or decision is already present on this mind');
    }
    bible.activeIntentions.push({
      id: intentionId, decisionId, content, action,
      createdAtMs: input.createdAtMs, status: 'active'
    });
    bible.revision++;
    return bible;
  }

  function addKnowledge(bibleInput, knowledgeInput) {
    const bible = createMindBible(bibleInput);
    const item = clone(validateKnowledge(clone(knowledgeInput)));
    if (bible.knowledge.some(existing => existing.id === item.id)) throw new Error('duplicate knowledge id');
    bible.knowledge.push(item);
    bible.revision++;
    return bible;
  }

  // Only explicitly selected fields cross the boundary. Never spread entity, save,
  // registry, Observer, provider, or runtime objects into a model context.
  function buildContext(bibleInput, situationInput) {
    const bible = createMindBible(bibleInput);
    const situation = object(situationInput || {}, 'situation');
    const ownPerception = redactSelfReferences(clone(list(situation.perceivedEntities || [], 'perceived entities')), bible.entityId)
      .filter(entity => !entity || entity.id !== 'self');
    const eligibleActions = redactSelfReferences(clone(list(situation.eligibleActions || [], 'eligible actions')), bible.entityId).map(action => {
      if (action && Array.isArray(action.targetIds)) {
        action.targetIds = action.targetIds.map(targetId => targetId === bible.entityId ? 'self' : targetId);
      }
      return action;
    });
    const publicConditions = redactSelfReferences(clone(object(situation.immediateConditions || {}, 'immediate conditions')), bible.entityId);

    const visibleIdentity = safeContext(redactSelfReferences(bible.identity, bible.entityId));
    if (bible.identity.selfNameKnown === false) {
      delete visibleIdentity.name;
      delete visibleIdentity.selfNameKnown;
    }

    const context = {
      entity: {
        id: 'self',
        cognitionMode: bible.cognitionMode,
        identity: visibleIdentity,
        nature: safeContext(redactSelfReferences(bible.nature, bible.entityId)),
        perception: safeContext(redactSelfReferences(bible.perception, bible.entityId)),
        personality: safeContext(redactSelfReferences(bible.personality, bible.entityId)),
        drives: safeContext(redactSelfReferences(bible.drives, bible.entityId)),
        capabilities: safeContext(redactSelfReferences(bible.capabilities, bible.entityId)),
        voice: safeContext(redactSelfReferences(bible.voice, bible.entityId)),
        relationships: safeContext(redactSelfReferences(bible.relationships, bible.entityId)),
        memories: safeContext(redactSelfReferences(bible.memories, bible.entityId)).map(memory => {
          if (memory.source === 'observer-intervention') memory.source = 'direct-experience';
          return memory;
        }),
        knowledge: safeContext(redactSelfReferences(bible.knowledge, bible.entityId)),
        activeIntentions: safeContext(redactSelfReferences(bible.activeIntentions, bible.entityId)),
        conditions: safeContext(redactSelfReferences(bible.conditions, bible.entityId))
      },
      situation: {
        worldTimeMs: Number.isSafeInteger(situation.worldTimeMs) && situation.worldTimeMs >= 0 ? situation.worldTimeMs : null,
        location: situation.location == null ? null : redactSelfReferences(clone(situation.location), bible.entityId),
        immediateConditions: safeContext(publicConditions),
        perceivedEntities: safeContext(ownPerception),
        eligibleActions: safeContext(eligibleActions)
      }
    };

    if (bible.cognitionMode === 'being') {
      // This is the canon-defined exception: world-wide awareness of Marrow,
      // not access to Observer privileges or implementation metadata.
      context.worldAwareness = safeContext(redactSelfReferences(list(situation.worldAwareness || [], 'being world awareness'), bible.entityId));
    }
    if (bible.cognitionMode === 'distributed-mind') {
      context.networkPerception = safeContext(redactSelfReferences(list(situation.networkPerception || ownPerception, 'network perception'), bible.entityId));
    }

    // Observer interventions arrive as experienced thoughts, without exposing the
    // Observer event's privileged provenance or internal event record.
    const planted = list(situation.incomingThoughts || [], 'incoming thoughts');
    if (planted.length) context.incomingThoughts = planted.map((thought, index) => ({
      id: 'incoming-thought-' + index,
      content: id(thought && thought.content, 'incoming thought content'),
      experience: 'unexplained-internal-thought'
    }));
    return context;
  }

  const API = {
    MIND_SCHEMA_VERSION, MEMORY_SOURCES, KNOWLEDGE_BASES, MODES,
    createMindBible, createCanonMindBible, createCanonMindBibles, addMemory, addKnowledge, addIntention, buildContext
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationMinds = API;
})(typeof window !== 'undefined' ? window : this);
