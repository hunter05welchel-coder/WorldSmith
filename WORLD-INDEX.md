# Worldsmith World Index

This file is a navigation guide for the Marrow source files. It is not canon and does not replace the numbered files. The app's entry data remains in `world/`; this index exists to make the repository easier to navigate and maintain.

## Core world reference

| File | Main responsibility |
|---|---|
| [[00 > Marrow: A World Introduction]] | Spoiler-light introduction and short spoken overview for newcomers |
| [[01 > World Overview]] | Canon rules, world premise, time and player relationship |
| [[02 > Cosmology and Physical Laws]] | Creation, beings, physics, supernatural laws and limits |
| [[03 > Geography and Settings]] | Regions, terrain, climate, natural features |
| [[04 > Locations and Important Places]] | Cities, settlements, sites, structures and map pins |
| [[05 > Peoples and Species]] | Peoples, lineages, population and relationships |
| [[06 > Cultures, Religions, and Languages]] | Daily customs, beliefs, rites and cultural language context |
| [[07 > Factions and Organizations]] | Governments, guilds, orders, institutions and groups |
| [[08 > Characters and NPCs]] | Named individuals, beings and character records |
| [[09 > Creatures, Flora, and Fauna]] | Creature, plant, fungus and disease source entries |
| [[10 > Magic and Technology]] | Magic systems, abilities, technology and constraints |
| [[11 > Items, Artifacts, and Resources]] | Objects, relics, leavings, materials and resources |
| [[12 > History and Timeline]] | Objective chronology, eras, events and legends |
| [[13 > Politics, Economy, and Law]] | Government, law, money, trade, labor and diplomacy |
| [[14 > Ongoings and Current Events]] | Present-day situations, tensions, journeys and rumors |
| [[15 > Changelog and Open Questions]] | Change history, unresolved canon and development questions |
| [[16 > Glossary]] | Generated name and term index |

## Specialized references

| File | Main responsibility |
|---|---|
| [[19 > In-world Documents]] | Letters, records, books and documents that exist inside Marrow |
| [[20 > Deeds]] | Actions, milestones and progression records |
| [[21 > Languages]] | Full grammars, dictionaries, scripts and translation rules |
| [[22 > Biological Atlas]] | Comparative anatomy and physiology of the established peoples |
| [[23 > Creature and Flora Biological Atlas]] | Detailed biological profiles for individual creatures, plants, fungi, and altered life; species identities remain catalogued in 09 |
| [[24 > Disease and Pathology Atlas]] | Individual disease records, clinical presentation, pathology, transmission, and treatment limits |
| [[25 > Living Systems Atlas]] | Household life, resources, infrastructure, institutions, demography, and cross-system operations |
| [[26 > Animal Biology and Physiology Atlas]] | Comparative animal anatomy, respiration, circulation, digestion, excretion, sensory systems, movement, and physiological limits |
| [[27 > Ecology and Population Atlas]] | Species interactions, habitats, food webs, nutrient cycling, migration, population dynamics, and conservation |
| [[28 > Evolution, Reproduction, and Life-History Atlas]] | Inheritance, genetics, reproductive compatibility, development, behaviour, speciation, and life histories |
| [[29 > Plant Biology Atlas]] | Comparative plant physiology, resource acquisition, transport, growth, reproduction, and plant ecology |
| [[30 > Fungal Biology Atlas]] | Fungal physiology, hyphae, mycelial organisation, nutrition, decomposition, reproduction, and fungal ecology |

## Where a new detail belongs

- A new people or lineage goes in **05**; its cultural practices go in **06**; its individual biological profile goes in **22**.
- A new creature, plant, fungus, or disease source entry goes in **09**. Preserve each organism's identity, known traits, and concise organism-specific facts there. Detailed individual biology belongs in **23**; comparative animal physiology in **26**; ecosystem and population analysis in **27**; evolution, reproduction, and development in **28**; plant physiology in **29**; fungal physiology in **30**; disease-specific clinical records in **24**.
- Do not use a comparative audit as a substitute for completing individual organism entries. Where a biological process matters to a species, document its actual species-specific mechanism in that organism's profile and link to the relevant comparative reference.
- A new city or named site goes in **04**; its wider region and terrain belong in **03**.
- A named individual goes in **08**; their organization belongs in **07**; their deeds belong in **20**.
- A language's cultural role belongs in **06**; grammar, dictionary, and translation rules belong only in **21**.
- A law, wage, price, tax, trade route, or institution belongs in **13**; its practical system-wide dependencies may be explained in **25**.
- A current crisis belongs in **14**; its historical cause belongs in **12**; unresolved canon questions belong in **15**.
- A document written by an in-world person belongs in **19**, not in the out-of-world collaboration folder.

## Organization rules

1. Keep one authoritative home for each kind of fact. Other files should summarize and link, not duplicate full entries.
2. Keep specialized atlases separate when they require different evidence standards or are used by different workflows. The three biological/medical atlases are one navigational family, not one undifferentiated document.
3. Do not merge numbered source files merely to reduce file count. The app, cross-links, tests, and future tools rely on stable topic boundaries.
4. Use descriptive headings, consistent entry templates, explicit status labels, and cross-links.
5. Distinguish canon, derived values, reference estimates, operational models, and open questions.
6. Update this index whenever a new numbered source file is added or a major responsibility changes.
