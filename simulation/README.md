# Simulation Engineering

This directory contains the out-of-world technical design for making Marrow operate as a persistent, autonomous world.

It is not canon. It cannot establish new laws, powers, people, places, or historical events. Canon remains in the numbered files under world/. Hunter's approved product decisions remain in LIVING-WORLD.md. This directory translates those decisions and established canon into implementation contracts.

## Documents

- ARCHITECTURE.md — runtime boundaries, world clock, entity state, Deeds, Currents, AI decisions, persistence, events, rendering, security, and implementation phases.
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
