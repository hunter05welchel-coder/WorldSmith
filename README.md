# Worldsmith

The record of **Marrow**, Hunter's world, and the Android app for reading and editing it.

- `world/` — the world itself: one markdown file per topic (01–16) plus `reference/`. This is the source of truth. The app, Claude, and the claude.ai Project "New World" all read these same files.
- `app/` — the Android app. The screens are `app/src/main/assets/index.html`; the file reading and editing logic is `world.js`, tested by `tests/world.test.js` against the real world files on every build.
- `tools/glossary.py` — rebuilds `world/16_glossary.md` from every entry name: `python3 tools/glossary.py world`.
- `world/images/` — pictures added in the app. An entry points to its picture with `- **Picture:** images/name.jpg`; the map is the `World Map` entry in file 03, and places are pinned with `- **Map pin:** x, y` (percent across and down).
- New categories made in the app become new files numbered from 20 up (19 is saved for in-world documents).
- `REVIEWED` — the commit Claude last reviewed. App changes after it show as "not reviewed yet" in the app.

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

## Reviewing app changes (for Claude)

Every edit made in the app is its own commit starting `Worldsmith:`. The app also writes `Worldsmith auto:` commits that add a line per change to the changelog in 15 and rebuild the glossary in 16 (the app's glossary builder matches `tools/glossary.py` exactly — the tests check). When Hunter asks for a review:
1. `git log REVIEWED..HEAD -- world` and `git diff REVIEWED..HEAD -- world` to see everything he changed.
2. Fill in the `—` fields the change left blank, carry the change through every other file it touches (characters, places, timeline, glossary), and flag anything that contradicts canon in `15`.
3. Rerun `python3 tools/glossary.py world`, write the commit hash to `REVIEWED`, commit, push, and update the matching docs in the claude.ai Project.
