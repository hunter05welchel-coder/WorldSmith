# Deed Catalogue Readiness Audit

**Status:** Source audit, not canon. Counts reflect world/20_deeds.md on the baseline commit 08eadb87339a7f1312809b9a1ebe8b59b5ae9431.

## Summary

The file contains **96 canonical entries**: **93 action Deeds** and **3 supporting catalogues**. The catalogues describe targets and ways of making a living; they are not actions themselves.

All 93 action entries contain the standard ten Deed fields. Nine fields have populated values in every action entry. The **Forms** field is blank in all 93 action entries.

This means the catalogue has useful descriptions of actors, needs, motives, costs, durations, failure modes, and consequences, but it is not yet complete enough to drive culturally distinct action execution. The blank Forms field is a systematic gap, not 93 unrelated omissions.

## Action coverage by section

| Section | Action entries |
|---|---:|
| Building | 6 |
| Land and Food | 9 |
| Work and Craft | 5 |
| Trade | 7 |
| Travel and Settling | 8 |
| Family and Bonds | 8 |
| Faith | 5 |
| Magic | 10 |
| Crime | 8 |
| Politics | 6 |
| War and Peace | 6 |
| Knowledge | 5 |
| Beasts | 4 |
| Health and Care | 3 |
| Culture and Leisure | 3 |
| **Total action Deeds** | **93** |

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
| Forms | Blank in all 93 action entries | Must be completed with context-sensitive forms and cultural/material constraints |
| What can go wrong | Populated | Convert to bounded failure conditions and consequences |
| What it changes | Populated | Convert to explicit affected entities and state effects |
| Connected entries | Populated | Resolve to stable canon references and dependency links |

"Populated" means the source field has text. It does not mean the value is already precise, structured, or executable. The runtime must not parse a sentence such as "weeks or months" into a fabricated exact duration.

## What this audit does and does not prove

- It proves that 93 action entries exist across 15 domains and that their Forms fields are blank.
- It proves that the three catalogues are separate supporting entries, not additional Deeds.
- It does not prove that all possible actions in Marrow have been enumerated.
- It does not prove that current prose fields are machine-readable action contracts.
- It does not prove that any Deed has been implemented or tested in a simulation.

The current 93 are a first-pass catalogue. Generic Deeds and supporting catalogues produce many variations, but a coverage review is still needed for ordinary life, care, maintenance, institutions, travel, conflict, and unusual species-specific behavior. Candidate additions must be checked against existing generic actions before new entries are created.

## Recommended completion order

1. Populate Forms for all 93 actions with grounded examples and constraints. Treat examples as possible forms, not mandatory behavior for every person in a culture.
2. Review the three catalogues for missing targets and ensure each catalogue item can be reached through at least one appropriate Deed.
3. Convert the prose into a structured execution schema with explicit unknowns rather than invented numbers.
4. Map every Deed to eligible actor types, prerequisite checks, costs, duration, success/failure effects, and affected entities.
5. Run a coverage audit against households, settlements, factions, institutions, creatures, beings, and the established peoples.
6. Add tests for resource conservation, valid actor eligibility, action interruption, and complete causal effects.

The Deed catalogue must remain extensible. A new situation may require a new Deed, a combination of existing Deeds, or a context-specific form. Do not force every possible event into one generic action, and do not mistake a large list for complete coverage.
