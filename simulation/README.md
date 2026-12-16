# Simulation Engineering

This directory contains the out-of-world technical design for making Marrow operate as a persistent, autonomous world.

It is not canon. It cannot establish new laws, powers, people, places, or historical events. Canon remains in the numbered files under world/. Hunter's approved product decisions remain in LIVING-WORLD.md. This directory translates those decisions and established canon into implementation contracts.

## Documents

- ARCHITECTURE.md — runtime boundaries, world clock, entity state, Deeds, Currents, AI decisions, persistence, events, rendering, security, and implementation phases.
- MIND-BIBLES.md — persistent identity, inner life, knowledge boundaries, memory, prompt isolation, and species-specific AI mind requirements.
- DEED-READINESS.md — measured audit of the current Deed catalogue and the work still required before actions can be executed safely.

## Current status

**Architecture and isolated primitives.** A pure JavaScript core now provides tested clock, scheduler, entity registry, event journal, deterministic random, and save-envelope validation primitives. It is not yet wired into the app, does not advance Marrow, and is not an active simulation.

The current app is a world-file reader/editor with GitHub synchronization, a 3D map/globe, and calendar/sky presentation. It does not yet contain a world-state simulation loop, Deed executor, autonomous mind scheduler, causal event journal, or simulation save system.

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
- Scope: daily food/fuel consumption, configurable severe-cold demand, unmet-need counters, deterministic event records, snapshot and restore.
- Provenance: the household is unnamed and runtime-generated. All initial quantities and rates are scenario inputs, not canon.
- Exclusions: no world clock integration, no app loading, no device persistence, no autonomous work, no replenishment, no Deed execution, no Frosthold population simulation.

The module is deliberately pure and isolated. A successful unit test does not make the world active. The next step is to implement and test a bounded work/replenishment action, then atomic persistence, before any app integration.


## Observer primitives

**Status: implemented and tested in isolation; not active in the app.** The `app/src/main/assets/simulation/observer.js` module can focus any registered entity by stable ID, inspect its actual stored state and linked event history, and plant a thought into any target category. Thought planting creates a journal event with explicit Observer provenance and a target-side record. It does not force the target's later behavior or advance world time. Tests are in `tests/observer.test.js`, included in the simulation test suite. The cosmic entity renderer, app-wide focus controls, full mind-response service, and persistent integration remain future work.
