# World method notes

> **Out of world — not canon.** Map-drawing rules, record-keeping methods and other working notes that ChatGPT wrote inside the core world files in December 2026. Moved here on 2026-12-21 so the world files read as Marrow itself (Hunter's OK). Kept whole.

<!-- moved from world/03_geography-and-settings.md -->

## Canonical map and scale rules

- The map is a view of Marrow itself, not an illustration or a separate interpretation. The planetary globe, known-world overview, regional map, settlement plan, and close-up terrain are all projections of the same spatial reality.
- Canonical physical geography takes priority over visual composition. Coastlines, islands, elevations, ridges, rivers, watersheds, basins, caves, seabeds, wetlands, ice, and volcanic landforms must agree with the geography, physical laws, climate, and named-place entries.
- All views share one calibrated metric coordinate system. Distances, areas, elevation, slopes, depths, settlement footprints, routes, and travel times must remain consistent at every zoom. Zoom may change detail and representation density, never actual scale or position.
- The known-world map patch is about 940 km across. It is centered inside the 1,000 km terrain frame, leaving 30 km of uncharted frame margin on each side. The 3D globe must crop that same inner 940 km patch and preserve the 1 km-per-world-unit scale; it must not compress the full 1,000 km frame into 940 km. The Sink is about 65 km across. Marrow is about 140,000 km wide, roughly eleven Earth diameters.

## Map representation and uncertainty `[CANON]`

- The physical terrain, political control, claims, disputed areas, historical borders, and underground jurisdiction are separate spatial layers. Never treat one as a substitute for another.
- The current eight-class political raster is an approximate regional-control visualization, not a surveyed or legally exact border map. The canon region-control records remain authoritative when the raster is incomplete or ambiguous.
- A territorial claim is not de facto control. A historical border is not automatically a current border. Underground jurisdiction is not a surface boundary.
- Unassigned or ambiguous raster cells are not automatically neutral territory and must not be assigned to a kingdom merely because it is nearby. A renderer may repair only obvious interior no-data holes completely enclosed by one known class; coastline fragments and mixed-control edges remain unassigned until canon establishes them.
- The Drownlands and Ashward map pins are region reference anchors, not surveyed boundary points. Their current raster offsets must not be corrected by moving the pins without checking the actual coastline and canon.
- Any future vector boundary must have source provenance, a world-time validity interval, and an explicit status such as sovereign control, de facto control, claim, dispute, occupation, autonomy, historical border, or underground jurisdiction. Unknown geometry stays visibly uncertain rather than being fabricated.
- Every physical feature and weather phenomenon must declare its spatial form (line, network, area, volume, or time-varying field) before its renderer representation is implemented. Exact geometry must still be grounded in canon and terrain evidence.

- Political geography must distinguish actual government and de facto control from claims, contested territory, military reach, cultural influence, underground jurisdiction, and historical borders. A claim is never rendered as sovereign control. The Rime Wall is an old Varrow–Pale border, not automatically a current surveyed boundary.
- At the Stillness, Varrow governs the Heartlands; the Mycel actually holds Greyroot despite Varrow's claim; the Deep Clans control the Spine's underground realm; Varrow and the Deep Clans both claim the Sink, which neither holds; the Tide Courts govern the Drownlands while Varrow claims parts of the coast; the Pale Holds govern the Pale; the Ash Concord governs the Ashward; and the Warm Barrens remain no-man's-land.
- Where canon establishes only a broad region, uncertain edge, point pin, or claim, the map must show that uncertainty. It must not invent precise borders, coastlines, rivers, mountain chains, roads, or settlement footprints to make an incomplete map look finished.
- The map's visual style may be rich and detailed, but visual effects must never obscure geographic information or alter the represented world. Political overlays, labels, routes, weather, lighting, and terrain must remain legible and distinguishable.
- The map must remain usable on older phones and computers. Rendering quality may adapt through pixel ratio, antialiasing, level-of-detail, texture streaming, and optional effects, but it may not change canonical geometry, measurements, political facts, or simulation outcomes. Lower-end devices receive simpler rendering of the same world, not a different world.
- The map must be audited at planetary, continental, regional, settlement, and close-up scales, including day/night, seasons, weather, political layers, routes, water, and transitions. Any visual defect that misstates geography, hides a feature, breaks navigation, flickers, tears, clips, or creates inconsistent scale is a defect to fix, not an acceptable artistic variation.


<!-- moved from world/02_cosmology-and-physical-laws.md -->

### Causal discipline

When describing an event, distinguish what physically happened from what caused it and what people believe caused it. A storm may have ordinary meteorological features and still be one of Arc's storms. A clock may drift near strong ichor without time itself becoming ordinary local folklore. A corpse may move through Pall or Mycel growth without the dead person returning. The visible result is not enough to identify the mechanism.

The world should preserve three separate records wherever evidence allows:
- **The event:** what changed in the physical world.
- **The cause:** the actual process, power, action, or combination that produced the change.
- **The account:** what witnesses, scholars, rulers, and later historians believe happened.

This distinction lets Marrow have objective underlying rules while allowing its inhabitants to disagree, misunderstand, conceal, or discover them.


<!-- moved from world/12_history-and-timeline.md -->

### How to read the historical record

A historical event is not complete merely because its date and outcome are known. For each major event, later development should trace the consequences that remain active:

- **Political:** changes to recognized authority, borders, claims, succession, alliances, and legitimacy.
- **Demographic:** deaths, displacement, refuge, migration, family separation, and changes in the distribution of peoples. Record numbers only where a source supports them.
- **Economic:** changes to production, access to resources, routes, prices, labor, taxation, debt, and who controls exchange.
- **Institutional and legal:** new offices, laws, enforcement duties, exemptions, and institutions that gained or lost authority.
- **Material:** ruins, rebuilt districts, altered waterways, fortifications, roads, mines, memorials, and other physical evidence.
- **Cultural and remembered:** songs, commemorations, taboos, names, school teaching, religious interpretations, and deliberate silences.
- **Ecological and supernatural:** lasting changes to land, water, disease, living systems, Seams, relics, and other forces where the source establishes them.

Keep three layers separate: what objectively happened; what surviving records say happened; and what people in a particular place or culture believe happened. A disputed explanation does not make the underlying event uncertain if the event itself is established.


