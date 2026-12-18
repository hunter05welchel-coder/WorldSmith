# Simulation Engineering

This directory contains the out-of-world technical design for making Marrow operate as a persistent, autonomous world.

It is not canon. It cannot establish new laws, powers, people, places, or historical events. Canon remains in the numbered files under world/. Hunter's approved product decisions remain in LIVING-WORLD.md. This directory translates those decisions and established canon into implementation contracts.

## Documents

- ARCHITECTURE.md — runtime boundaries, world clock, entity state, Deeds, Currents, AI decisions, persistence, events, rendering, security, and implementation phases.
- MIND-BIBLES.md — persistent identity, inner life, knowledge boundaries, memory, prompt isolation, and species-specific AI mind requirements.
- DEED-READINESS.md — measured audit of the current Deed catalogue and the work still required before actions can be executed safely.

## Current status

**Architecture and isolated primitives.** A pure JavaScript core now provides tested clock, scheduler, entity registry, event journal, deterministic random, and save-envelope validation primitives. It is not yet wired into the app, does not advance Marrow, and is not an active simulation.

The current app is a world-file reader/editor with GitHub synchronization, a 3D map/globe, and calendar/sky presentation. The dormant runtime now supports deterministic, durable skip batches at caller-supplied intermediate world timestamps. It resolves due processes in chronological order, accepts causally scheduled follow-on work, stages entity changes, events, scheduler changes, and random state, and checkpoints each committed batch. A pending target survives restart; a failed batch leaves the last committed state intact. The new `time-lapse.js` presentation clock maps longer intervals to shorter viewing durations (day slower than week, week slower than month, month slower than year) and samples intermediate authoritative timestamps. This is simulation/presentation groundwork, not a finished visible time-lapse: the app still needs to connect the controller to the living map renderer, the complete causal Currents, and the user-facing skip/Chronicle flow. The runtime still cannot create entities during skip batches, and it does not yet simulate a complete multi-year world.

A feature is not considered complete merely because its design is documented. Track each capability separately as documented, specified, implemented, tested, and active.

## Change rules

1. Read the relevant canon and LIVING-WORLD decisions before changing an implementation contract.
2. Keep technical proposals out of the numbered canon files unless they describe an already established world fact or Hunter explicitly approves a canon change.
3. Never silently resolve a conflict between approved decisions and existing canon.
4. Keep runtime saves separate from the public canon repository.
5. Prefer a small, fully tested vertical slice over a large unverified simulation.


## Frosthold household slice

**Status: implemented and awaiting CI verification; not active in the app.**

- Runtime module: `app/src/main/assets/simulation/frosthold-household.js`
- Tests: `tests/frosthold-household.test.js`, invoked by `tests/simulation.test.js`
- Scope: daily food/fuel consumption, configurable severe-cold demand, separate unmet-need counters, and bounded provisioning jobs with reserved inputs, duration, interruption, completion, cancellation/refund, deterministic events, and snapshot/restore.
- Provenance: the household is unnamed and runtime-generated. All initial quantities and rates are scenario inputs, not canon.
- Exclusions: no world clock integration, no app loading, no device-backed adapter, no autonomous work selection, no canon-derived replenishment rates or supply model, no Deed execution, and no Frosthold population simulation.

The module is deliberately pure and isolated. A successful unit test does not make the world active. The bounded work/replenishment action now saves and restores through the two-slot store using a test adapter. The next boundary is to connect the store to Android's Native file adapter and verify process-kill/restart recovery before any app integration or world activation.



## Canonical identity index

**Status: implemented and connected to map pins; not a live simulation.** `app/src/main/assets/simulation/canon-index.js` indexes canonical and retired named entries from the source world files, assigns deterministic IDs of the form `canon:<file-number>:<slug>`, resolves internal references, and preserves map-pin coordinates. WorldSmith rebuilds the index from its parsed source documents; map pins now carry the same entity ID used by the index. Retired entries remain inspectable but are not marked active. Draft entries and out-of-world catalogues/atlases are excluded. IDs are deterministic for the pre-start canon; canonical names are not to be renamed after the living world begins. This index stores source identity only, not mutable world state, AI minds, or an event journal.


## Stillness seed and shared map projection

**Status: constructed in the app; permanently frozen at pre-start time.** `stillness-seed.js` converts the canonical identity index into a validated source-backed snapshot. Its clock is frozen at zero; the journal, processes, and inferred relationships are empty. Every eligible named living person, individual being, named creature, Leviathan, and the distributed Mycel Choir receives a canon-derived Mind Bible. Their pre-start memories remain empty. The map's pins and routes now derive from this same snapshot, carrying the same entity IDs. This joins the map and the simulation's initial source state without starting either one. It does not generate unnamed populations, advance time, run AI, save a live world, or activate the simulation.


## Pre-start Observer focus

**Status: source-record focus is implemented; live inspection and interventions remain locked.** Every indexed canon entry can be opened from its record or map pin in a dedicated focus view. The view shows the stable ID, source facts, map position where one exists, and links to other indexed entities. It explicitly does not claim access to a living mind, private memories, or mutable world state. Planting thoughts and inspecting live internal state remain unavailable until the integrated world and visual simulation are ready to activate.

## Observer primitives

**Status: implemented, tested, and connected to the dormant runtime coordinator; not active in the app.** The Observer module can focus any registered entity by stable ID, inspect its actual stored state and linked event history, and plant a thought into any target category once the world is active. Thought planting creates a journal event with explicit Observer provenance and a target-side record, and becomes a persistent memory input for an entity with a Mind Bible. It does not force the target's later behavior or advance world time by itself. The pre-start UI remains source-only. The cosmic entity renderer, app-wide live focus controls, and active mind-response service remain future work.

## Map rendering performance

The bundled map renderer now selects a low-power profile for constrained hardware, limits initial pixel ratio, adapts resolution to frame timing, suspends while hidden/offscreen, resumes only when page and viewport are visible, handles WebGL context-loss events, and delays the 5.4 MB high-detail terrain payload until the camera approaches the surface. Low-power devices also defer the 2.3 MB material library until close zoom, use a 420-tile budget instead of 900, reduce self-shadow sampling from seven steps to four, and lower material anisotropy from eight to two. Temporary image buffers and object URLs are released, late texture uploads are discarded after teardown, and failed terrain/material loads use retry backoff. Political border shader noise sampling was reduced without changing border classes. The base terrain remains 512×512 and the political raster 1024×1024. These changes reduce avoidable GPU work and startup cost; compatibility fallback for missing WebGL2/DecompressionStream and physical-device performance certification remain open.

## Canonical geography compiler

**Status: source index implemented and wired into the app; full geographic realization remains incomplete.** `app/src/main/assets/simulation/geography.js` compiles canon regions, named places, physical features, routes, political groups, government entries, region-control statements, normalized point pins, and the explicit spatial forms now authored for physical and weather features. It exempts mobile places such as Nine Carts from fixed-pin requirements and refuses to infer borders from pins or territory prose. It checks the terrain Sink diameter: the current 1,000 km frame and 0.034 radius fraction imply 68 km across, within 5% of the approximately 65 km canon Sink. The compiler is loaded during canon rebuild and map entry, with automated coverage in `tests/geography.test.js`.

The map renderer already has a **Realm borders** layer, enabled by default and backed by the eight-class raster. The renderer repairs 14 pixels across 13 tiny inland raster holes only when each is fully enclosed by one realm class. Remaining coastal and mixed-control edge cells stay unassigned and unverified rather than being falsely assigned. The compiler exposes the class meanings and source relationships, but the renderer and atlas are not yet unified through one versioned political geometry source. Drownlands and Ashward reference pins fall just offshore from their expected classes (about 1 km and 22.3 km away), so their coastlines need visual review. The 940 km known-world patch is now centered in the 1,000 km terrain frame with 30 km margins; globe textures crop that patch and coordinate transforms preserve the 1 km-per-world-unit scale. Canon-grounded coastlines, editable region and kingdom polygons, settlement footprints, and complete physical terrain validation remain unfinished. See `simulation/GEOGRAPHIC-REALIZATION.md` for the requirements and acceptance gate.

## Deed source compiler

**Status: implemented and tested as a conservative source compiler; not an action executor.** `app/src/main/assets/simulation/deeds.js` compiles the authoritative file 20 through the same Markdown parser used by Worldsmith. It currently indexes 106 action Deeds and three supporting catalogues, preserves all 434 authored Forms examples, validates the ten source fields, assigns stable Deed IDs, and resolves connected canon references. It extracts explicit currency mentions and only converts an unambiguous exact duration using Marrow's 26-hour day, 32-day month, and 388-day year. Ranges, approximate wording, eligibility, prerequisites, motives, costs, failure modes, and effects remain source text until their semantics can be validated. Every compiled Deed is explicitly marked non-executable. Tests run through the standard simulation suite.

## Mind and decision primitives

**Status: implemented, canon-seeded, and connected to the dormant runtime coordinator; not active in the app.**

- Mind records and context assembly: `app/src/main/assets/simulation/minds.js`
- Strict intention/action proposal gate: `app/src/main/assets/simulation/decisions.js`
- Tests: `tests/minds.test.js` and `tests/decisions.test.js`, invoked by `tests/simulation.test.js`
- Mind records preserve stable entity identity, version, memory and knowledge provenance, cognition mode, and canon-derived fields.
- Context assembly is allowlisted. Ordinary minds receive only their own mind state, supplied perceptions, eligible actions, and acquired knowledge. Beings receive a separate explicit world-awareness channel. Distributed minds receive their own network-perception channel.
- The proposal gate accepts only currently eligible action IDs, approved targets, declared scalar parameters, and knowledge claims supported by the mind's own memory/knowledge IDs. It returns a proposal, never a state mutation.
- Internal metadata keys are excluded from assembled context. Observer intervention provenance is concealed from the inhabitant.
- Exclusions: no AI provider adapter, API-key handling, budget ledger, autonomous mind scheduler, active app runtime, or live world execution. The app loads the modules but does not instantiate or activate the runtime.

Mind records, event history, process state, and world entities now share the same paused snapshot and two-slot save store. The next boundary is a complete event-to-visual projection path and a real end-to-end recovery test on Android. Provider integration comes after those boundaries, not before them.

## Canon-derived Mind Bible seeding

**Status: implemented and tested as a pre-start seeding adapter; no AI provider is connected.** `minds.js` can turn eligible stable canon entities into persistent Mind Bible records. It distinguishes mortal people, individual beings, named creatures, Leviathans, and the distributed Mycel Choir. It excludes the Observer, the collective Ancients reference, historical dead, and retired/unknown individuals. Canon knowledge is marked as belief for mortals; no lived memories are invented before world time begins. Luxna's unique hidden-mind awareness is preserved separately from the other beings' world-wide awareness.

## Durable save foundation

**Status: implemented and connected to the dormant runtime coordinator; native bridge hardened; no live world is running.**

- Save store: `app/src/main/assets/simulation/persistence.js`
- Tests: `tests/persistence.test.js`, invoked by `tests/simulation.test.js`
- Uses two alternating save slots, payload checksums, read-back verification, and a manifest committed only after the new slot validates.
- If the current slot is corrupt, it can recover the previous committed generation. If the manifest is damaged, it can discover the newest valid slot.
- Android's `Native.writeFile` now writes to a temporary file, syncs it, renames it into place, retains a backup during replacement, and returns success/failure. `readFile` can recover that backup after interruption.
- Browser fallback writes now verify the stored value and report failure instead of silently swallowing quota/storage errors.
- Exclusions: the save store is not yet loaded by the app, connected to a complete world save envelope, or tested through real Android process-kill/restart cycles. The browser's localStorage remains a preview fallback, not the intended large-world database.

The next implementation step is to connect the isolated save store to a validated simulation snapshot and test restore across the actual Android and browser lifecycle boundaries.


## Native save adapter

**Status: loaded in the app but dormant; not an active world save.** `app/src/main/assets/simulation/native-adapter.js` adapts the existing synchronous `Native.readFile` and `Native.writeFile` bridge to the two-slot store contract. The app constructs a `marrow-world` save store after the bridge is available. Construction performs no file reads or writes, loads no world state, and does not start the clock. Tests cover successful reads and writes, explicit write failure, and invalid bridge contracts. Android process-kill/restart recovery and full snapshot integration remain unverified.

## Integrated save snapshots

**Status: implemented and awaiting validation; not active in the app.**

- Snapshot contract: `app/src/main/assets/simulation/snapshot.js`
- Tests: `tests/snapshot.test.js`, invoked by `tests/simulation.test.js`
- Combines the frozen world clock, stable entities, relationships, scheduled processes, event journal, deterministic random state, and persistent Mind Bibles into one validated save envelope.
- Rejects duplicate Mind Bibles and minds whose stable entity IDs do not exist in the saved world.
- Saves only validated snapshots through the two-slot persistence store and revalidates them after loading.
- This connects the data contracts in isolation. The app still does not create, load, or run a live world snapshot.


## Deterministic suspended time skips

**Status: first runtime executor implemented and covered by runtime tests; not exposed in the app and not a complete world-process model.** `runtime.skipTo(targetWorldTimeMs, resolver)` only runs while the world is suspended. It processes scheduled work by due time, records events at their resolved world times, allows a process to schedule later causal work within the same requested interval, and advances the clock to the exact requested target only after validation succeeds. Entity updates, journal events, scheduler changes, and deterministic random state are staged so a rejected process does not partially advance the world. The runtime now supports bounded skip batches with a durable checkpoint after each batch, a persisted target/cursor, deterministic random-state continuity, and restoration after process restart. A failed resolver or failed save leaves the previous committed batch intact; the pending target remains available for retry. The caller may continue batches until the exact target is reached. This is still only a scheduler-driven execution foundation: integration with every physical/ecological/social Current and a user-facing skip/Chronicle flow remain outstanding. It does not yet make long skips complete or activate Marrow.

## Unified runtime coordinator

**Status: lifecycle, readiness gate, Observer, mind, decision, scheduler, and save coordination implemented and tested; not activated.**

- Runtime coordinator: `app/src/main/assets/simulation/runtime.js`
- Tests: `tests/runtime.test.js`, included in the simulation test runner.
- It hydrates the canonical Stillness snapshot into one entity registry, world clock, scheduler, event journal, deterministic random stream, relationships, and Mind Bible collection.
- The integrated activation gate requires explicit evidence for world rules, Deeds, ecology, population, minds, Observer, persistence, map projection, visual event rendering, cinematic scenes, shared-state integration, and end-to-end verification. Activation also requires an explicit approval argument.
- Once active, the coordinator owns foreground clock lifecycle, scheduled-process resolution, validated entity updates and journal events, Observer inspection/intervention, mind context, decision validation, and frozen snapshot persistence.
- The visual layer receives presentation frames from the same authoritative registry and journal. It cannot mutate state through presentation reads.
- The app loads the coordinator but does not instantiate or activate it. The existing map remains a Stillness atlas. No readiness flags are asserted and the world clock remains stopped.

The coordinator is a boundary and integration layer, not a claim that the world systems named by its readiness gate already exist. The gate intentionally remains closed until those systems are implemented and end-to-end verified. Failed process resolution is staged before commit, including deterministic random state; a failed resolver leaves the clock, registry, journal, pending job, and random stream unchanged. A validated batch commits by swapping complete staged state references in one synchronous boundary rather than applying individual mutations to live structures. During active foreground advancement, the runtime previews the bounded clock commit, writes a complete paused recovery snapshot for every batch that processes scheduled work, and only then commits the clock and staged state. A failed durable write leaves the prior live and saved generation intact so the same process can be retried. Map exit uses the same write-ahead path for due batches before its final paused checkpoint. This is transaction-level durability, not per-frame saving or an active background world. Paused saves preserve the evidence that opened the gate, and restored worlds cannot resume without that complete evidence. The coordinator restores directly through the validated save store. Stillness snapshots remain Stillness snapshots and cannot be written as live-world saves; adding a new Mind Bible before activation invalidates the previous mind-readiness evidence.

## Authoritative world state and presentation

**Status: approved architecture; not yet implemented as an active runtime.**

The full model is specified in section 23 of `ARCHITECTURE.md`.

Marrow's durable world data is authoritative, and its map, globe, event cards, Chronicle, and close-up scenes are the visual expression of that same world. The runtime keeps a bounded working set, loads entities by stable ID when needed, and uses aggregates for distant or inactive populations where individual detail is unnecessary. Simulation and rendering share the same identities, clock, committed events, and state. A renderer cannot cause world outcomes, and the simulation cannot be activated as an invisible world behind an unfinished visual system.

**Activation gate (Hunter, 2026-12-16):** neither the world nor its live visual representation starts until both are complete and integrated. Isolated modules, tests, and visual previews may be developed while Marrow remains in the Stillness, but they do not constitute a running world. The initial clock starts only after end-to-end verification proves that simulation events are visibly represented and all visual views faithfully derive from committed state. The approved active-foreground clock policy applies after that single integrated start.


## Committed-event presentation projection

**Status: isolated adapter implemented and test suite wired; not connected to the app renderer.** `app/src/main/assets/simulation/event-projection.js` converts committed journal entries into presentation-safe records carrying stable event/actor/target/cause IDs, authoritative world timestamps, structured location, and explicitly supplied presentation data. It copies only declared presentation fields, including allowlisted effect and dialogue properties; unrelated or nested payload metadata is not exposed to the renderer. Events without authored presentation data remain `data-only` rather than receiving invented actions or scenes. Ordered batch projection supports a durable sequence cursor so a view can catch up after being rebuilt.

Tests: `tests/event-projection.test.js`, invoked by `tests/simulation.test.js`. Coverage includes identity and causal preservation, explicit movement/effect/dialogue data, payload isolation, detached projection data, data-only events, cursor ordering, and malformed presentation rejection.

This is the first event-to-view boundary, not the finished event pipeline. The app does not yet publish committed runtime events to this adapter, resolve entity/geometry details for presentation, maintain a renderer subscription cursor, or depict the resulting records in the live map and close-up scenes. It does not open the activation gate or alter the Stillness.


## Expanded activation gate — 2026-12-18

The production readiness registry now requires 23 independently verified gates. In addition to world rules, Deed resolvers, ecology, population, minds, Observer, persistence, map projection, event rendering, cinematic scenes, shared-state integration, end-to-end verification, and world opening, activation now explicitly requires: Deed execution, memory lifecycle, multi-agent orchestration, provider security, time-skip parity, camera controls, geographic realization, map quality, device compatibility, and Chronicle projection.

No production verifier is currently registered. All 23 gates therefore remain blocked. This is deliberate: an implemented primitive, a passing unit test, a successful APK build, or a documentation statement is not proof that a complete production subsystem works. Stillness remains unchanged, the world clock remains stopped, and activation remains unavailable.
