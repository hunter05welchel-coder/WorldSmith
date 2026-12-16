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

  function addMemory(bibleInput, memoryInput) {
    const bible = createMindBible(bibleInput);
    const memory = clone(validateMemory(clone(memoryInput)));
    if (bible.memories.some(item => item.id === memory.id)) throw new Error('duplicate memory id');
    bible.memories.push(memory);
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
    const ownPerception = clone(list(situation.perceivedEntities || [], 'perceived entities'));
    const eligibleActions = clone(list(situation.eligibleActions || [], 'eligible actions'));
    const publicConditions = clone(object(situation.immediateConditions || {}, 'immediate conditions'));

    const context = {
      entity: {
        id: bible.entityId,
        cognitionMode: bible.cognitionMode,
        identity: safeContext(bible.identity),
        nature: safeContext(bible.nature),
        perception: safeContext(bible.perception),
        personality: safeContext(bible.personality),
        drives: safeContext(bible.drives),
        capabilities: safeContext(bible.capabilities),
        voice: safeContext(bible.voice),
        relationships: safeContext(bible.relationships),
        memories: safeContext(bible.memories).map(memory => {
          if (memory.source === 'observer-intervention') memory.source = 'direct-experience';
          return memory;
        }),
        knowledge: safeContext(bible.knowledge),
        activeIntentions: safeContext(bible.activeIntentions),
        conditions: safeContext(bible.conditions)
      },
      situation: {
        worldTimeMs: Number.isSafeInteger(situation.worldTimeMs) && situation.worldTimeMs >= 0 ? situation.worldTimeMs : null,
        location: situation.location == null ? null : clone(situation.location),
        immediateConditions: safeContext(publicConditions),
        perceivedEntities: safeContext(ownPerception),
        eligibleActions: safeContext(eligibleActions)
      },
      responseContract: {
        proposeIntentionsOnly: true,
        worldStateMutationAllowed: false,
        distinguishKnowledgeBasis: true,
        preserveUncertainty: true
      }
    };

    if (bible.cognitionMode === 'being') {
      // This is the canon-defined exception: world-wide awareness of Marrow,
      // not access to Observer privileges or implementation metadata.
      context.worldAwareness = safeContext(list(situation.worldAwareness || [], 'being world awareness'));
    }
    if (bible.cognitionMode === 'distributed-mind') {
      context.networkPerception = safeContext(list(situation.networkPerception || ownPerception, 'network perception'));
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
    createMindBible, addMemory, addKnowledge, buildContext
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.WorldSimulationMinds = API;
})(typeof window !== 'undefined' ? window : this);
