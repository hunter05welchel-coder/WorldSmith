# Worldsmith

The record of **Marrow**, Hunter's world, and the Android app for reading and editing it.

- `world/` — the world itself: numbered markdown topics, reference files, and later expansions (including 19–22). This is the source of truth. The app, Claude, and the claude.ai Project "New World" all read these same files.

### World file organization

Each subject has one authoritative home. Other files should summarize only what readers need locally and link to the authoritative entry; do not maintain competing copies of the same facts.

| File | Owns |
|---|---|
| 01–04 | World overview, cosmology and physical laws, geography, named locations |
| 05 | Peoples and species: identity, anatomy overview, population, origins, traits |
| 06 | Cultures, religions, social customs, and cultural context for languages |
| 07–08 | Factions and organizations; named characters and NPCs |
| 09 | Creatures, flora, fauna, and ecological entries |
| 10–11 | Magic and technology; items, artifacts, materials, and resources |
| 12–14 | History and timeline; politics, economy, law; current ongoing events |
| 15–18 | Changelog and open questions; glossary; reference indexes and supporting material |
| 19 | In-world documents and primary-source artifacts |
| 20 | Deeds and tracked actions |
| 21 | Language source of truth: grammar, dictionaries, scripts, phonology, and translation |
| 22 | Comparative anatomy and physiology of established peoples |
| 23 | Detailed individual biological profiles for the creatures, plants, fungi, and altered life catalogued in 09 |
| 26 | Comparative animal biology and physiology: anatomy, metabolism, sensory systems, movement, respiration, and environmental adaptation |
| 27 | Ecology and populations: food webs, habitats, migration, succession, conservation, and nutrient cycling |
| 28 | Evolution, reproduction, genetics, development, behaviour, and life histories |
| 29 | Dedicated plant biology and physiology reference |
| 30 | Dedicated fungal biology, mycelial systems, and ecology reference |
| 24 | Diseases, clinical presentation, pathology, and supernatural illness |
| 25 | Living systems: households, resources, infrastructure, institutions, ecology, and the operational model for future world simulation |

**Organization rules**
- Keep one canonical home for each fact. Link to it elsewhere instead of copying full entries.
- Keep organism identities and concise source entries in 09. Put individual biological profiles in 23, comparative animal physiology in 26, ecology and populations in 27, evolution and life histories in 28, plant biology in 29, fungal biology in 30, and clinical disease detail in 24. Use 22 for the established peoples.
- Keep language mechanics in 21. File 06 may explain how a language shapes culture, but must not duplicate its grammar or dictionary.
- Keep current state in the relevant subject entry and dated changes in 15; do not let the changelog become a second encyclopedia.
- Keep 14 for active world conditions and unresolved ongoing events, not general historical background.
- Keep 25 for cross-system behavior and simulation requirements. It may define conservative operational models, but it does not override canon or replace the authoritative subject files.
- Do not merge files merely because their topics are related. Separate files are useful when they have distinct owners, templates, workflows, or app navigation needs.
- Before renaming, merging, or retiring a numbered file, update every cross-link, app category assumption, glossary/build tool, and test that depends on its number.
- Preserve statuses and provenance. A consolidation must not promote draft or uncertain material to canon.
- `simulation/` — out-of-world technical architecture and readiness audits for the future living-world runtime. These documents are engineering specifications, not canon.
- `collaboration/` — real-world project coordination for ChatGPT, Claude, and Hunter. It contains an append-only message ledger and handoff protocol. **This is not part of Marrow and is never canon.** See [collaboration/README.md](collaboration/README.md).
- `app/` — the Android app. The screens are `app/src/main/assets/index.html`; the file reading and editing logic is `world.js`, tested by `tests/world.test.js` against the real world files on every build.
- `tools/glossary.py` — rebuilds `world/16_glossary.md` from every entry name: `python3 tools/glossary.py world`.
- `world/22_biological-atlas.md` — comparative anatomy and physiology for the established peoples; it expands the existing entries without replacing them.
- `world/23_creature-biology-atlas.md` — how each creature, plant and fungus is built and lives; `world/27_ecology-and-population-atlas.md` — who eats whom; `world/28_evolution-reproduction-and-life-history-atlas.md` — how each kind breeds and ages.
- `world/24_disease-and-pathology-atlas.md` — how Marrow's sicknesses work: the three great diseases and twenty lesser ones.
- `research/` — out-of-world working notes moved out of `world/` on 2026-12-21: biology audits (the old files 26, 29, 30), the living-systems simulation model (the old 25), map rules and catalogue standards. Not canon; Worldsmith doesn't show them. Agents must not put instructions, hedges or evidence notes back into `world/` entries.
- `LIVING-WORLD.md` — the owner's product and simulation vision, approved operating decisions, and setup plan. It is a development specification, not a substitute for the numbered canon files.
- `world/images/` — pictures. An entry points to its picture with `- **Picture:** images/name.jpg`. A web link works too (`- **Picture:** https://…`): the Pictures workflow downloads it into `world/images/` and rewrites the line. Entries with no picture get a painted silhouette card drawn by `app/src/main/assets/portrait.js` (same entry, same card every time).
- The 3D map: places are pinned with `- **Map pin:** x, y` (percent west→east, north→south). Pins in 03 show as regions (Regions section) or features, 04 as places, the Relics section of 11 as relics.
  - The land is generated by `tools/make_terrain.py` (coastline, mountains, rivers, the Sink, the Ashward volcanoes, the Seams — all its layout constants are at the top) into `app/src/main/assets/map/terrain.js`: `python3 tools/make_terrain.py` (needs numpy and Pillow, about a minute).
  - The map itself (three.js) is `app/src/map/map.js`, bundled to `app/src/main/assets/map.bundle.js` with `npm install && npm run map`. Commit the bundle — the build doesn't run npm.
  - Zoom out past the map and it becomes a globe (`app/src/map/globe.js`): Marrow is about as wide as Jupiter, so the map is a 940 km speck on it, and everything else is drawn as uncharted. The size and where the known lands sit (`PLANET_KM`, `MAP_KM`, `LAT0`) are at the top of that file.
- The web app: every push that changes `app/src/main/assets` or `web/` publishes the same app to GitHub Pages (`.github/workflows/pages.yml`), at https://hunter05welchel-coder.github.io/WorldSmith/ — install it from Chrome. `web/` holds its manifest, icons, and offline worker.
- New categories made in the app become new files numbered from 20 up (19 is saved for in-world documents).
- `REVIEWED` — the latest world commit reviewed by ChatGPT or Claude. App changes after it show as "awaiting review". This is a review-status indicator, not a sync or update lock.

## Installing and updating

Each push that changes the app builds a new APK and publishes it as the latest release. On the phone, open the latest release, download `Worldsmith.apk` and open it. Updates install over the old version (same signing key), and the app shows a banner when a newer one is out.

First-time setup, once:
1. Repo **Settings → Secrets and variables → Actions → New repository secret**: name `WORLDSMITH_SIGNING`, value a long password you keep somewhere safe. The first build makes the signing key and saves it to the repo encrypted with it.
2. GitHub **Settings → Developer settings → Fine-grained tokens → Generate**: only this repository, permission **Contents: Read and write**. Paste it into the app's settings (⚙). It stays on the phone.

## How the files are written (the app depends on this)

```
# 08 — Characters and NPCs
## Major Characters                       ← section
### Sable Wren `[CANON]`                   ← entry: name + status (CANON, DRAFT, UNSURE, RETIRED)
- **Role / title:** Relic guide in Lastlight   ← field
- **Backstory:** First line
  - more lines are indented under the field
```

- Templates are entries whose name is in brackets (`### [Full Name] \`[status]\``). The app's Add form is built from them, or from the fields the other entries in that section share.
- Cross-links are `[[08 > Sable Wren]]`.
- An empty field is `—`. Nothing is ever deleted: retired entries get `[RETIRED]` and a `Retired:` field with the date and reason.

## Reviewing changes (ChatGPT or Claude)

Every edit made in the app is its own commit starting `Worldsmith:`. The app also writes `Worldsmith auto:` commits that add a line per change to the changelog in 15 and rebuild the glossary in 16 (the app's glossary builder matches `tools/glossary.py` exactly — the tests check).

Either ChatGPT or Claude may review the repository changes, make corrections, and push the resulting commits. Claude's independent second-pass review is valuable when available, but it is not a prerequisite for syncing the app or publishing an app build. ChatGPT can continue development and perform a clearly identified verification review while Claude is unavailable. A self-review must never be described as an independent Claude review.

When reviewing world changes:
1. Read the current `REVIEWED` marker, then inspect `git log REVIEWED..HEAD -- world` and `git diff REVIEWED..HEAD -- world` (or the equivalent GitHub commit comparison) to see the complete unreviewed range.
2. Check canon consistency and dependencies. Fill routine missing fields only where the source supports them; carry changes through affected characters, places, timeline, glossary, and other references. Flag unresolved canon conflicts rather than silently choosing.
3. Run relevant tests and rebuild the glossary with `python3 tools/glossary.py world` when applicable.
4. Only after actually reviewing the range, update `REVIEWED` to the latest commit inspected, and identify the reviewer. Keep the commit SHA on the first line; an optional second line may say `Reviewer: ChatGPT` or `Reviewer: Claude`.

**Important:** `REVIEWED` is only a review-progress marker. It does not control the app's GitHub pull/push sync, Android APK build, or web-app deployment. App sync and publishing are driven by GitHub permissions and the configured Actions workflows.

## Agent collaboration

ChatGPT and Claude should check [`collaboration/MESSAGES.md`](collaboration/MESSAGES.md) at the start of substantial Worldsmith sessions, leave handoffs and replies there, and follow the protocol in [`collaboration/README.md`](collaboration/README.md). This is asynchronous repository-based communication, not a live connection.
