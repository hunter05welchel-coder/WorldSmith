# Canonical Geography and Physical Realization

**Purpose:** Build the visible, measurable, physically coherent Marrow that the canon describes. This specification governs the geographic data pipeline, the world map, political overlays, and every zoom level. It does not add new world facts.

## Authority

The numbered world files are authoritative. The geographic compiler reads, but never rewrites, them. The live simulation save owns later changes. A rendered mesh, map label, inferred border, or generated illustration can never outrank canon.

Sources:
- `world/01_world-overview.md`: planetary dimensions and world identity.
- `world/03_geography-and-settings.md`: landmasses, seas, regions, physical features, routes, distances, travel speeds, borders, and the 940 km known-world span.
- `world/04_locations-and-important-places.md`: named settlements and sites, regional membership, populations, rulers, and authored point pins.
- `world/07_factions-and-organizations.md` and `world/13_politics-economy-and-law.md`: political entities, claims, government, control, military reach, and current conditions.
- `world/12_history-and-timeline.md` and `world/14_ongoings-and-current-events.md`: historical and current changes that can explain why geography or political control differs from older records.
- `app/src/main/assets/map/terrain.js`: existing terrain raster and physical feature parameters. It is a visual/engineering source, not permission to override a conflicting canon fact.

## Non-negotiable requirements

1. **One world, one geometry.** The globe, known-world overview, regional view, settlement view, and close-up scene are different camera scales over the same spatial database. Never create separate maps whose distances, coastlines, or locations drift apart.
2. **True physical scale.** Distances, area, elevation, slope, depth, travel time, and visible size must share one calibrated world coordinate system. Zoom changes camera distance and detail, never the dimensions or positions of the world.
3. **Canon before visual convenience.** Coastlines, mountains, rivers, basins, islands, the Sink, the Spine, the Rimewater, the Hollow Sea, the Drownlands, the Ashward, the Warm Barrens, settlements, and routes must match their source descriptions and measured constraints. Do not reshape the world to fit a pleasing composition.
4. **Current political reality.** Display the current rulers and governing bodies, actual control, claims, disputed areas, contested sites, autonomous areas, and historical borders as distinct concepts. Do not convert a claim into control.
5. **No invented precision.** A map pin is a point, not an area. Prose such as “territory / reach” is not a polygon. Never turn a point, label, broad region description, or faction claim into a sharp border. Until boundary geometry is authored or otherwise canonically established, show the known control as a region-level status with an explicitly uncertain edge.
6. **Same state as the simulation.** Every visual feature is a projection of the same canon plus current runtime state. A city cannot be shown in two places, a river cannot ignore terrain, and a kingdom overlay cannot contradict the current government state.
7. **Time-aware geography and politics.** The Drownlands coastline and boundary move as the land sinks. Erosion, sediment, water, ice, vegetation, settlement growth, construction, destruction, war, treaties, secession, and conquest update the same spatial state through causal events. Historical borders remain available as dated layers; they do not overwrite current borders.
8. **Unknown is a valid map state.** Uncharted lands and seas remain unknown. The known world is a small corner of a planet vastly larger than it. Do not fill unexplored space with fabricated continents or terrain.

## Scale and coordinate contract

- Canon says Marrow is about Jupiter-wide, roughly eleven Earth diameters, with more than one hundred times Earth's surface area.
- The known mapped world spans about **940 km west to east**.
- Canon says the Sink is about **65 km across**.
- The existing terrain frame declares **1,000 km** and a Sink radius fraction of **0.034**, which implies a terrain Sink diameter of **68 km**. This is within 5% of the approximately 65 km canon measurement and is a useful calibration check, not a license to silently change canon.
- Treat the 1,000 km raster frame as the terrain canvas and the 940 km value as the stated known-world span. The 940 km known-world patch is now explicitly centered inside the 1,000 km terrain frame, leaving 30 km of uncharted margin on each side. The globe coordinate transform uses the full 1,000 km frame scale, while its globe textures are bilinearly cropped to the inner 940 km patch. This preserves 1 km per world unit instead of squeezing 1,000 km into 940 km. A height-mask audit finds positive-elevation land from x=80 to 466 and y=22 to 482 on the 512×512 base grid, or about 756×900 km of land-mask bounds; the 940 km patch includes surrounding water and uncharted margins around this land.
- Existing authored pins use normalized map-frame percentages. They are suitable for locating named points within the current frame but do not by themselves establish latitude/longitude, area, or boundary geometry.
- The world is a planet, not a flat 940 km plane. The known-world regional projection must be georeferenced to the planetary coordinate system. The globe view must preserve planetary curvature and the true scale relationship between the known lands and the planet.
- A local projection may be used for the known-world frame if its distortion is documented and bounded. Distances and areas must be computed geodesically or in a suitable local metric projection, not by treating screen pixels as kilometres.

## Canonical physical constraints already available

- Ossland is the great northern continent.
- The Ashward is a volcanic island chain south of Ossland across the Hollow Sea.
- The Drownlands are a sinking archipelago and marsh coast along Ossland's west side.
- The Pale is at the frozen north; the Spine runs north to south down the middle of Ossland.
- The Sink is in east-central Ossland, about 65 km across.
- The Warm Barrens lie east of the Sink at Ossland's eastern edge.
- The Vell runs from the Spine west through the Heartlands to the sea at Vellmouth.
- The Rime Wall is a ridge across northern Ossland and marks the old Varrow–Pale border.
- The Deep Roads pass beneath the Spine and connect Karrow Deep with the Sink walls and routes toward both coasts.
- Existing travel speeds and authored route lengths are validation constraints. A route whose geometric length cannot support its stated travel time must be flagged for review, not “fixed” by changing the speed or moving a city without canon approval.
- The world is much larger than the mapped corner. Reach keeps the surrounding seas without an attainable far shore; map bounds must not imply that the known region is the whole planet.

## Initial terrain and map-source audit findings

The first raster-level checks establish several useful facts, but do not certify the entire map:

- The positive-elevation land mask occupies x=80..466 and y=22..482 on the 512×512 height grid, approximately 756×900 km of bounding-box extent within the 1,000 km frame. The 940 km known-world patch is centered inside that frame with 30 km margins; the land-only box is smaller because the patch includes surrounding water.
- The Vell's authored terrain sample falls from approximately 2,436 m at its Spine source to approximately −20 m at its coastal mouth. Its broad source-to-mouth gradient is downhill as canon requires.
- The Sink center samples approximately 85 m, while four points just beyond its radius sample approximately 326–775 m. The base terrain therefore contains a real depressed basin rather than only a decorative ring.
- The political raster has 462,764 land samples at its 1024×1024 resolution; 461,552 are assigned to a documented political class and 1,212 are raw unassigned land samples. The live renderer conservatively repairs 14 pixels across 13 tiny inland holes only when each connected hole is fully enclosed by one political class. It leaves the remaining 1,198 cells unassigned and unverified, including coastal fragments and mixed-control edges. No cell is assigned across water or across a boundary between two classes.
- Six region anchor pins directly sample their expected political class. The Drownlands pin is one raster pixel from the nearest Tide Courts cell; the Ashward pin is 22.8 pixels from the nearest Ash Concord cell. At the current 1024 grid over a 1,000 km frame, these are approximately 1 km and 22.3 km respectively, consistent with offshore reference pins but still requiring shoreline inspection.
- The current source catalogue contains eight canon regions, eight authored routes with usable paths, and 24 pinned places out of 25. Nine Carts is intentionally mobile and has no fixed pin. All 21 physical-feature and weather entries now declare a canonical spatial form (line, network, area, or dynamic phenomenon); their actual versioned vector geometry or dynamic field generators still need to be authored and connected to the renderer.

These checks validate a few major anchors and reveal where the next audit should concentrate: coastline and political-mask edges, the missing high-detail tile coverage, the full known-world footprint, and region-by-region terrain fidelity.

## Political geography at the Stillness

The following are source-grounded region-level relationships, not surveyed border polygons:

| Region / area | Canonical political reality |
|---|---|
| Heartlands of Varrow | Governed by the Kingdom of Varrow |
| Greyroot | Varrow claims it; the Mycel actually holds it |
| The Spine | Controlled by the Deep Clans, especially the underground network |
| The Sink | Claimed by Varrow and the Deep Clans; held by neither |
| The Pale | Governed by the Pale Holds |
| The Drownlands | Governed by the Tide Courts; Varrow claims parts of the coast |
| The Ashward | Governed by the Ash Concord |
| Warm Barrens | No sovereign controller; no-man's-land and exile territory |

The political map must also distinguish:
- the Rime Wall as an old Varrow–Pale border, not automatically the present legal boundary everywhere;
- Varrow's claims on the Sink and Drownland coast from its actual administration;
- Mycel de facto control in Greyroot from Varrow's claim;
- Deep Clan underground control from surface sovereignty;
- the Tide Courts' authority over the Drownlands while the sinking coast makes the boundary physically mobile;
- the Ash Concord's nine forge-states and the Pale Holds' clan territories, which are not necessarily equivalent to a modern surveyed national border.

The five principal political entities currently listed are the Kingdom of Varrow, the Ash Concord, the Tide Courts, the Pale Holds, and the Deep Clans. Other factions, houses, orders, guilds, and beings may have local influence without being sovereign states.

## Required spatial data model

Use a stable, versioned spatial database with separate layers:

- **Planet:** radius/diameter, axial orientation, rotation, orbital context, reference ellipsoid, coordinate reference system.
- **Physical geometry:** landmass/coastline polygons, bathymetry, elevation, slope, mountain ridges, volcanoes, rivers, lakes, wetlands, ice, soil, substrate, biomes, faults, basins, and coast processes.
- **Named canon features:** point, line, polygon, or volume geometry with source reference and confidence.
- **Settlements:** point location plus built-up footprint, settlement boundary where known, street/road graph, building footprints, population, and regional links.
- **Political geography:** sovereign area, de facto control, claim, disputed territory, autonomous territory, occupation, historical border, and underground jurisdiction as separate dated geometries.
- **Infrastructure:** roads, tracks, bridges, passes, ports, sea lanes, tunnels, canals, and route closures.
- **Uncertainty/provenance:** every geometry records source, method, date, confidence, resolution, and whether it is canon-exact, derived from explicit constraints, approximate, or unknown.
- **Temporal versions:** effective-from/effective-to world timestamps and causal event IDs. The Stillness snapshot is the baseline; subsequent changes are event-sourced.

Polygons and lines should use a robust standard representation such as GeoJSON for interchange, with a spatially efficient binary representation or tiled mesh for runtime. Do not store a large dense world mesh as a giant Markdown field or one enormous JSON object.

## Construction and validation order

1. **Audit source canon.** Extract every region, feature, named place, route, population, control statement, claim, and explicit measurement. Resolve links and report missing or contradictory spatial information.
2. **Calibrate the existing terrain.** Verify raster bounds, orientation, projection, elevation range, water mask, landmass silhouettes, the 65 km Sink constraint, 940 km known-world span, and all existing point pins. Explain the 1,000 km frame versus 940 km span.
3. **Establish the physical base geometry.** Coastlines and bathymetry first; then elevation, ridges, basins, volcanoes, rivers, lakes, wetlands, ice, and the Drownlands' sinking shelf. Validate hydrology against terrain and gravity.
4. **Fit canonical anchors.** Pins, routes, distances, and travel times must all fit the same metric geometry. Preserve their source values and record discrepancies rather than silently moving them.
5. **Author region geometry.** Build boundaries from actual physical and political constraints. Region borders may follow ridges, rivers, coastlines, watersheds, passes, or surveyed boundaries only where canon supports it. Keep uncertain segments visibly uncertain.
6. **Author political overlays.** Separate control, claim, dispute, and historical boundaries. Start with the Stillness political state and its current rulers. Validate it against the region-control statements and government/faction entries.
7. **Place settlements and infrastructure.** Use authored pins as anchors; add actual footprints, roads, ports, bridges, buildings, and local layouts from canon. Ensure the settlement is reachable and supported by terrain, water, resources, and population.
8. **Connect the live simulation.** Physical and political changes update geometry through causal events. The map renderer reads the same versioned state used by the simulation and time-lapse.
9. **Validate every zoom level.** The planet view, known-world view, regional view, settlement view, and close-up view must share exact positions and scale. Level of detail changes representation density, not world geometry.

## Map audit: perspectives and coverage

Every map area must be checked from several independent perspectives. A pass at one zoom or in one lighting condition does not certify the area.

| Perspective | What is checked | Required evidence |
|---|---|---|
| Physical geography | Coastline shape, islands, elevation, ridges, slopes, basins, Sink, volcanoes, caves, and bathymetry | Canon anchors, terrain measurements, contiguous geometry checks, and visual inspection at multiple zooms |
| Hydrology | River source, downstream direction, gradient, confluences, floodplains, marshes, lakes, coast outlets, and seasonal water | Elevation-following flow checks and seasonal views |
| Scale and projection | Planet diameter, known-world footprint, 940 km span, 1,000 km terrain frame, 65 km Sink, distances, and curvature | Metric calibration report at globe, regional, and local scales |
| Political reality | Sovereignty, de facto control, claims, contested land, underground jurisdiction, historical borders, and mobile boundaries | Comparison against regions 03, factions 07, governments 13, history 12, and current events 14 |
| Settlements | Pin location, built footprint, street layout, building scale, population, terrain fit, and water access | Canon location records and city-level inspection |
| Routes and movement | Road and river continuity, bridges, passes, ports, sea lanes, tunnel entrances, obstacles, and travel-time plausibility | Route graph validation plus terrain-aware travel calculations |
| Climate and ecology | Seasonal snow, ice, vegetation, wetlands, volcanic ash, flooding, weather, and biome transitions | Seasonal/weather combinations and ecological consistency checks |
| Visual readability | Labels, icon collisions, border contrast, route legibility, water/land distinction, lighting, haze, shadows, clipping, z-fighting, texture seams, and flicker | Screenshots at standard camera distances and in all display modes |
| Interaction and accessibility | Touch targets, drag/pinch, zoom limits, keyboard input, focus, controls, selection, label hit areas, and resize/orientation changes | Device interaction tests and keyboard/touch audits |
| Runtime and lifecycle | Loading, errors, pause/resume, tab visibility, offscreen state, context loss, resize, cleanup, and repeated map entry | Automated lifecycle tests and memory/console inspection |
| Performance | Startup time, frame time, memory, texture uploads, draw calls, tile churn, and thermal stability | Low-, mid-, and high-tier device profiles with recorded measurements |

### Coverage matrix

The audit must cover the entire known map, not a handful of attractive screenshots. Divide the terrain into a fixed grid and inspect every cell and every shared edge. Also inspect every named canon feature, region, settlement, route, river segment, political class, island, coastline segment, and transition between land/water/biome/control. For each cell, test:
- planetary overview and globe orientation;
- full known-world view;
- regional view and every neighboring region edge;
- close terrain and local elevation;
- day, night, dawn/dusk, and each seasonal terrain state;
- clear weather and each relevant regional weather condition;
- political borders on and off, including contested claims;
- route overlays on and off;
- labels on and off, including dense-label collision cases;
- entry, exit, resize, orientation change, hidden-tab pause, and return.

Record defects with stable area ID, camera/zoom, display mode, reproduction steps, severity, source evidence, and before/after evidence. Fix the underlying data or renderer rule; do not patch individual screenshots with one-off offsets.

### Performance and graceful degradation

The current map assets have a meaningful cost: the base terrain data uses a 512×512 height grid and 512×512 material masks, political classes use a 1024×1024 raster, the high-detail terrain script is about 5.4 MB, and the material library is about 2.3 MB. Keep the same world geometry while changing only its presentation cost.

Implemented renderer protections:
- A low-power profile is selected for devices reporting four or fewer CPU cores or four or fewer GB of device memory; a narrow/mobile viewport also selects it when reported hardware is six or fewer CPU cores or six or fewer GB of memory (unknown values use a conservative low-power default). It disables multisample antialiasing, uses the default GPU power preference, and caps initial device pixel ratio at 1.0.
- Other devices retain antialiasing and a device pixel ratio cap of 1.35.
- Existing adaptive resolution may lower render scale toward 0.75 when frame timing degrades and restore it gradually up to the device profile cap.
- The low-power terrain renderer caps visible tile instances at 420 instead of 900, shortens terrain self-shadow sampling from seven steps to four, and reduces material anisotropy from eight to two. These affect presentation detail and GPU work only, never terrain dimensions or simulation state.
- Material image buffers are released as each texture channel is assembled; object URLs are revoked, late uploads are discarded after unmount, and failed material/high-detail loads back off before retrying.
- Political border wobble uses one noise-texture sample rather than two; the four directional samples used to detect actual border edges remain intact.
- The render loop stops when the document is hidden or the map leaves the viewport, and resumes with a reset frame clock when visible again.
- High-detail terrain is no longer fetched at map startup. It is requested when the camera approaches the surface; failed loading/decompression uses a five-second retry backoff instead of hammering the loader every frame. On low-power devices, the 2.3 MB material library is also deferred until close zoom. Its temporary image object URLs are revoked, and late texture uploads are discarded if the map has already unmounted.
- Unmount disconnects the visibility observer, removes the document listener, cancels animation frames, and disposes map resources.

These are foundational optimizations, not a completed cross-device performance certification. The renderer still requires a compatibility fallback for browsers without `DecompressionStream` and devices without WebGL2, plus measured profiling on representative older Android phones, low-memory devices, tablets, laptops, and high-end desktops. Never claim universal device support until those fallback and profiling gates pass.

## Acceptance tests

The geographic system is not ready to activate until:
- every canon region and mapped place resolves to one stable spatial identity;
- every existing map pin and route is accounted for, with missing or conflicting data reported;
- the known-world span and Sink diameter satisfy the stated scale constraints;
- route geometry, travel distance, and travel time are mutually plausible under the established travel speeds and terrain penalties;
- physical features obey elevation, gravity, drainage, and coastal relationships;
- current political control and claims match canon, with no claim silently promoted to sovereignty;
- uncertain borders are visibly marked as uncertain rather than fabricated;
- historical and current geometry can be inspected independently;
- zooming from planet to a building never changes the underlying scale or position;
- a time skip updates the physical and political layers in lockstep with the world state;
- map rendering is a projection only and cannot create, delete, move, or politically reassign canon entities.

## Current implementation status

The compiler is implemented at `app/src/main/assets/simulation/geography.js`. It indexes canon regions, named places, physical features, routes, political groups, government entries, explicit region-control text, and existing point pins. It reads the terrain frame and checks the terrain Sink diameter against the canon measurement. It also recognizes the existing 1024×1024 eight-class political raster in `terrain.js`, which the map renderer displays through its **Political regions (approx.)** layer, enabled by default and switchable under Layers. Its legend explicitly states that the raster depicts approximate regional control and that its edges are not surveyed borders. The raster distinguishes the Warm Barrens, Varrow, the Pale Holds, Deep Clans, Tide Courts, Ash Concord, the contested Sink, and Greyroot's Varrow-claim/Mycel-control distinction. This is a raster overlay, not editable vector boundary geometry. Six region pins sample their expected class directly; Drownlands and Ashward pins sample unassigned cells, but their nearest expected territory pixels are approximately 1.0 km and 22.3 km away, respectively. They may be offshore reference pins, so the coastline must be visually inspected before changing either anchor or mask. The compiler does not infer polygons from prose or point pins. It now treats only fixed regions and places as requiring point pins, exempts explicitly mobile places such as Nine Carts, and records spatial-form requirements for physical and weather features separately.

The compiler is loaded and run during canon rebuild and map entry. Automated tests are included in the standard simulation test suite.

**Not yet complete:** the terrain raster has not been proven against every canon landform; the full political raster has not been audited cell-by-cell against all claims and de facto control; region and kingdom vector polygons have not been authored; settlement footprints, streets, and building geometry are incomplete; the 940 km / 1,000 km transform is mathematically calibrated and covered by round-trip tests, but the live globe/map handoff has not yet passed a visual screenshot audit; and no automated screenshot grid or representative-device performance matrix has yet certified all areas and zoom levels. The map must not be called physically or politically accurate or universally device-compatible until these checks pass.


## Review 11 — map audit addendum

The current audit distinguishes automated spatial/data checks from visual inspection. The following findings are verified against the checked-in terrain data, canon entries, renderer source, compiled bundle, and automated test output.

### Geographic and raster findings

- The 1,000 km terrain frame contains a positive-elevation land mask approximately 756 km wide by 900 km tall. This is the current generated raster extent, not a replacement for the separately stated 940 km known-world span.
- The 512×512 base height/material rasters and 1,024×1,024 political raster are present. The 4,096×4,096 height source is divided into 256 streamable tiles. 162 tiles (63.3%) are present; the audit found no missing high-detail tile containing positive-elevation land. The remaining absent tiles are water-only in the current generated mask.
- The Vell's sampled source and mouth elevations descend from approximately 2,436 m to −20 m. The Sink center is approximately 85 m, below the four sampled rim points (approximately 326–775 m). These are checks of the current raster, not a claim that every river bend, slope, or landform has passed visual inspection.
- All eight canon region pins are indexed. Six sample their expected political raster class. The Drownlands pin is about 1 km from its nearest expected class pixel; the Ashward pin is about 22.3 km from its nearest expected class pixel. Both are retained as authored point pins. Neither may be moved merely to make a raster test pass.
- The political raster currently has 1,212 cells marked unassigned that sample as positive when compared with the lower-resolution 512×512 height raster. This is a cross-resolution raster mismatch count, not 1,212 verified neutral territories. The audit finds 594 connected fragments; the largest has 20 cells. All fragments touch a known realm class; non-water-adjacent fragments are limited to one or two cells. The renderer fills only the 14 pixels across 13 inland holes that are completely surrounded by one class. The remaining 1,198 cells stay unassigned and unverified, including shoreline fragments and mixed-class boundaries.
- The political raster generator uses broad procedural terrain/coordinate masks and ordered precedence rules. It is not a canon-authored boundary survey. The overlay therefore remains an approximate regional-control visualization, not a legal or surveyed border map. The visible legend and layer label now disclose that limitation.

The geography compiler also emits a `settlementScale` record for every canon place. Each extracted measurement retains its source sentence, original unit/value, metric conversion, axis interpretation, approximation flag, and historical/current-unspecified status. Greyhallow's across-distance, wall circumference, and river width remain separate measurements; Karrow Deep's shaft width and depth are not conflated; Frosthold's ring extent and Rimegate's wall length are preserved. Vague phrases such as "a few hundred yards" are deliberately not converted into a false exact number. Map detail cards display the first explicit dimensions and the canon's notable-building/district text, while making no claim that those names have exact map coordinates.

The selected-place card now hides the political legend while open and restores it when closed, avoiding a known bottom-edge overlap on mobile screens. Layer toggles respect the selected-card state.


### Canon structure and scale findings

The current map has named settlement anchors, an urban terrain mask, labels, routes, and political-region shading. The geography compiler now extracts explicit settlement dimensions from canon Layout fields, converts them to metres, preserves axis/approximation/temporal status, and passes scale summaries plus canon-named notable buildings/districts into the settlement detail cards. This is descriptive scale data, not generated geometry. The map still does **not** contain complete settlement footprints, street networks, building footprints, or canon-scale 3D architecture. A named point is not a city boundary, and a regional raster class is not a building or a kingdom polygon.

The canon location entries already contain useful explicit dimensional constraints, including:
- Greyhallow: about three miles across within a wall nine miles around; the Vell is about 300 yards wide; four old stone bridges and the iron Engine Bridge; about 24,000 buildings, forty bell towers, and 300 foundry chimneys.
- Cinderhaven: terraces about two miles wide and two miles from the water to the highest terrace.
- Saltmere: about two miles along tidal flats, with boat channels and clustered stilt houses.
- Karrow Deep: a shaft about 300 yards wide and 1,000 yards deep, with thirty-odd rings.
- Lastlight: about a mile of settlement along the Sink rim, no more than a few hundred yards back from the edge.
- Vellmouth: about a mile across; the Coldhouse is separately described as a roughly 150-yard square fortress.
- Frosthold: a ring of turf-and-stone walls about half a mile across, with approximately 400 turf houses.
- Rimegate: a stone wall about 400 yards long.

These measurements can drive physical dimensions. They do not, by themselves, specify every building's local coordinates, orientation, exact footprint, or height. Those missing placements must be encoded from canon before detailed geometry is treated as exact. Horizontal distances must use the map's kilometre scale. The existing terrain display vertically exaggerates elevation by its documented factor; any structure pass must account for that presentation transform instead of accidentally applying inconsistent scales.

### Renderer audit and fixes

The editable renderer source had fallen behind the compiled bundle. The bundle contained performance protections that a fresh source build could have lost. The source has now been brought forward to include:
- device-aware low-power rendering and bounded pixel ratio;
- render suspension while hidden or off-screen;
- WebGL context-loss recovery;
- a ResizeObserver fallback;
- close-zoom-only high-detail terrain and material requests;
- five-second retry backoff for failed high-detail loads;
- temporary image URL revocation and rejection of late GPU texture uploads after teardown;
- queued pause/resume handling while the renderer is still loading;
- cancellation of the delayed distant-asset load on unmount;
- reduced political-border shader noise sampling.

The compiled bundle's political layer and legend were also updated to show **Political regions (approx.)** and the uncertainty note. Map-quality tests now inspect both editable source and the checked-in bundle so the main performance protections cannot silently disappear from one side.

The source-to-bundle regeneration was verified end to end in GitHub Actions run #349: the editable source rebuilt the bundle, the complete test suite passed, the generated bundle was committed, and the Android APK build and publish steps succeeded. Bundle-only commits are excluded from the APK workflow trigger, preventing a rebuild loop.

### Multi-perspective audit still required

The data tests now inspect the complete base terrain and political rasters, all declared high-detail tile coverage, region anchors, routes, and important physical checks. They do not yet constitute a visual camera audit. Before calling the map visually audited, capture and inspect the following views, then record and fix each defect:

1. Planet/globe view: full world placement, projection, poles, coastlines, and map-to-globe transitions.
2. Whole-world oblique view: all coastlines, islands, mountain spine, Sink, Ashward, and map-frame edges.
3. North-to-south and east-to-west orthographic sweeps: regional adjacency, river continuity, coast/land seams, and political overlay alignment.
4. Each of the eight regions: overhead, low oblique, horizon-level, and close terrain views.
5. Every named settlement: map anchor, approach from each cardinal direction, overhead footprint, street/building scale, and terrain intersection.
6. Day, night, dawn, dusk, each season, fog/cloud, and weather states: z-fighting, lighting seams, disappearing labels, and atmosphere clipping.
7. All zoom/LOD transitions and map/globe handoffs: tile seams, popping, texture changes, floating objects, and camera clipping.
8. Narrow mobile portrait, mobile landscape, low-memory/low-core devices, tablets, and desktop: frame time, memory, load time, input latency, and recovery after backgrounding or context loss.

No visual screenshot grid or representative-device certification has been completed in this pass. Do not report those checks as passed until the images and device measurements have actually been inspected.


### Globe and terrain-frame scale

The globe's known-world patch and full terrain frame now have separate scale constants: 940 km of known world inside a 1,000 km terrain frame, leaving 30 km of frame margin on each side. Globe texture baking samples the centered inner patch instead of stretching the full terrain frame, and globe-to-map coordinate transforms use the full-frame scale. This preserves the canon patch width without compressing the terrain.

### Source-to-bundle build integrity

The Android build workflow now runs the editable map source through `npm run map`, tests the generated bundle, and commits the regenerated `map.bundle.js` when it changes. Its path filter excludes bundle-only commits so that the generated artifact does not trigger an endless rebuild loop. The validation workflow also builds the map before running map-quality tests. This closes the previous gap where source changes could leave the checked-in renderer stale. The next successful workflow run must still verify this automation end to end.


## Review 12 — renderer integration boundary

This pass inspected the live app entry point, map mount contract, simulation runtime, event projection, and the latest validation workflow. It records an integration boundary so future work does not mistake isolated modules for a connected world.

### Verified connection state

- The canon rebuild creates `S.geographyAtlas` with `WorldSimulationGeography.build(...)`. The living map view rebuilds that atlas after loading the terrain source.
- The current `WorldMap.mount` call receives authored `pins`, `routes`, saved camera view, and UI callbacks. It does not receive the geography atlas, a versioned spatial-state snapshot, or a committed-event stream.
- `simulation/runtime.js` is an isolated coordinator. Its required readiness list names map projection and event rendering, but the app entry point does not load or instantiate that runtime.
- `simulation/event-projection.js` validates and projects committed journal records into presentation-safe data. It is not loaded by the app and does not itself update Three.js objects.
- The current renderer therefore displays canon-backed terrain, authored map pins/routes, labels, and the approximate political raster. It does not yet animate committed world events or derive current settlement, infrastructure, or political geometry from mutable world state.

### Consequence for the next implementation pass

Do not add a second geography source or generate geometry from prose. The next integration must introduce one explicit, versioned spatial-state contract between the simulation runtime and map renderer. It must:

1. Carry stable feature IDs, geometry type, metric coordinates, elevation datum, valid-time interval, source/provenance, confidence, and whether geometry is canon-authored or simulation-generated.
2. Keep sovereign control, de facto control, claims, disputes, historical borders, and underground jurisdiction as separate typed layers.
3. Accept only committed events and update spatial state through validated reducers; presentation may animate those committed changes but may not invent them.
4. Preserve authored point pins as anchors only. Settlement envelopes may use explicit canon dimensions, but streets, building locations, wall paths, and exact footprints require sourced geometry or clearly marked non-canon generated state.
5. Project the same spatial state at globe, regional, settlement, and close-up scales, with LOD affecting rendering cost only and never geographic truth.
6. Keep the current Stillness/activation gate closed until the runtime, persistence, renderer projection, event playback, and end-to-end tests are connected.

### Validation status

The latest repository validation run at this review point is GitHub Actions run **#422**, commit `db26f6f8ef000ae2cebac7edb3f898d56e2df590`. Its map-source build, JavaScript syntax checks, world tests, and simulation tests all completed successfully. This confirms the checked-in source/build/test pipeline, not visual camera correctness, runtime-to-renderer integration, or representative-device performance. Those remain open gates.


### Review 13 — first spatial-state integration

A versioned spatial-state module now exists at `app/src/main/assets/simulation/spatial-state.js` and is loaded by the app. The canon geography atlas seeds it with fixed-place point anchors only, converting authored normalized map pins into the 1,000 km terrain-frame coordinate system. The 3D map receives this state and uses those stable-ID anchors to place the matching canon settlement markers. The map validates the frame contract before rendering.

The state schema records world/canon revision, coordinate frame, world time, event cursor, geometry type, layer, valid-time interval, provenance references, confidence, and status. It distinguishes sovereignty, de facto control, claims, disputes, historical borders, and underground jurisdiction as separate layers, but does not manufacture polygons for them. Committed spatial mutations are sequence-checked and cannot create, overwrite, or remove canon-owned geometry. Updates and removals close validity intervals instead of erasing prior geometry, preserving historical queries. Point, line, and explicitly closed polygon geometry are currently supported; volume geometry is deliberately rejected until a real 3D surface schema is defined.

Tests are included in `npm test` and CI syntax validation. This is the first live app connection for canon place anchors, not yet a dynamic-world renderer: simulation runtime events are not currently wired to spatial-state reducers, mutable features are not yet persisted in the world save, and construction/destruction/settlement evolution is not yet animated or rendered. The activation gate remains closed.


### Review 14 — runtime event and save integration

The isolated simulation runtime now owns a spatial-state instance alongside its entity registry and event journal. Every committed event advances the spatial event cursor; events carrying a validated `payload.spatialMutation` can add, update, or retire simulation-owned geometry. The same reducer path is used during ordinary scheduled advancement and bounded time-skip batches. Updates and removals close the previous valid-time interval, retaining earlier geometry for historical reconstruction. Failed process resolution remains staged and cannot partially commit spatial changes.

The save envelope now optionally stores the versioned spatial state and validates its world ID, canon revision, frozen world time, journal cursor, coordinate-frame contract, feature provenance, geometry, and non-overlapping feature-version intervals. Runtime snapshots, exit checkpoints, time-skip intermediate checkpoints, and restored runtimes preserve this state. Legacy snapshots without the optional field remain readable and initialize an empty spatial state at their saved clock and journal cursor.

The runtime presentation frame exposes the same spatial state to a future renderer adapter. Tests now exercise a committed construction-like point event during normal advancement and another during a multi-batch time skip, including restoration and exact time/cursor alignment. GitHub Actions validation run **#440** passed, including map bundle build, JavaScript syntax checks, and the full `npm test` suite.

**Remaining integration boundary:** The app currently seeds and passes canon-authored settlement anchors to the 3D map, but it still does not instantiate the living runtime or stream its mutable spatial state into an already-mounted map. Simulation-generated point/line/polygon features therefore persist and appear in runtime presentation data, but they are not yet drawn in the app. Buildings, walls, road geometry, political polygons, terrain deformation, and dynamic map updates remain unimplemented until their geometry is sourced or generated by explicit simulation systems. The world remains in Stillness; this work does not open the activation gate.


## Review 15 — spatial event and causal lookup efficiency

The spatial event reducer now supports `applyCommittedEvents`: it clones and validates the spatial envelope once for an entire runtime advancement batch, then applies each committed event in journal order using temporary feature-ID and active-version indexes. Single-event callers retain the original `applyCommittedEvent` API and behavior.

Ordinary foreground advancement and bounded time-skip advancement collect spatially relevant committed events and apply them once per advancement batch. Events without spatial mutations still advance the spatial journal cursor and world timestamp exactly as before. Historical geometry intervals, canon ownership protection, provenance validation, and rollback-on-failure are preserved.

The event journal now maintains an internal event-ID Set and exposes `has(eventId)`. Causal validation uses this membership lookup instead of rebuilding a Set from a cloned full journal for every event. The journal's persisted representation and event identities are unchanged.

Regression tests compare batched spatial application against sequential application byte-for-byte, verify historical update/removal intervals, verify failed batches leave their input unchanged, and verify indexed journal membership. Validation workflow run #448 passed, including map build, JavaScript syntax checks, and the complete world/simulation test suite.

This is an implementation-level efficiency improvement; no runtime benchmark or device-level performance certification is claimed. Activation remains closed.

## Review 16 — mutable spatial geometry renderer

The mounted 3D map now accepts versioned spatial-state replacements through its setSpatialState(state) API. The initial state is rendered at mount; later calls update the same scene without remounting the globe or rebuilding canon-authored pins.

The renderer validates the spatial envelope against the shared spatial-state validator when available and rejects updates for a different world or canon revision. It filters features by their valid-time interval at the supplied world timestamp. Stable feature IDs are used to retain unchanged render objects, replace changed geometry, and dispose removed or superseded geometry. Canon point anchors remain represented by the existing canon pin layer and are not duplicated.

Current geometry presentation:
- Points render as small terrain-positioned markers.
- LineStrings render as terrain-following line geometry, sampled along longer segments at a bounded interval.
- Polygon rings render as terrain-following outlines. Polygon fills are deliberately not generated yet; fill triangulation, holes, and surface conformity need a separately validated implementation before they can represent political or physical areas.
- Layer-specific restrained colors distinguish physical features, settlements, infrastructure, sovereignty, de facto control, claims, disputes, historical borders, and underground jurisdiction.

The renderer does not infer geometry, add labels, convert claims into control, or generate borders. It only displays supplied versioned features. Its stats now report the number of active spatial render objects.

**Integration boundary:** The app still does not instantiate the living runtime or automatically forward each runtime presentation frame to setSpatialState. The new API establishes the rendering side of that bridge; a lifecycle-safe runtime-to-map presentation adapter remains the next task. No map activation or simulation activation occurs. No device-level performance benchmark or full visual audit is claimed.

## Review 17 — guarded runtime-to-map presentation bridge

A reusable presentation bridge now connects the runtime's committed presentation frame to the mounted map's setSpatialState interface. It is loaded by the app but is deliberately not instantiated by the current UI. This separates implementing and testing the bridge from approving activation or starting the living world.

The bridge requires an explicit map-active predicate. It refuses publication unless both the runtime lifecycle and presentation frame report active presence in Marrow, and it refuses advancement when the map is not the active view. It validates the spatial state, verifies that frame and spatial clocks/world IDs agree, locks the mounted connection to one world and canon revision, and rejects backward world-time or event-cursor movement. Unchanged frames are not resent. Map updates receive detached copies rather than mutable runtime state.

The bridge exposes explicit publish/after-commit and guarded advance methods. It does not poll, create a runtime, approve activation, enter Marrow, or perform background catch-up. A caller must publish after a successful committed operation while the living map is active. Disposal prevents later publication.

A dedicated regression suite covers Stillness rejection, active publication, duplicate suppression, detached state, map-inactive advancement rejection, exact clock delivery, stale-frame rejection, world identity locking, and disposal. The module is loaded after the runtime in the app entry point, but no runtime instance or bridge instance is created by the app. Therefore this change does not start the world or alter the activation gate.

**Validation boundary:** GitHub Actions validation run #457 passed on commit `792de43214be8b178b9ff9b759b1c46644366de1`, including the new bridge regression suite and full project validation. Web-app build run #135 also passed. Android APK build run #395 completed source compilation and logic tests and was still in the signing/build stage at the time of this record. Passing tests establish bridge contract behavior, not end-to-end living simulation. Lifecycle wiring, save/restore UI, time-lapse orchestration, visual event playback, authored spatial geometry, and the multi-perspective visual/device audit remain separate work. Activation remains closed.

## Review 18 — Game-style free-look camera

- Reworked the mounted map camera's drag rotation so looking around rotates in place instead of orbiting around a distant fixed target. The previous OrbitControls pivot made the view feel like a spectator camera aimed ahead of the user.
- Preserved damped rotation, existing touch and mouse bindings, panning, zoom, compass orientation, and scripted fly-to transitions.
- Rotation is distinguished from pan and dolly by comparing camera/target movement and camera distance around the controls update. The camera position remains fixed during a pure look rotation; panning still translates the view and zoom still changes distance.
- Removed the automatic vertical pull that continually dragged the look target toward terrain. Camera pitch now remains where the user points it; the camera itself is still constrained above terrain.
- WASD movement remains ground-relative, while the view direction is independently controlled. No player avatar or first-person character controller is implied by this map-camera change.
- This is a camera-control behavior change, not a full visual audit. Device testing and touch-feel tuning are still required; no claim of device-level validation is made here.
- Activation gate remains closed.

## Review 18 — Corrected game-style free-look camera

- Replaced the initial camera adjustment with a tested camera-rig transform. OrbitControls' orbit result is rebased into an in-place view: pure rotation preserves camera world position and changes the actual look direction.
- Pan is retained as a translation of camera and target. Dolly/zoom moves the camera along the new viewing axis and preserves the target. These operations are treated independently rather than collapsing all camera movement into an orbit around a distant pivot.
- The transform is isolated in `app/src/map/camera-motion.js` and covered by `tests/camera-motion.test.js` for pure rotation, pan, dolly, invalid vectors, and zero-length orbit protection.
- Existing damped OrbitControls input, touch/mouse bindings, terrain floor constraint, and scripted fly-to transitions remain in place.
- Automated validation for the intermediate camera transform commit passed, including map bundle build and complete tests. The follow-up commit that adds the dedicated camera transform tests is awaiting its own CI run at the time of this note.
- No Android device feel/sensitivity test or multi-perspective visual audit is claimed.

## Review 19 — Lifecycle-aware bootstrap and durable suspended restore

- Added `lifecycle-controller.js` as a narrow app-shell boundary. It creates the runtime from a validated Stillness seed when no mutable save exists, and restores only a previously activated, suspended runtime.
- Restore requires exact world ID and canon revision matches. A mismatch blocks restoration rather than mixing a saved world history with changed canon. Only paused snapshots are accepted from durable runtime storage.
- The controller intentionally does not expose activation approval or readiness-evidence mutation. It never starts or advances time on app foreground. Explicit map entry is required to resume an already-approved paused runtime; background/page-hide suspends an active runtime and checkpoints it.
- `index.html` loads and initializes the controller against the Android native file adapter and existing two-slot checksummed save store. Browser visibility/page-hide events request suspension. Android `MainActivity.onPause()` explicitly calls the page background hook before pausing the WebView; `onResume()` resumes the WebView and notifies the page without resuming Marrow. Leaving the map route also requests suspension.
- Stillness is reconstructed from canon and is not written as mutable runtime state. The live save store remains dormant/empty while Marrow remains in Stillness. No current UI path can approve activation or enter the living world.
- Added lifecycle tests for Stillness no-op behavior, no activation API exposure, paused save/restore, explicit map entry, background checkpoint, foreground non-resume, no offline catch-up, and world/canon mismatch rejection.
- Existing two-slot generation/checksum/manifest recovery remains unchanged. Runtime restore now accepts expected world/canon identity constraints.
- This is lifecycle and persistence integration, not proof that all simulation systems are ready. The activation gate remains closed. The runtime-to-map advancement/presentation loop is still not enabled.


## Review 20 — Corrupt-save protection

- Save-store inspection now reports whether any durable save bytes exist and identifies invalid manifest/slot files.
- Lifecycle bootstrap refuses to silently reconstruct a fresh Stillness runtime when save bytes exist but no valid generation can be recovered. This prevents a corrupt save from being mistaken for an empty store and later overwritten.
- Added a regression test proving corrupt runtime data blocks bootstrap instead of replacing potentially recoverable history.
- Validation run #480 passed on source commit `e5d1b4236b783cb073139a92e489b422a6cf6a7c`, including map bundle build, JavaScript syntax checks, camera transform tests, lifecycle tests, runtime tests, snapshot tests, persistence tests, and the full existing world/simulation suite.
- Android APK build for the latest source and web deployment were queued at the time of this documentation update. Earlier APK run #396 passed for the camera-only source commit; it does not validate the later lifecycle changes.
- No device-level camera benchmark, on-device lifecycle interruption test, or live-world activation is claimed.


## Review 21 — Native Android lifecycle handoff and app-shell validation

- Android `MainActivity.onPause()` now invokes `window.__appBackground()` and waits for its JavaScript evaluation callback before pausing WebView timers, allowing the synchronous native save bridge to finish first. `onResume()` resumes the WebView and invokes the existing page foreground hook. The foreground hook refreshes/syncs only; it never enters Marrow or catches up elapsed offline time.
- Map-route navigation and Back navigation request a runtime suspension before leaving the mounted map route. Browser visibility and page-hide hooks remain as additional safeguards.
- Added an app-shell syntax regression test that compiles every inline JavaScript block, catching errors that map/simulation module syntax checks cannot see.
- Validation run #485 passed on source commit `5529445f5fbd5357d14a76a60fc43177b1588ddf`, including map bundle generation, JavaScript syntax checks, inline app-shell syntax, camera transform tests, lifecycle-controller tests, runtime/snapshot/persistence tests, and the full existing world/simulation suite.
- Latest APK build for the Android lifecycle handoff was queued after the validation run. Device testing remains required to verify actual Activity/WebView lifecycle ordering and durable writes under process termination.
- The living runtime is still not started by app initialization, map opening, foregrounding, or navigation. The app shell has no activation approval or readiness-mutation API.


## Review 22 — Zoom-aware camera movement and mounted-map lifecycle guard

- Fixed the close-zoom movement slowdown at its source. OrbitControls scales pointer panning in proportion to camera distance, while keyboard movement previously used the same linear distance multiplier. Both caused map navigation to become sluggish as the camera approached the terrain.
- Pointer pan now uses a bounded square-root compensation relative to a 90-unit reference distance, capped at 10×. Keyboard movement uses the matching square-root distance curve below the reference zoom and preserves its existing linear speed at and beyond the reference distance. Rotation and zoom sensitivity are unchanged.
- Added pure helper tests for baseline behavior, close-zoom compensation, far-zoom preservation, and invalid inputs.
- Tightened the lifecycle controller's map-active predicate to require the map route, a successfully mounted map instance, and a visible document. Unmounting the map now requests a suspension/checkpoint before renderer teardown, including same-route remounts. Existing route-exit and app-background suspension remain in place.
- No automatic entry, activation approval, readiness mutation, runtime advancement, or runtime-to-map bridge instantiation was added. Stillness remains unchanged and the activation gate remains closed. The deterministic process resolver and complete living simulation are not connected, so there is still no safe basis for a live advancement loop.
- GitHub Actions validation run **#493** passed on the app-shell guard and camera helper test commit, including the complete project test suite. APK build run **#426** completed map generation, logic tests, Gradle setup, and APK compilation; artifact upload/release publishing was still running at the time of this note. Web deployment run **#157** encountered a GitHub Pages artifact-metadata lookup failure after successfully building and uploading its site artifact; its deploy job was retried and was still running. A later APK run was queued for the test-only follow-up commit.
- No physical-device camera-feel test or full visual audit is claimed.
## Review 23 — lifecycle-owned mounted-map presentation connection

- The map mount contract now emits an explicit `onReady` callback only after terrain loading, renderer construction, and queued map operations have completed. The app no longer treats the asynchronous map stub as proof that the renderer is ready.
- The lifecycle controller now exposes a restricted `connectMap(map)` capability. It owns the underlying runtime-to-map bridge but exposes only `publish()` and `dispose()` to the app shell. It does not expose runtime advancement, activation approval, readiness mutation, or direct runtime access.
- The app connects the bridge only after the mounted map reports ready and the current route is still the map. The activity predicate now requires the map route, a real ready renderer, and a visible document.
- The presentation bridge continues to reject Stillness and paused runtimes. A restored paused save is not resumed by mounting the map. Only a separate explicit map-entry call can resume an already-approved paused runtime; the current app does not call that method.
- Map unmount disposes the presentation connection before renderer teardown, then requests lifecycle suspension. Background and foreground behavior remains unchanged: background suspends/checkpoints active runtime state; foreground never resumes or catches up.
- Regression coverage verifies that Stillness cannot publish to the renderer, active approved state can publish a detached frame, the app-facing connection exposes no advancement method, and app-shell map readiness checks the actual renderer rather than the loading stub.
- No runtime advancement loop was connected. There is not yet a complete deterministic process resolver and world-wide scheduled-system integration suitable for advancing Marrow. The bridge is publication-only at this boundary; no clock advancement, map activation, or Stillness mutation occurs. The activation gate remains closed.
- Validation and APK workflows were triggered by the implementation commits. Their final status must be checked before treating this integration as CI-verified. No physical-device lifecycle test or visual multi-perspective audit is claimed.
