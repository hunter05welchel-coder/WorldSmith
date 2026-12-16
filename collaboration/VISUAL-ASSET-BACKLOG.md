# Visual Asset Backlog — Marrow

**Status:** Deferred until image generation is available.  
**Scope:** Replace selected procedural portrait cards with newly generated artwork. This is an out-of-world production checklist, not canon.  
**Do not use Higgsfield. Do not overwrite, rename, or regenerate any existing image asset unless Hunter explicitly requests it.**

## Art direction

All new artwork should share the existing WorldSmith image library's grounded, cinematic dark-fantasy realism: physically plausible materials, lived-in environments, natural atmospheric perspective, restrained color, believable scale, and detailed environmental storytelling.

The images must depict genuinely different places, not the same valley, skyline, or fortress at different times of day. Vary the geography, architecture, composition, camera height, weather, and dominant palette. No text, labels, borders, collages, invented characters, or unapproved lore.

Images are illustrations of already-established canon. Check the relevant source entry immediately before generation. If a detail is not established, leave it out rather than inventing it.

## First geographic image pass

These are region-level establishing images, not replacements for the existing settlement artwork.

1. **The Pale** — A broad, exposed northern tundra under severe cold: wind-carved snow, dark rock, distant high plateau, low winter light, and immense open space. Avoid making this another close-up of Frosthold; its existing image remains untouched. Source: `world/03_geography-and-settings.md`.
2. **The Drownlands** — A hot, wet tidal landscape with flooded lowlands, dark channels, marsh vegetation, storm-heavy sky, and distant stilt settlements. Ground-level or elevated waterline composition; no snow, volcanic mountains, or fortress silhouette. Source: `world/03_geography-and-settings.md`.
3. **The Ashward** — A volcanic region of black slopes, ash-darkened ground, sulfurous haze, and the immense presence of active volcanic terrain. Use a different silhouette and camera language from the Drownlands and Pale. Do not simply recreate Cinderhaven's existing city image. Source: `world/03_geography-and-settings.md`.

Before adding each asset, add or confirm the corresponding `Picture` field on the exact region entry and verify the image path. Keep region panoramas distinct from existing city/settlement pictures.

## Other procedural-card candidates

The current source audit found these named entries without a `Picture` field:

- **Dragons** — Source: `world/09_creatures-flora-and-fauna.md`. Inspect the established biology, scale, and visual details first. Do not infer a generic fantasy dragon design.
- **The Observer** — Source: `world/08_characters-and-npcs.md`. The Observer's nature is deliberately mysterious. Do not create a literal definitive portrait or reveal details the canon says are unknown. Prefer a non-literal, carefully bounded visual treatment only if it can be done without asserting new facts.
- **The Ancients (group)** — Source: `world/08_characters-and-npcs.md`. Avoid inventing a uniform appearance or depicting them as a generic pantheon. Review the individual beings' existing artwork and decide whether a group image is even useful.

These are lower priority than the distinct regional establishing images. Do not fill every procedural card indiscriminately: entries such as laws, historical events, abstract systems, and unresolved concepts may be better represented by the existing generated silhouette.

## Home overview artwork

The WorldSmith home introduction remains available as a text-led banner and the full spoiler-light introduction remains in `world/00_marrow-introduction.md`. The separate spoken-style pitch is included there as well.

A genuine generated overview image may be added later, after the regional artwork has been reviewed for visual variety. No placeholder or manually fabricated image should be presented as generated artwork.

## Completion checks

- Confirm each image is genuinely distinct in geography, composition, and architecture.
- Match the established visual realism without copying an existing image's scene.
- Verify that every new `Picture` path resolves to a real image in `world/images/`.
- Confirm existing image references remain unchanged.
- Confirm procedural placeholders remain as safe fallbacks.
- Run the world tests and Android build before publishing the update.
