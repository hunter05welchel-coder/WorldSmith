# Deed Catalogue Readiness Audit

**Status:** Source audit, not canon. Counts reflect world/20_deeds.md on baseline commit 08eadb87339a7f1312809b9a1ebe8b59b5ae9431, parsed using Worldsmith's actual Markdown parser rules.

## Summary

The file contains **96 canonical entries**: **93 action Deeds** and **3 supporting catalogues**. The catalogues describe targets and ways of making a living; they are not actions themselves.

All 93 action entries contain the standard ten Deed fields. All ten fields have content. The Forms field contains **360 indented examples across the 93 actions**, from two to seven examples per Deed, averaging about 3.87.

This is a substantial authored foundation. It does not mean the Deeds are already executable: most fields are narrative prose rather than structured constraints, and the examples still need a source-consistency, coverage, and implementation audit.

## Action coverage by section

| Section | Action entries | Forms examples |
|---|---:|---:|
| Building | 6 | 29 |
| Land and Food | 9 | 39 |
| Work and Craft | 5 | 18 |
| Trade | 7 | 26 |
| Travel and Settling | 8 | 30 |
| Family and Bonds | 8 | 35 |
| Faith | 5 | 20 |
| Magic | 10 | 35 |
| Crime | 8 | 28 |
| Politics | 6 | 25 |
| War and Peace | 6 | 22 |
| Knowledge | 5 | 20 |
| Beasts | 4 | 14 |
| Health and Care | 3 | 9 |
| Culture and Leisure | 3 | 10 |
| **Total action Deeds** | **93** | **360** |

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
| Forms | 360 indented examples across 93 Deeds | Audit source grounding, cultural nuance, local constraints, and possible combinations; examples are not mandatory recipes |
| What can go wrong | Populated | Convert to bounded failure conditions and consequences |
| What it changes | Populated | Convert to explicit affected entities and state effects |
| Connected entries | Populated | Resolve to stable canon references and dependency links |

"Populated" means the source field has text. It does not mean the value is already precise, structured, or executable. The runtime must not parse a sentence such as "weeks or months" into a fabricated exact duration.

## What this audit does and does not prove

- It proves that 93 action entries exist across 15 domains and that all ten standard fields contain content.
- It records 360 authored Forms examples, with at least two examples for every action Deed.
- It proves that the three catalogues are separate supporting entries, not additional Deeds.
- It does not prove that every possible action in Marrow has been enumerated.
- It does not prove that every example is exhaustive, universally representative, or free of source conflicts.
- It does not prove that current prose fields are machine-readable action contracts.
- It does not prove that any Deed has been implemented or tested in a simulation.

The 93 are a first-pass catalogue. Generic Deeds and supporting catalogues produce many variations, but a coverage review is still needed for ordinary life, care, maintenance, institutions, travel, conflict, and unusual species-specific behavior. Candidate additions must be checked against existing generic actions before new entries are created.

### Special actor coverage: the Mycel

The Forms examples do not use the species label Mycel, but the Make an Alliance Deed names the Choir sharing the dead with the Warm Hand. File 07 identifies the Choir as Mycel networks acting together, so this is an existing, source-grounded reference; it now links directly to that faction entry. That single alliance example does not fully define Mycel agency. The Mycel is a distributed fungal network, not a humanoid culture, and many ordinary Deeds do not fit it. Its established agency must still be represented deliberately. Each choir is one mind across miles of soil; connected threads exchange memories; it can move bodies it has grown through; and it trades secrets for bodies. The runtime needs a distinct network-agent capability model and a review of which Deeds, bespoke actions, or Currents apply. Do not force it into household, marriage, ordinary labor, or human market behavior merely to increase its representation in the catalogue.

## Recommended completion order

1. Review the 360 Forms examples for canon consistency, cultural nuance, local geography, and unintended universal claims.
2. Review the three catalogues for missing targets and ensure each catalogue item can be reached through at least one appropriate Deed.
3. Convert the prose into a structured execution schema with explicit unknowns rather than invented numbers.
4. Map every Deed to eligible actor types, prerequisite checks, costs, duration, success/failure effects, and affected entities.
5. Run a coverage audit against households, settlements, factions, institutions, creatures, beings, and the established peoples.
6. Add tests for resource conservation, valid actor eligibility, action interruption, and complete causal effects.

The Deed catalogue must remain extensible. A new situation may require a new Deed, a combination of existing Deeds, or a context-specific form. Do not force every possible event into one generic action, and do not mistake a large list for complete coverage.
