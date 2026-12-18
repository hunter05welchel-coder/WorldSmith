# Multi-agent compatibility audit and integration checkpoint

**Date:** 2026-12-17  
**Purpose:** Verify that existing WorldSmith work remains compatible with the approved multi-provider, perspective-isolated, canon-faithful multi-agent world. This is an engineering audit, not activation approval.

## Governing contract

Marrow remains one authoritative world. Each AI-backed mind receives only its own legitimate in-world perspective. Providers may differ per mind and run concurrently, but their outputs are proposals, never world truth. Deterministic rules validate and arbitrate proposals; committed transactions and events update the same world state that drives the visible map, scenes, memories, and Chronicle. Provider completion order must never decide world history. AI unavailability or exhausted credits must not stop the world.

See `simulation/MIND-BIBLES.md` §5A, `simulation/ARCHITECTURE.md` “Multi-agent orchestration”, and the product decision in `LIVING-WORLD.md`.

## Compatibility findings

| Existing subsystem | Current state | Compatibility |
|---|---|---|
| Canon files and Stillness seed | Canon remains authoritative; initial world state is reconstructed from canon | Compatible. AI must never author or revise canon. |
| Mind Bible model | Stable entity identity, cognition mode, identity/nature/personality/drives/capabilities, relationships, memories, knowledge, conditions, revision | Compatible foundation. Keep entity identity and mind history independent of provider/model assignment. |
| Mind context assembly | Explicit entity/situation allowlist; Observer-only information excluded; canon-defined being and distributed-mind exceptions are explicit; provider/runtime/developer-style keys are filtered | Compatible in direction. The previous out-of-world responseContract object was removed from the mind context; machine-readable response constraints must live in provider transport/validation, not the inhabitant's perspective. Continue tightening field-level provenance and test every cognition mode. It does not guarantee what a model privately infers. |
| Decision validation | Checks intention, currently eligible action, target, parameter rules, and cited memory/knowledge evidence; prose cannot mutate world state | Compatible proposal boundary. It is not yet a complete capability, resource-cost, time, or world-consequence validator. Those belong in authoritative Deed/process rules. |
| Deterministic process registry | Versioned process types, source references, replay comparison of transaction and deterministic random-state consumption, and a strict transaction-operation allowlist with array-shape validation and separately validated opaque metadata | Compatible execution layer beneath AI. No production resolver catalogue is registered yet. Do not place provider calls inside deterministic resolvers. |
| Runtime and event journal | Serial transaction application, event validation, causal journal, spatial-event reduction | Shared staged executor now covers ordinary advancement and time skips, including entity/mind creation, entity updates, relationship add/update/remove, events, schedule/cancel, mind revisions, spatial reduction, replay checks, and rollback. Remaining gaps are type-specific canon schemas, complete decision-envelope persistence, production resolver catalogue, and broad end-to-end world-system integration. |
| Spatial state and map bridge | Committed spatial mutations can be projected through a lifecycle-guarded bridge to a ready map | Compatible. Map presentation must remain a projection of committed state, never an AI-authored parallel story. Geometry/render coverage remains incomplete. |
| Snapshot and durable save | Snapshots carry Mind Bibles, event journal, scheduler, random state, and spatial state | Partially compatible. Decision envelopes and accepted/rejected/expired proposal records now persist in the snapshot ledger before runtime delivery/consumption, and pending envelopes restore after restart. Accepted proposals can now be committed as active mind intentions with a matching journal event in one durable snapshot transaction. Executing the intended Deed/process effects, resource/time changes, downstream causal events, and spatial projection remains unimplemented. |
| Lifecycle and activation gate | App controller reconstructs Stillness, restores only paused identity-matched saves, and does not expose activation approval/readiness mutation | Compatible and must remain intact. No provider request or world clock start is authorized by this audit. |
| Readiness evidence | Production verifier registry is intentionally empty; arbitrary strings and hand-written success objects are rejected. Node-only test fixtures cannot validate the application build | Compatible safety boundary. Do not add a verifier until it performs real component-specific checks. |
| AI providers, keys, budgets, concurrency | Provider-neutral proposal gateway prototype, durable budget ledger/store, and durable decision-envelope lifecycle now exist. No real provider adapters, credential vault, provider pricing catalogue, or production dispatch configuration are installed. | Partial foundation only. Gateway remains disabled unless explicitly configured, and is not yet wired to runtime decision issuance. |
| Story-to-visual fidelity | Event/spatial primitives exist, but complete event-to-scene/Chronicle rendering and multi-scale visual consequence coverage are not finished | Not ready. No claim that every story event can currently be reproduced visibly. |

## Explicit non-interference rules

1. Provider/model IDs, API keys, token usage, credits, budgets, network status, and orchestration instructions remain outside Mind Bibles, in-world memories, knowledge, events, and prompts.
2. Never store provider credentials in canon, source files, ordinary preferences, localStorage, snapshots, journals, Chronicle, analytics, or logs.
3. Do not add provider calls to `process-resolvers.js`, `runtime.js` process callbacks, map rendering, or canon loading. Provider transport is a separate adapter layer.
4. Never dispatch AI work from camera focus, map selection, entity inspection, or rendering frequency.
5. Concurrent requests must be independent immutable envelopes tied to world and mind revisions. Sort/arbitrate accepted responses by stable world rules, not network completion time.
6. Persist the accepted decision, mind-memory effects, world transaction, causal event, and resulting spatial changes atomically or through a recoverable transaction protocol.
7. A provider failure, missing key, rate limit, timeout, or exhausted budget falls back to deterministic behavior without erasing or freezing a mind.
8. No model-generated text, claim, or animation may bypass decision validation or create authoritative world history.
9. Keep the test-only readiness bypass confined to Node tests. It is not an application capability and must never be repurposed as production readiness evidence.
10. Keep Marrow in Stillness until real production verifiers pass every required gate and the owner explicitly approves first start.

## Required integration sequence

1. Finish deterministic process contracts and process catalogue, including ordinary advancement/time-skip parity, schedule/cancel semantics, entity creation, rollback, replay, and causal ordering.
2. Implement atomic mind-state and decision persistence alongside world transactions.
3. Build the provider-neutral gateway and provider adapters, with encrypted owner-managed credentials, capability declarations, hard shared spending limits, atomic budget reservations, and actual-usage reconciliation.
4. Add bounded concurrent decision dispatch with immutable versioned envelopes, idempotency, timeout/cancellation, stale-response rejection, and deterministic conflict arbitration.
5. Connect model proposals to Deeds and authoritative validation of canon, cognition, knowledge, capabilities, costs, targets, time, and consequences.
6. Integrate every committed event with memory updates, Chronicle, spatial state, and faithful visual scenes. Unrenderable consequential changes must block advancement until a valid presentation path exists.
7. Verify multiple providers/models, many simultaneous minds, prompt isolation, replay determinism, budget exhaustion, provider outages, restart recovery, and older-device performance.
8. Only then implement and pass real readiness verifiers. Keep Stillness and the clock untouched until separate explicit approval.

## Audit conclusion

The existing architecture is compatible with the multi-agent direction when the boundaries above are preserved. The strongest reusable foundations are Mind Bibles/context allowlisting, proposal validation, deterministic process registration, causal event history, spatial projection, durable snapshots, and the lifecycle gate.

There are important unfinished integrations. In particular, there are no real provider adapters or live multi-agent scheduler, no complete production process catalogue, no atomic accepted-intention-to-Deed/action transaction, and no complete story-to-visual pipeline. These are gaps, not reasons to discard the existing foundations. The next work must extend them behind their current boundaries rather than replace them with provider-specific shortcuts.

**World state:** Stillness.  
**World clock:** stopped.  
**Activation evidence:** intentionally incomplete.  
**Production AI dispatch:** not enabled.

## Stillness awakening event

**Approved requirement added 2026-12-17.** The first transition out of Stillness includes one tailored private mental message for every eligible waking mind. It explains the frozen existence, mysteriously dissolved curse, and resulting memory loss. The sender is perceived as a power greater than the recipient; its identity and motives remain unspecified. All pre-awakening memories are cleared, including personal history, relationships, learned facts, acquired knowledge, remembered self-name, social role, and learned language or skills where memory-dependent. The canonical entity name remains an internal identifier but is hidden from the waking mind's context. Present nature remains: body, senses, innate capabilities, instincts, temperament, and other canon-defined non-memory properties. The message must be comprehensible without assuming remembered language and becomes a new post-awakening memory. The Choir receives one message as one distributed mind. The beings retain their canon-defined world-awareness without having erased personal memories silently restored.

This is a consequential world-opening transaction, not presentation-only text. It uses a frozen recipient manifest, atomic save-before-commit, per-recipient prior/next revisions, opaque message IDs, and source fingerprints. Partial message delivery can be resumed only when the wipe state is provably complete; missing canonical Mind Bibles can be reconstructed only when the canonical seed fingerprint matches. Orphaned messages, unsupported event versions, duplicate deliveries, and ambiguous/custom missing state fail closed rather than causing a second wipe. It requires deterministic idempotency, durable save/restore, replay verification, and faithful scene/dialogue/Chronicle projection. The message source, curse origin, caster, and purpose must not be invented. This adds a mandatory first-awakening implementation and readiness requirement; it does not authorize runtime entry, provider dispatch, activation, or clock start.

## Deterministic transaction integration checkpoint

**Implementation update, 2026-12-17.** The runtime now routes ordinary advancement and time-skip batches through one staged deterministic process executor. Both paths support the same entity-update, event, schedule, cancel, and Mind Bible replacement transaction shape. Mind revisions must increase; memory and event-sourced knowledge references must resolve inside the staged causal journal. Resolver replay compares both transaction output and deterministic random-state consumption. Invalid transactions leave staged world and mind changes uncommitted. The validated batch now commits by swapping the complete staged entity registry, journal, scheduler, random stream, Mind Bible collection, relationships, and spatial state in one synchronous boundary; first-awakening recovery uses the same staged-reference commit pattern after its durable checkpoint. This avoids replaying individual mutations into live structures during commit. Spatial state is reduced from the same staged committed events.

Observer thought planting has also been converted to staged event/entity/memory/spatial application. The first-waking module prepares all Mind Bible transitions and a single causal opening event. Runtime applies it before the first clock resume, saves the complete resulting state before entering the active lifecycle when a durable store is present, and detects an existing opening event to avoid duplicate memory wipes or messages. A production first waking refuses to proceed without a durable save store. The new `worldOpening` readiness gate has no production verifier and therefore remains blocked.

Regression coverage covers ordinary/time-skip scheduling and cancellation, bounded-clock backlog retention, due-process draining on map exit, first-waking completeness and idempotency, memory/knowledge removal and retained present nature, private self-identity redaction, atomic entity/mind/relationship creation, relationship updates/removal, and rollback on invalid mind or relationship references. GitHub validation run #641 passed on documentation checkpoint `e8df4753b0ef1ba2bd19452e020c09c87383b405`; implementation validation run #640 passed on code commit `074e64c2013381a80859dd00dc8cc366096a98f5`. Web app workflow #221 passed; APK build run #543 was pending at this checkpoint.

**Known gaps remain:** no production resolver catalogue, no complete type-specific canon schemas for generated entities and relationships, no provider gateway/concurrent dispatcher/budget ledger, no complete decision-envelope persistence, and no full event-to-scene/Chronicle projection. Versioned-provenance entity creation, same-transaction Mind Bible creation, and relationship add/update/remove now run through the shared staged transaction path. Ordinary active process batches now write a validated paused recovery checkpoint before the atomic state swap; a failed save leaves the active clock, queued job, journal, entities, minds, random state, and spatial state unchanged. Map exit checkpoints due batches through the same path, then writes a final paused checkpoint. Time-skip batches remain durably checkpointed before commit. This is transaction-level persistence, not continuous per-frame saving or autonomous world execution. None of this changes Stillness, authorizes production AI, or opens activation.

## Private self-reference and identity redaction

After the awakening wipe, the stable canonical entity ID and canonical name remain internal runtime identifiers, not remembered self-knowledge. Mind context exposes the requesting entity only as `self`; the own name is omitted, memory IDs are opaque, and own-ID references are redacted across perception, world awareness, network perception, and eligible action targets. Decision validation uses these opaque references; the trusted runtime maps an accepted self-target back to its canonical ID only after validation. This prevents slugs or internal routing identifiers from accidentally restoring erased identity or leaking implementation metadata into provider prompts.


## Resolver transaction schema boundary — 2026-12-17

The closed process-resolver registry now rejects transaction output containing fields outside the runtime's supported operation contract: `updates`, `events`, `schedule`, `cancel`, `mindUpdates`, `createEntities`, `createMinds`, and `relationshipChanges`. Every supplied operation field must be an array. The separate `payload` field remains permitted only as an opaque object for resolver metadata; it is not an executable operation and is ignored by the runtime executor. This prevents a resolver from silently returning unsupported instructions or malformed operation containers that might otherwise be ignored by the executor. Runtime-level validation remains responsible for each operation's semantics, causal references, canon eligibility, provenance, and staged effects.

This is a stricter execution boundary, not a production resolver catalogue. No Deed is marked executable by this change; the 106 Deed source entries still require structured eligibility, prerequisites, cost, duration, interruption, outcome, and affected-entity contracts. Stillness, the awakening contract, multi-agent isolation, and the activation gate are unchanged.

## Authoritative revision and response-consumption checkpoint — 2026-12-17

The runtime now persists a non-negative authoritative `worldRevision` in snapshots. Older saves without the field hydrate at revision zero; new saves retain it through restore. Runtime state boundaries advance the revision, including Mind Bible additions, deterministic process batches, observer thought planting, first awakening, scheduling, and elapsed-time commits on map exit. A failed write-ahead checkpoint does not publish staged state or advance the revision; the next successful retry commits the checkpoint revision and in-memory revision together.

Decision envelopes are now created from the runtime's current world revision and the target Mind Bible revision. Creation and response acceptance require the active-world lifecycle. The runtime rejects stale world or mind revisions, maps validated private `self` references back to canonical IDs only after proposal validation, and consumes each issued decision ID once per runtime session to prevent duplicate response delivery. Tests cover legacy-save compatibility, snapshot/restore, successful and failed durable commit revision behavior, matching response acceptance, stale response rejection, and duplicate delivery rejection.

This remains a decision boundary, not a live multi-agent system. Pending envelopes and consumed IDs are currently session-local; there is no restart-safe decision ledger, provider gateway, concurrent dispatch, credential vault, budget reservation/reconciliation, or semantic conflict resolver. The production readiness verifier registry remains intentionally empty, so every production activation gate remains blocked. No production model dispatch or world activation is authorized.


## Durable decision ledger foundation

**Implementation update, 2026-12-18.** A versioned decision-ledger module now validates immutable decision-envelope identity, private `self` context boundaries, unique decision IDs, unique idempotency keys, and one-way pending-to-settled/expired state transitions. World snapshots now include a validated ledger, initialize an empty ledger for new snapshots, reject malformed or contradictory ledger entries, and preserve pending envelopes through the existing two-slot save store. The browser loads the ledger module before snapshot validation. Regression tests cover duplicate IDs/keys, invalid private identity, illegal settlement, malformed completed records, and snapshot save/restore.

**Scope limitation:** This is a persistence-format and invariant foundation, not yet end-to-end runtime integration. The runtime's active decision map and consumed-ID set are still session-local; issuing a decision does not yet atomically persist it through the runtime save path, and accepting a response is not yet one transaction with mind-memory changes, world effects, causal events, and spatial projection. Do not describe restart-safe runtime idempotency as complete until those paths are integrated and tested. The ledger does not dispatch providers, validate model responses by itself, or authorize world changes.


## Durable decision ledger foundation

**Implementation update, 2026-12-18.** A versioned decision-ledger module now validates decision-envelope identity and revisions, the private `self` context boundary, unique decision IDs, unique idempotency keys, and one-way pending-to-settled/expired state transitions. World snapshots now include a validated ledger, initialize an empty ledger for new snapshots, reject malformed or contradictory ledger entries, and preserve pending envelopes through the existing two-slot save store. The browser loads the ledger module before snapshot validation. The main test command includes dedicated ledger regression tests. Tests cover duplicate IDs/keys, invalid private identity, illegal settlement, malformed ledger collections, incomplete completed records, and snapshot save/restore.

**Scope limitation:** This is a persistence-format and invariant foundation, not yet end-to-end runtime integration. The runtime's active decision map and consumed-ID set are still session-local; issuing a decision does not yet atomically persist it through the runtime save path, and accepting a response is not yet one transaction with mind-memory changes, world effects, causal events, and spatial projection. Do not describe restart-safe runtime idempotency as complete until those paths are integrated and tested. The ledger does not dispatch providers, validate model responses by itself, or authorize world changes.


## Runtime decision-ledger integration update

**Implementation update, 2026-12-18.** The durable ledger is now integrated into runtime snapshot creation and staged process checkpoints. Issuing a decision writes its immutable envelope before it is returned to orchestration. Pending envelopes are reconstructed into the runtime after restart. Response acceptance first validates freshness and proposal structure, then durably records only the accepted normalized proposal (not the raw provider response) before consuming the in-memory pending entry. Stale decisions are durably expired. A save failure restores the prior in-memory ledger and leaves the pending/consumed maps unchanged. CI now covers this path with runtime restart and replay tests.

**Remaining atomicity boundary:** The runtime can now record a validated proposal as an active intention and its journal event atomically. It does not yet execute the proposed action. Eligibility, Deed/process resolution, resource reservations, duration, interruption, consequences, memory effects, causal events, and spatial projection must be staged and committed together before an action becomes world history. No provider dispatcher or world activation is enabled.


## Provider budget ledger foundation

**Implementation update, 2026-12-18.** A provider-neutral budget ledger now accounts in integer microdollars, reserves estimated maximum request cost before dispatch, enforces the configured period hard limit across settled spend plus active reservations, and supports settlement, safe release of definitely unsent requests, and uncertain reservations after timeouts where provider billing is unknown. Idempotency keys prevent duplicate reservations. Token usage persistence is allowlisted to numeric token counts; raw responses and arbitrary provider payloads are rejected.

**Scope limitation:** This is the accounting core only. It is not yet connected to a durable orchestration store, provider gateway, model price catalogue, provider usage reconciliation, or a real API adapter. No provider request can be sent through it yet. The owner-approved $10–$30/month target remains a target; no provider has been selected and no spending is enabled.


## Durable provider budget storage

**Implementation update, 2026-12-18.** The provider budget ledger now has a separate two-slot durable store using the existing checksum/read-back/manifest recovery mechanism. Reservations are persisted before dispatch can be attempted, and store write failures leave the previous generation recoverable. Budget state remains orchestration metadata, separate from world events and Mind Bibles.

**Remaining:** connect the store to a provider gateway and real adapters; reconcile actual usage from providers; choose and configure the monthly period/cap; and test concurrent reservations and failover under live provider conditions. The gateway remains unimplemented and dispatch remains disabled.


## Provider-neutral gateway foundation

**Implementation update, 2026-12-18.** A bounded-concurrency proposal gateway now accepts only explicitly ordered provider routes, checks declared capabilities, reserves budget before each attempt, marks transmitted requests uncertain until usage is reconciled, validates model responses against the exact decision envelope, and returns only normalized proposals. Failed/invalid provider responses may fall through to the next explicitly configured adapter. Batch results are returned in stable arbitration order rather than completion order. Idempotency is bound to the full immutable envelope and route. The gateway never commits world state and stores no API credentials.

The app shell loads the gateway and budget modules, but no production adapters are registered and no gateway instance is enabled. This is intentional: provider selection, secure credential handling, real price/usage adapters, runtime dispatch integration, and owner-approved activation readiness are still outstanding. Tests use mock adapters only.


## Durable provider response journal and crash reconciliation

**Implementation update, 2026-12-18.** A separate two-slot response journal now stores only the exact decision envelope, normalized validated proposal, provider/model identity, reservation reference, and allowlisted token usage. The gateway writes this record before settling the budget and before returning the proposal. On restart, it can recover the response, reconcile an uncertain budget reservation, and return the same proposal without repeating a billable provider request. Raw model text and credentials are not stored. Tests cover response replay, interrupted budget settlement, no duplicate provider call, and timeout failover with funds held for uncertain charges.

This closes the gateway-response durability gap for a successful, validated provider response. It does not yet connect the gateway to the runtime's decision lifecycle or atomically commit the accepted proposal into world state. No real provider adapters or live dispatch are enabled.


## Atomic accepted-proposal-to-intention transaction

**Implementation update, 2026-12-18.** The runtime now supports an explicit `commitDecisionProposal` step. It rechecks the original envelope against current world and mind revisions, validates the stored normalized proposal, stages the updated Mind Bible and journal event, advances the world/mind revisions, and writes the complete snapshot before swapping live references. The decision ledger moves from `accepted` to `committed` in that same snapshot. A storage failure leaves the live mind, journal, revisions, and ledger unchanged. Tests cover restart recovery and duplicate commit rejection.

This records a mind's intention; it does not carry out the proposed action. The action remains pending until a complete source-grounded Deed/process resolver can validate eligibility, costs, duration, resource reservation, effects, and rollback. The gateway is still not wired to call this runtime method automatically.


## Deed contract validation and transactional process cancellation

**Implementation update, 2026-12-18.** The compiler attaches a separate execution-readiness result to each source Deed. A strict contract validator requires explicit source references, actor eligibility, prerequisites, exact resource reservations, bounded duration, interruption policy, failure outcomes, effects, a single transaction boundary, complete rollback operations, and a pinned resolver identity. It rejects unsupported fields and does not infer missing values from narrative prose. A structurally valid contract remains non-executable until runtime authorization and the exact registered resolver are independently verified. All current prose-only Deeds remain blocked.

The runtime's existing staged process transaction already applies entity, mind, relationship, schedule, cancellation, journal, and spatial changes to isolated copies, persists a checkpoint, and swaps the complete state only after validation. Cancellation now additionally rejects unknown/non-pending process IDs and duplicate cancellation requests. Tests verify that either error rolls back the parent process, staged event, clock, and pending queue together.

**Remaining action-execution work:** source-grounded resource inventory/accounting and reservation ownership; contract-to-resolver binding and effect conformance; explicit start/complete/pause/resume/cancel/fail state transitions; interruption and compensation semantics; durable reservation records and crash recovery; and end-to-end Deed tests using actual approved contracts. No current Deed has been promoted to executable.


## Expanded activation evidence gates — 2026-12-18

The readiness registry now enumerates 23 required components, including explicit gates for Deed execution, layered memory lifecycle, multi-agent orchestration, provider credential security, time-skip parity, free-look camera controls, geographic realization, map quality, device compatibility, and Chronicle projection. The production verifier registry remains empty; every gate is blocked until a component-specific verifier performs real checks. Unit tests and source presence alone do not satisfy these gates. Stillness and the stopped clock remain mandatory.


## Transactional resource accounting foundation — 2026-12-18

A generic integer resource ledger is now implemented and connected to durable world snapshots and the active runtime. It supports provenance-bound account creation, reserve, commit, and release operations; stable idempotency keys; revision conflict detection; reservation ownership by account and Deed; and checks that prevent negative available balances or double consumption. Runtime writes stage the ledger and event journal together, persist the complete snapshot, and swap live state only after the save succeeds. Stillness rejects writes, and resource data survives restart recovery.

This does not populate Marrow's economy. No resource amounts, inventories, prices, owners, or costs were inferred from prose or invented. No Deed has become executable. The remaining action-execution work includes contract-to-resolver binding, lifecycle state transitions, interruption/compensation rules, effect conformance, and end-to-end recovery tests with individually approved source-grounded contracts.


## Resolver authorization and lifecycle state machine — 2026-12-18

Structured Deed contracts now have an exact authorization check against the closed deterministic resolver registry. Authorization requires a matching compiled Deed ID, a fully valid contract, exact resolver type and version, and exact resolver source-reference equality. A resolver version or provenance mismatch remains blocked.

A deterministic lifecycle state machine now covers ready, running, paused, completed, cancelled, and failed states. It enforces revision-checked transitions, the contract's pause-versus-cancel interruption policy, declared failure-mode selection, monotonic world timestamps, and minimum/maximum active execution duration with paused time excluded. Terminal states cannot be reopened. Tests cover successful authorization, mismatched version/provenance, timing, pause/resume, cancellation, stale revisions, and terminal-state protection.

**Important integration boundary:** lifecycle records are currently a tested engine primitive, not yet persisted in the authoritative world snapshot or atomically coupled to resource reservations and resolver-produced world effects. The runtime must not dispatch these lifecycle transitions as live Deed execution until that integration and recovery coverage are complete. Existing prose-only Deeds remain blocked; Stillness and activation gate remain unchanged.
