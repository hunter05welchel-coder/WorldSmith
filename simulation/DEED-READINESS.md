# Deed Catalogue Readiness Audit

**Status:** Source audit, not canon. Counts reflect world/20_deeds.md on the current main branch, parsed using Worldsmith's actual Markdown parser rules.

## Summary

The file contains **109 canonical entries**: **106 action Deeds** and **3 supporting catalogues**. The catalogues describe targets and ways of making a living; they are not actions themselves.

The 106 action entries contain the standard ten Deed fields. The Forms field now contains **434 indented examples**, including eight daily-life and care actions and two Mycel-specific actions. The examples are authored possibilities, not exhaustive or mandatory recipes.

This is a substantial authored foundation. It does not mean the Deeds are already executable: most fields are narrative prose rather than structured constraints, and the examples still need a source-consistency, coverage, and implementation audit.

## Action coverage by section

| Section | Action entries | Forms examples |
|---|---:|---:|
| Building | 6 | 29 |
| Land and Food | 9 | 39 |
| Work and Craft | 5 | 18 |
| Trade | 7 | 26 |
| Travel and Settling | 8 | 30 |
| Family and Bonds | 9 | 41 |
| Faith | 5 | 20 |
| Magic | 10 | 35 |
| Crime | 8 | 28 |
| Politics | 7 | 31 |
| War and Peace | 6 | 22 |
| Knowledge | 6 | 26 |
| Beasts | 4 | 14 |
| Health and Care | 3 | 9 |
| Culture and Leisure | 3 | 10 |
| Daily Maintenance and Care | 8 | 48 |
| Mycel Network Actions | 2 | 8 |
| **Total action Deeds** | **106** | **434** |

## Supporting catalogues

| Catalogue | Fields |
|---|---|
| Things That Can Be Built | Homes; Food and water; Work; Trade and travel; Defense; Faith, learning, and care; Hidden things |
| Things That Can Be Made | Tools and goods; Boats and ships; Weapons and armor; Food and drink; Medicine; Tempered and engine work; Writing and art; Forbidden things; What cannot be made |
| Ways to Make a Living | On the land and water; Under the ground; With the hands; On the move; Trade and money; Care and faith; Magic; Service and force; Outside the law; Art and play |

## Field audit

| Field | Current state | Runtime requirement |
|---|---|---|
| Kind | Populated across all action entries | Map to a controlled action domain |
| Who can do it | Populated | Convert to actor eligibility rules without widening the source meaning |
| Needs | Populated | Convert to explicit prerequisites and knowledge checks |
| Why someone would want it | Populated | Map to motives and decision relevance, not an automatic command |
| What it costs | Populated | Identify payer, resource type, amount or unknown range, and timing |
| How long it takes | Populated | Define duration, completion, interruption, and time basis |
| Forms | 434 indented examples across 106 Deeds | Audit source grounding, cultural nuance, local constraints, and possible combinations; examples are not mandatory recipes |
| What can go wrong | Populated | Convert to bounded failure conditions and consequences |
| What it changes | Populated | Convert to explicit affected entities and state effects |
| Connected entries | Populated | Resolve to stable canon references and dependency links |

"Populated" means the source field has text. It does not mean the value is already precise, structured, or executable. The runtime must not parse a sentence such as "weeks or months" into a fabricated exact duration.

## Compiler implementation status

The first source compiler is now implemented at `app/src/main/assets/simulation/deeds.js` and loaded by the app's canon rebuild. It uses the same Markdown parser as the editor and has automated coverage in `tests/deeds.test.js`.

It currently:
- compiles all 106 action entries while keeping the three supporting catalogues separate;
- preserves all 434 indented Forms examples;
- assigns stable Deed IDs and checks for duplicates;
- preserves the original ten field values and records missing fields;
- resolves connected references against the current world files;
- extracts explicit currency mentions without pretending to know the full payment model;
- converts only an unambiguous exact duration, using the approved 26-hour day, 32-day month, and 388-day year.

It deliberately does **not** mark any Deed executable. Actor eligibility, prerequisites, motives, complete resource reservations, interruption rules, failure probabilities, causal effects, and entity-creation rules remain uncompiled. The app retains the compiler output as a source index, not as permission to execute actions.

## What this audit does and does not prove

- It records 106 action entries across 17 domains and 434 authored Forms examples.
- It adds explicit actions for food preparation, sanitation, tool maintenance, water supply, childcare, route maintenance, clothing care, elder care, hospitality, dispute settlement, testimony, Mycel network extension, and corpse colonization.
- It proves that the three catalogues are separate supporting entries, not additional Deeds.
- It does not prove that every possible action in Marrow has been enumerated.
- It does not prove that every example is exhaustive, universally representative, or free of source conflicts.
- It does not prove that current prose fields are machine-readable action contracts.
- It does not prove that any Deed has been implemented or tested in a simulation.

The 106 are a first-pass catalogue. Generic Deeds and supporting catalogues produce many variations, but a coverage review is still needed for ordinary life, care, maintenance, institutions, travel, conflict, and unusual species-specific behavior. Candidate additions must be checked against existing generic actions before new entries are created.

### Special actor coverage: the Mycel

The new Mycel-specific entries explicitly cover network extension and corpse colonization. They preserve the established limits: one mind per connected choir, memory exchange only where threads meet, no return of the dead person's soul, and vulnerability to fire, cold, and dry ground. Exact growth rates, colonization timing, and resource costs remain unspecified. The runtime must not invent these values. Further work is needed to distinguish actions available to a choir from ordinary human household, marriage, labor, and market Deeds.

## Recommended completion order

1. Review the 434 Forms examples for canon consistency, cultural nuance, local geography, and unintended universal claims.
2. Review the three catalogues for missing targets and ensure each catalogue item can be reached through at least one appropriate Deed.
3. Extend the implemented source compiler into a structured execution schema, keeping explicit unknowns rather than inventing numbers.
4. Map every Deed to eligible actor types, prerequisite checks, costs, duration, success/failure effects, and affected entities.
5. Run a coverage audit against households, settlements, factions, institutions, creatures, beings, and the established peoples.
6. Add tests for resource conservation, valid actor eligibility, action interruption, and complete causal effects.

The Deed catalogue must remain extensible. A new situation may require a new Deed, a combination of existing Deeds, or a context-specific form. Do not force every possible event into one generic action, and do not mistake a large list for complete coverage.

## Owner-approved partial execution policy (AI-05)

**Owner decision, 2026-12-17: B — safe partial execution.** When a Deed contains both sufficiently defined and unresolved portions, WorldSmith may proceed only with portions that are independently specified, safe, reversible, and valid under existing canon. Unresolved portions remain blocked.

This decision does not make narrative prose executable and does not authorize agents to fill gaps by intuition. In particular:

- A segment must have an explicit source-grounded definition of its actor eligibility, prerequisites, resource reservation/cost, duration or time behavior, affected entities, and resulting state changes.
- Its required effects must be independently stageable and reversible under a registered deterministic resolver. A label such as "reversible" is not sufficient evidence by itself.
- It must not depend on an unresolved segment, an unverified outcome, or a missing canon rule.
- The system must preserve the original Deed identity and record which segments were staged, committed, blocked, or deferred, with source references and reasons.
- A blocked segment must not prevent a genuinely independent safe segment from being evaluated, but no partial result may be committed if the overall transaction cannot preserve atomicity and causal consistency.
- Costs, resources, time, and consequences must not be charged or applied twice if a partial plan is retried.
- If safe separation or rollback cannot be proven, block the entire Deed rather than guessing.

**Implementation status:** This is an approved policy constraint, not a claim that partial Deed execution is implemented. The current compiler remains a source index; every Deed remains non-executable. A future implementation requires explicit segment contracts, deterministic resolver validation, staged resource accounting, rollback/replay tests, and persistence tests before any segment can execute.


## Structured execution-contract gate

A strict validator now exists at `app/src/main/assets/simulation/deed-contracts.js`. It accepts only a separately authored versioned contract with explicit actor rules, prerequisites, resource reservations, exact duration bounds, interruption policy, failure conditions and outcomes, state effects, transaction boundary, rollback operations, resolver identity, and canon source references.

The validator rejects missing or ambiguous values, unsupported fields, ungrounded rules, unpinned resolvers, and incomplete rollback. It does not infer executable values from the prose fields or the Forms examples. The compiler now attaches an `executionReadiness` result to each Deed. All 106 current Deeds remain **blocked** because no separately authored structured execution contracts have been approved and supplied.

Even a contract that passes structural validation is marked `contract-validated-awaiting-runtime-authorization`, never executable. Runtime authorization, registered resolver matching, atomic effect application, and recovery verification remain separate gates. This is intentional: a schema check must not quietly become permission to alter the world.


## Transactional resource ledger foundation

**Implementation update, 2026-12-18.** A canon-neutral resource ledger now supports explicitly sourced account creation, integer-only reservations, commit/consumption, and release. Every account requires an owner, resource identifier, unit, starting balance, and exact source reference. The engine does not seed resource inventories, prices, quantities, or ownership from assumptions. Reservation checks prevent overspending; committed consumption reduces balance exactly once; release restores availability without consuming the balance. Stable transaction IDs are idempotent, conflicting reuse is rejected, and stale ledger revisions are rejected.

The runtime exposes `applyResourceTransaction` only while active and only when a durable save store exists. It stages the new ledger and causal journal event, saves the complete world snapshot, and only then swaps live state. Failed persistence therefore leaves the live ledger, journal, and world revision unchanged. Resource accounts, reservations, and transaction identities are included in snapshots and runtime recovery. Stillness rejects resource writes.

**Scope boundary:** this is the resource-accounting primitive, not a complete Deed executor. No actual Marrow inventory, ownership, price, or resource quantities have been authored. Existing prose-only Deeds remain blocked. Next required work is contract-to-resolver binding and a full Deed lifecycle with explicit start, pause, resume, completion, cancellation, failure, compensation, and end-to-end recovery tests.


## Resolver authorization and lifecycle state machine — 2026-12-18

Structured Deed contracts now have an exact authorization check against the closed deterministic resolver registry. Authorization requires a matching compiled Deed ID, a fully valid contract, exact resolver type and version, and exact resolver source-reference equality. A resolver version or provenance mismatch remains blocked.

A deterministic lifecycle state machine now covers ready, running, paused, completed, cancelled, and failed states. It enforces revision-checked transitions, the contract's pause-versus-cancel interruption policy, declared failure-mode selection, monotonic world timestamps, and minimum/maximum active execution duration with paused time excluded. Terminal states cannot be reopened. Tests cover successful authorization, mismatched version/provenance, timing, pause/resume, cancellation, stale revisions, and terminal-state protection.

**Runtime integration update:** Deed lifecycle records are now persisted in authoritative snapshots and restored with the world. Registration requires an exact resolver type/version/source match. Starting a Deed stages every declared resource reservation against exactly one existing account matching the declared payer, resource, and unit; missing or ambiguous accounts block the start. The resource ledger and lifecycle state are saved in one snapshot before either becomes live. Cancellation and declared failure release outstanding reservations in that same atomic checkpoint, but only because the contract must explicitly specify those settlement policies. Snapshot recovery preserves both the lifecycle and its reservation state. Resource settlement policy is now a required contract field; resource-bearing contracts must explicitly declare commit-on-completion and release-on-cancel/failure.

**Remaining execution boundary:** completion is still blocked. The deterministic resolver output must next be mapped to each contract's declared state effects, validated against the allowed effect operations and source references, and committed together with resource consumption and the completed lifecycle record. Until that is implemented, no Deed can claim successful completion or apply world-changing effects. Existing prose-only Deeds remain blocked; Stillness and the activation gate remain unchanged.
