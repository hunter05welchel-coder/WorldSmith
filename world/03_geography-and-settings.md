# 03 — Geography and Settings

**Purpose:** The physical layout of the world. Named towns and buildings go in 04.

## World Map Summary
- **Landmasses / continents:** Ossland, the great northern continent; the Ashward, a volcanic island chain to the south; and the Drownlands, a sinking archipelago and marsh coast along Ossland's west side.
- **Oceans and seas:** The Hollow Sea between Ossland and the Ashward; the Western Deep beyond the Drownlands; the Rimewater, a frozen sea at the top of the known world.
- **Overall layout (which is north of which):** Ossland fills the north, with the Pale at its frozen top and the Spine running down its middle. The Drownlands crumble off its west coast. The Ashward lies south across the Hollow Sea. The Sink is in east-central Ossland, and the Warm Barrens lie east of it. All of it is one small corner of an enormous world; past the seas around it, the world is uncharted [[02 > The Size of Marrow]]. Reach keeps every one of those seas stretched so they never end [[03 > The Western Deep]].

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

## Regions
_Entry template:_
### [Region Name] `[status]`
- **Location on the map:** —
- **Terrain:** —
- **Climate:** —
- **Weather through the year:** —
- **Notable landmarks:** —
- **Who lives here:** —
- **Population:** —
- **Who controls it:** —
- **Resources:** —
- **Food and trade:** —
- **Dangers:** —
- **Neighbors:** —
- **Connected entries:** —

### The Heartlands of Varrow `[CANON]`
- **Location on the map:** South-central Ossland, west of the Spine
- **Terrain:** Rolling farmland and river valleys along the Vell
- **Climate:** Temperate, with wet springs and cold winters
- **Weather through the year:** Winter 22–38°F, snow on and off that lies a few weeks at a time; the Vell rarely freezes. Spring 40–62°F and the wettest season, when the Spine's snowmelt floods the Vell [[03 > The Spring Floods]]. Summer 65–85°F with thunderstorms. Autumn 45–65°F, dry and clear for the harvest, turning wet by Ashfall.
- **Notable landmarks:** Greyhallow, the Vell, the Coldhouse at Vellmouth, Millcross
- **Who lives here:** Mostly humans
- **Population:** About 5.2 million, including Greyhallow
- **Who controls it:** The Kingdom of Varrow
- **Resources:** Grain, wool, timber, iron, and the kingdom's engine foundries
- **Food and trade:** Grows about a tenth more food than it eats in a good year. Sells grain, wool, and engines; buys stillglass, salt, ashsteel, whale oil, and Greyroot timber. The fever moving up the Vell threatens the downriver farms.
- **Dangers:** Greywater Fever moving upriver; Warm Hand cells; engine explosions
- **Neighbors:** The Spine to the east, the Drownlands to the west, Greyroot to the north
- **Connected entries:** [[04 > Greyhallow]], [[04 > Millcross]], [[07 > Kingdom of Varrow]]
- **Map pin:** 33.0, 60.0

### The Spine `[CANON]`
- **Location on the map:** A mountain range running north to south down the middle of Ossland
- **Terrain:** High peaks, deep valleys, and cave systems that go down for miles
- **Climate:** Bitter cold on the peaks; steady and cool underground
- **Weather through the year:** On the peaks, winter −20 to 10°F and summer 30–50°F; storms close the high passes for days at a time in deep winter [[03 > The Pass Storms]]. The valleys are milder. Underground it is a steady, damp 50°F all year.
- **Notable landmarks:** Karrow Deep, the Scorch Line, the Deep Roads, Third Bell
- **Who lives here:** Deepfolk below, a few human herders above
- **Population:** About 520,000 — about 450,000 Deepfolk below and a few tens of thousands of human herders above
- **Who controls it:** The Deep Clans
- **Resources:** Iron, silver, crystal veins used for stillglass, coal
- **Food and trade:** Grows about two-fifths of its food (cave mushrooms, blindfish, goats). Sells iron, silver, coal, and stillglass crystal; buys grain through the Deep Roads.
- **Dangers:** Cave-ins, Sink crawlers, earthquakes
- **Neighbors:** The Heartlands to the west, the Sink to the east, the Pale to the north
- **Connected entries:** [[04 > Karrow Deep]], [[04 > Third Bell]], [[08 > Strata]]
- **Map pin:** 53.0, 24.0

### The Sink `[CANON]`
- **Location on the map:** East-central Ossland
- **Terrain:** A collapsed basin forty miles across, its walls cut into layered rock. New sinkholes still open every year.
- **Climate:** Cool and damp; fog pools at the bottom
- **Weather through the year:** Winter 25–40°F, summer 55–72°F. Fog most mornings; at the bottom it can sit for days [[03 > The Sink Fogs]]. Spring rain runs into the cracks, and most new sinkholes open then.
- **Notable landmarks:** Lastlight on the rim, Sunken Varrow at the bottom
- **Who lives here:** Relic hunters, Deepfolk in the walls, Hollowborn guides
- **Population:** About 35,000 — most of them Deepfolk in the walls, plus Lastlight
- **Who controls it:** No one. Varrow and the Deep Clans both claim it.
- **Resources:** Leavings exposed in the collapsing walls, Seamstone, and — rarely — a true relic
- **Food and trade:** Grows almost nothing. Lastlight buys nearly all its food, at three times Greyhallow prices. Sells leavings and Seamstone.
- **Dangers:** Sudden collapses, falls, Sink crawlers, other relic hunters
- **Neighbors:** The Spine to the west, the Warm Barrens to the east
- **Connected entries:** [[08 > Maw]], [[12 > The Swallowing of Old Varrow]], [[14 > The Lastlight Relic Rush]]
- **Map pin:** 66.5, 39.5

### The Pale `[CANON]`
- **Location on the map:** The far north of Ossland
- **Terrain:** Tundra, ice fields, and frozen coast along the Rimewater
- **Climate:** Frozen most of the year; brief cold summers
- **Weather through the year:** Winter −30 to 0°F, with whiteouts on the high plateau that last days or weeks [[03 > The Pale Whiteouts]]. Spring 0–30°F. Summer 35–55°F, short, with fog rolling in off the Rimewater. Autumn 10–35°F; the first snows come in Rot.
- **Notable landmarks:** Frosthold, the Rime Wall, Whale's Rest
- **Who lives here:** Hardy human clans
- **Population:** About 250,000
- **Who controls it:** The Pale Holds
- **Resources:** Furs, whale oil, and the bodies of the frozen dead, which can never be raised
- **Food and trade:** Feeds most of itself from elk, fish, whales, and Pale lichen; a hard winter means hunger. Sells furs and whale oil; buys grain and iron.
- **Dangers:** Cold, hunger, Pale elk stampedes
- **Neighbors:** Greyroot and the Spine to the south
- **Connected entries:** [[04 > Whale's Rest]], [[07 > The Pale Holds]]
- **Map pin:** 40.0, 12.0

### Greyroot `[CANON]`
- **Location on the map:** North-central Ossland, between the Heartlands and the Pale
- **Terrain:** An ancient forest of birch and wild cherry, thick with moss and fungus
- **Climate:** Cool and wet
- **Weather through the year:** Winter 10–30°F, with deep snow under the trees. Spring 35–55°F and wet. Summer 55–72°F, mild and damp. Autumn 35–55°F, the wettest season: rain most days and mist between the birches.
- **Notable landmarks:** The Weeping Grove, Mossbridge
- **Who lives here:** Woodcutters, Blossom Sisters, and the Mycel beneath the floor
- **Population:** About 300,000, mostly in villages along its southern edge
- **Who controls it:** Varrow claims it; the Mycel actually holds it
- **Resources:** Timber for engine fuel, bloodbirch sap, gravecaps
- **Food and trade:** Grows about seven-tenths of its food; the rest comes from the Heartlands. Sells timber for engine fuel, bloodbirch sap, and gravecaps; buys grain.
- **Dangers:** Choir-walkers, getting lost, the faces in the birches
- **Neighbors:** The Heartlands to the south, the Pale to the north
- **Connected entries:** [[04 > The Weeping Grove]], [[04 > Mossbridge]], [[05 > The Mycel]]
- **Map pin:** 30.0, 30.0

### The Drownlands `[CANON]`
- **Location on the map:** Ossland's west coast and the islands off it
- **Terrain:** Marsh, mangrove, tidal flats, and drowned forests, sinking a little every year
- **Climate:** Hot, humid, and stormy; huge tides from the two moons
- **Weather through the year:** Winter 50–65°F, the dry season: clear and mild. Spring 68–85°F, growing heavy and humid. Summer 85–98°F and steaming. From Highsun to Rot comes the storm season [[03 > The Drownland Storm Season]].
- **Notable landmarks:** Saltmere, the fever pits, Reedwake
- **Who lives here:** Tidekin
- **Population:** About 600,000, down from 660,000 before the fever
- **Who controls it:** The Tide Courts
- **Resources:** Salt, fish, pearls, saltreed
- **Food and trade:** Feeds itself in a normal year from fish, shellfish, and saltreed; the fever has cut that to about three-quarters. Sells salt, fish, and pearls; buys grain, timber, and medicine.
- **Dangers:** Greywater Fever, the Widow's Tides, wailers, the Warm Hand
- **Neighbors:** The Heartlands to the east, the Western Deep beyond
- **Connected entries:** [[04 > Saltmere]], [[04 > Reedwake]], [[08 > Undertow]], [[14 > The Greywater Fever]]
- **Map pin:** 18.0, 40.0

### The Ashward `[CANON]`
- **Location on the map:** A chain of volcanic islands south of Ossland, across the Hollow Sea
- **Terrain:** Black rock, obsidian fields, hot springs, and active volcanoes; over the active vents, floatstone drifts up, cools, and falls back [[11 > Floatstone]]
- **Climate:** Hot, dry, and smoky; ash falls like snow in the wet season
- **Weather through the year:** Summer 90–110°F, dry, under a haze of smoke. Autumn 75–95°F. Winter 55–70°F and the only rainy time — the ash season, when the rain brings the volcanoes' ash down [[03 > The Ash Season]]. Spring 65–85°F. The ground near the vents is hot all year.
- **Notable landmarks:** Cinderhaven, the Burning Coast, Blackstep
- **Who lives here:** Ashkin
- **Population:** About 700,000
- **Who controls it:** The Ash Concord
- **Resources:** Ashsteel, sulfur, obsidian, stillglass crystal, floatstone
- **Food and trade:** Grows about three-fifths of its food on volcanic soil and from the sea, and buys the rest — mostly Varric grain, which neither side likes. Sells ashsteel, sulfur, obsidian, stillglass, and yoke.
- **Dangers:** Eruptions, poison fumes, ashhounds
- **Neighbors:** Ossland across the Hollow Sea
- **Connected entries:** [[04 > Cinderhaven]], [[04 > Blackstep]], [[08 > Kiln]]
- **Map pin:** 55.0, 95.0

### The Warm Barrens `[CANON]`
- **Location on the map:** East of the Sink, at Ossland's eastern edge
- **Terrain:** Cracked badlands where the ground is warm to the touch and plants grow wrong or not at all
- **Climate:** Dry; the ground stays warm even in winter
- **Weather through the year:** Summer 95–115°F, with ground hot enough to burn bare feet. Winter 30–50°F in the air, but the ground stays warm, so snow melts as it lands. Almost no rain, except a few violent spring storms that flood the cracks [[03 > The Barrens Cloudbursts]].
- **Notable landmarks:** The Hot Wells, the great Seam crossing, Nine Carts
- **Who lives here:** Hollowborn camps and exiles
- **Population:** About 12,000 — Hollowborn camps and exiles
- **Who controls it:** No one. It's where Varrow sends its exiles.
- **Resources:** Seamstone, leavings, ichor
- **Food and trade:** Grows almost nothing. Lives on smuggled food and on selling Seamstone and leavings to Lastlight.
- **Dangers:** Seamrot, the Hot Wells, exiles
- **Neighbors:** The Sink to the west; to the east, the sea beyond Ossland's edge, which no one has crossed
- **Connected entries:** [[04 > The Hot Wells]], [[04 > Nine Carts]], [[08 > Brood]]
- **Map pin:** 81.0, 36.0

## Rivers, Mountains, Forests, Deserts, and Other Features
_Entry template:_
### [Name] `[status]`
- **Type:** —
- **Spatial form:** —
- **Where:** —
- **Details:** —
- **Significance:** —

### The Vell `[CANON]`
- **Type:** River
- **Spatial form:** Downstream river centerline with a variable-width channel and connected seasonal floodplain. The source and mouth are fixed canon anchors; the intervening course follows the authored terrain.
- **Where:** From the Spine west through the Heartlands to the sea at Vellmouth
- **Details:** Wide, slow, and brown; the kingdom's main road for barges
- **Significance:** Greyhallow stands on it, and the Greywater Fever is traveling up it
- **Map pin:** 28.0, 54.8

### The Scorch Line `[CANON]`
- **Type:** Landmark
- **Spatial form:** A narrow, continuous geologic scar polygon following its canon line across the Spine; not a road or political border.
- **Where:** Across the Spine
- **Details:** A glassy black line burned straight through solid rock for two hundred miles
- **Significance:** Where Luxna fled from Arc's light; the source of the "orange stripe" stories
- **Map pin:** 54.5, 25.5

### The Gullet `[CANON]`
- **Type:** Ocean trench
- **Spatial form:** Bathymetric trench area with a centerline; whirlpool hazard zones are separate time-varying sea-surface areas.
- **Where:** The middle of the Hollow Sea
- **Details:** So deep no line has touched the bottom; ships avoid the whirlpools above it
- **Significance:** Where the drowned are said to go; Undertow and Maw both pull here
- **Map pin:** 55.5, 76.5

### The Seams `[CANON]`
- **Type:** Lines of ichor
- **Spatial form:** A subsurface network of connected lines and junctions. It is not a surface road or automatically visible on the ordinary terrain layer.
- **Where:** Across all the lands, thickest in the Warm Barrens and under the Sink
- **Details:** Invisible lines where the beings' leftover power runs, like veins under the world. Hollowborn can feel them; Seam moths follow them.
- **Significance:** Leavings — and, rarely, true relics — are found where Seams cross
- **Map pin:** 77.0, 42.0

### The Widow's Tides `[CANON]`
- **Type:** Tidal event
- **Spatial form:** A time-varying coastal water-extent overlay driven by the two moons; never a permanent coastline or fixed border.
- **Where:** The Drownlands coast
- **Details:** When both moons line up, the tide rises far higher than normal
- **Significance:** Flood whole villages; higher every year
- **Map pin:** 10.0, 53.0

### The Hollow Sea `[CANON]`
- **Type:** Sea
- **Spatial form:** A water-area polygon bounded by the established coastlines, with the Gullet and navigable lanes as separate bathymetric and route layers.
- **Where:** Between Ossland and the Ashward
- **Details:** Warm, busy, and storm-prone in summer, with the Gullet at its heart. The trade lanes curve around the Gullet's whirlpools.
- **Significance:** Every war between Varrow and the Ashward has been fought on it [[12 > The War of Ash]].

### The Western Deep `[CANON]`
- **Type:** Ocean
- **Spatial form:** Open-ocean area extending to the western map edge. Do not draw a finite far shore; Reach keeps it stretched.
- **Where:** West of the Drownlands
- **Details:** Open ocean no ship has crossed. Ships that sailed west came back starving after months of empty water, or didn't come back. It never ends: Reach keeps it stretched, so however far a ship sails, the far shore stays exactly as far away as when it set out (Hunter, 2026-12-15) [[08 > Reach]]. The swells, the sky, and the empty horizon never change. Sailors say the west has no far shore; no one knows why. The same is true of every sea around the known lands.
- **Significance:** The edge of the known world, for as long as Reach holds it.

### The Rimewater `[CANON]`
- **Type:** Frozen sea
- **Spatial form:** Sea-area polygon with a separate seasonal pack-ice extent that changes with the calendar and weather.
- **Where:** North of the Pale
- **Details:** Pack ice most of the year. Rimewhales feed along its edge in summer [[09 > Rimewhales]]. Past the ice, Reach keeps it stretched like every sea around the known lands; no one who has gone north across it has found the other side [[08 > Reach]].
- **Significance:** Source of the Pale's whale oil.

### The Rime Wall `[CANON]`
- **Type:** Ridge
- **Spatial form:** A continuous ridge crest line with a terrain footprint strip and discrete pass locations; its historical border status is a separate political layer.
- **Where:** Across northern Ossland, between Greyroot and the Pale
- **Details:** A long ridge of ice-capped rock with only a few passes. Varrow fortified the easiest one at Rimegate [[04 > Rimegate]].
- **Significance:** The old border between Varrow and the Pale Holds.

### The Deep Roads `[CANON]`
- **Type:** Tunnel network
- **Spatial form:** Connected underground tunnel polylines with explicit depth/elevation levels, junctions, entrances, and closures; never render them as surface roads.
- **Where:** Under the Spine, from Karrow Deep to the walls of the Sink and down toward both coasts
- **Details:** Cart-wide Deepfolk tunnels, lit only at the junctions — some cut by hand, some far older and natural.
- **Significance:** The only road through the Spine in winter. The Deep Clans charge a toll [[07 > The Deep Clans]].

## Weather
_Each region's year is under its entry above. These are the patterns that shape travel, food, and danger. From day to day, weather is chance within them._

_Entry template:_
### [Weather Name] `[status]`
- **When:** —
- **Where:** —
- **Spatial form:** —
- **What happens:** —
- **How often:** —
- **Effects:** —

### The Spring Floods `[CANON]`
- **When:** Thaw to Greening
- **Where:** The Vell, from the Spine to Vellmouth
- **Spatial form:** A time-varying flood-extent area derived from river level, snowmelt, rainfall, and the actual surrounding elevation.
- **What happens:** Snowmelt off the Spine and spring rain raise the Vell six to twelve feet. It runs fast and brown and spills over the low fields.
- **How often:** Every spring. About one year in four it breaks its banks badly and drowns the downriver farms.
- **Effects:** Barges going upriver slow to a crawl, and flooded fields are planted late. Floodwater leaves standing pools in fields and cellars, which is how the Greywater Fever spreads [[09 > Greywater Fever]].

### The Pass Storms `[CANON]`
- **When:** Longdark to Frostwake
- **Where:** The high passes of the Spine, on the King's Road
- **Spatial form:** Moving storm-cell areas constrained by the high passes and their local weather; closure intervals are separate route-state events.
- **What happens:** Blizzards pile in from the north and close the passes for two to five days at a time.
- **How often:** Several times each winter
- **Effects:** Travelers wait them out in the pass huts or freeze on the road. In deep winter the Deep Roads are the only safe way through the Spine [[03 > The Deep Roads]].

### The Sink Fogs `[CANON]`
- **When:** All year; thickest on autumn and winter mornings
- **Where:** The bottom of the Sink, and Lastlight on bad days
- **Spatial form:** A time-varying low fog volume constrained by the basin and its spill paths, with occasional extension into Lastlight.
- **What happens:** Cold, damp air pools in the basin and fills the bottom with fog like milk in a bowl. It can sit for days without lifting.
- **How often:** Most mornings
- **Effects:** Diggers lose their way, and Sink crawlers hunt in it [[09 > Sink Crawlers]].

### The Pale Whiteouts `[CANON]`
- **When:** Deepcold to Frostwake, sometimes into Thaw
- **Where:** The high plateau of the Pale
- **Spatial form:** A regional snow-and-wind visibility volume whose extent and intensity change with weather and season.
- **What happens:** Wind off the frozen Rimewater lifts the snow until ground and sky are one white. The sun isn't seen for days or weeks.
- **How often:** Every winter. The longest run of them lasts three to six weeks.
- **Effects:** The clans stay in their halls and live on their stores, so a long whiteout means hunger. When the last one breaks, usually early in Thaw, they hold Sunreturn [[06 > Pale Culture]].

### The Rime Freeze `[CANON]`
- **When:** Pack ice from Rot to Bloom. The pass at Rimegate is snowed shut from the middle of Longdark to the end of Greening.
- **Where:** The Rimewater and the Rime Wall
- **Spatial form:** A seasonal sea-ice extent polygon plus separate snow-closure states for Rimegate and the North Road.
- **What happens:** The Rimewater freezes out from the shore until the pack ice runs past sight, and drifts close the Ice Gate at Rimegate [[04 > Rimegate]].
- **How often:** Every year. In a hard year the gate shuts in Ashfall and opens in Bloom.
- **Effects:** No road between Varrow and the Pale Holds for about half the year [[03 > The North Road]]. Whaling stops until the ice breaks up in Bloom; rimewhales feed along its edge in summer [[09 > Rimewhales]].

### The Drownland Storm Season `[CANON]`
- **When:** Highsun to Rot
- **Where:** The Drownlands coast and islands, and the Coast Road
- **Spatial form:** Moving storm-cell areas over the coast and surrounding sea; landfall and flooding are calculated against current tides and elevation.
- **What happens:** The warm current heats the sea, and great storms roll in off the Western Deep: a day of dead calm (the Tidekin say the sea is holding its breath), then two to four days of wind and rain that strip roofs and drive the sea inland.
- **How often:** Four to eight great storms a season, with squalls between them
- **Effects:** Boats are lost, the fishing stops, and the Coast Road turns to mud. A great storm that lands on a high tide is the worst thing the Drownlands know, and one that lands on a Widow's Tide can drown whole islands [[03 > The Widow's Tides]].

### The Ash Season `[CANON]`
- **When:** Longdark to Thaw
- **Where:** The Ashward
- **Spatial form:** A wind-driven ashfall plume/area sourced from active volcanoes; deposition and accumulation vary with terrain, rain, and wind.
- **What happens:** The winter winds bring the year's only rain. It drags the volcanoes' smoke down, so grey ash falls like snow and the streets run with grey slurry.
- **How often:** Every winter
- **Effects:** Wet ash is heavy enough to break roofs, so they're swept every day. Ships stay in harbor on the worst days. Turned into the fields, the ash makes the volcanic soil rich.

### The Hollow Sea Gales `[CANON]`
- **When:** Bloom to Ember
- **Where:** The Hollow Sea, worst near the Gullet
- **Spatial form:** Moving sea-storm areas with separate wind, wave, and Gullet-whirlpool hazard fields.
- **What happens:** Summer heat breeds squalls that blow up in an hour, and now and then a full gale that lasts two days.
- **How often:** Squalls most weeks; a gale once or twice a month
- **Effects:** Sailing ships wait in port for the weather. Engine ships go anyway, and some don't come back. The Gullet's whirlpools spread wider in a gale [[03 > The Gullet]].

### The Barrens Cloudbursts `[CANON]`
- **When:** Seedfall and Greening
- **Where:** The Warm Barrens
- **Spatial form:** Short-lived convective storm cells and downstream flash-flood extents along the local terrain and Seams.
- **What happens:** A black cloud builds out of a clear sky and drops a month's rain in an hour. The warm ground steams, and the cracks run like rivers.
- **How often:** Three to five a year; some years none
- **Effects:** Flash floods drown camps in the cracks. For a few days afterward, plants grow fast and wrong.

### Bad Years `[CANON]`
- **When:** Any year
- **Where:** Any region
- **Spatial form:** A world-time modifier, not a permanent map overlay. Regional weather, harvest, disease, and scarcity anomalies are drawn only where and when they actually occur.
- **What happens:** A year runs harder than its pattern: a long winter, a drought, a wet harvest, a storm season that won't end.
- **How often:** About one year in five somewhere in the known world; about one in twenty everywhere at once
- **Effects:** Hunger, high prices, sickness, and raids. Pale raiders cross the Rime Wall in hard winters.

### Arc's Storms `[CANON]`
- **When:** Whenever Arc hunts
- **Where:** Wherever someone Luxna has chosen goes
- **Spatial form:** A moving storm volume tethered to the chosen target, with a changing local footprint; never a fixed storm zone.
- **What happens:** Storms that keep no season. They build out of clear weather, circle one place, and follow one person [[08 > Arc]].
- **How often:** Rare. Right now storm after storm circles Lastlight [[04 > Lastlight]].
- **Effects:** Lightning and fires. No one in Lastlight knows why the storms keep coming back.

## Roads, Routes, and Travel
- **Main routes:** see Routes below. The tide-paths of the Drownlands are usable only at low tide.
- **Travel methods and speeds (a day's travel):** on foot about 30 km on a good road, 20 on rough ground · horse about 45 km · coach about 45 km · ox cart about 20 km · barge about 50 km downstream, 20 upstream · sailing ship about 120 km, less in winter or against the wind · engine ship about 200 km · Deepfolk tunnel cart about 35 km. Mountain roads, snow, mud, and the dark cut all of these.
- **Travel times between key areas:** Greyhallow over the Spine passes to Lastlight, 9 days by horse · Greyhallow to Saltmere, 6 days by coach · Greyhallow to Cinderhaven, 12 days by barge and sail, or 7 with an engine ship · Karrow Deep to Lastlight, 4 days by the Deep Roads · Greyhallow to Frosthold, 12 days by horse — none at all when the Ice Gate is shut
- **Scale:** the whole known world is about 940 km from west to east; the Sink is about 65 km (40 miles) across.

## Routes
_Entry template:_
### [Route Name] `[status]`
- **Type:** —
- **From and to:** —
- **Length:** —
- **Travel time:** —
- **Seasons:** —
- **Dangers:** —
- **Path:** — (map points, x, y in percent, separated by ·)

### The King's Road `[CANON]`
- **Type:** Road
- **From and to:** Greyhallow east over the Spine passes to Lastlight [[04 > Greyhallow]], [[04 > Lastlight]]
- **Length:** About 350 km
- **Travel time:** 9 days by horse, 12 on foot
- **Seasons:** The high passes close in deep winter storms for days at a time
- **Dangers:** Rockfalls, cold, robbers preying on relic hunters
- **Path:** 38.5, 52.8 · 45, 50 · 52, 47 · 58.5, 50.5 · 64.1, 41.8

### The Vell Barges `[CANON]`
- **Type:** River route
- **From and to:** Greyhallow down the Vell to Vellmouth [[03 > The Vell]], [[04 > Vellmouth]]
- **Length:** About 230 km by water
- **Travel time:** 4–5 days downstream, about 11 upstream
- **Seasons:** Floods in spring slow the barges; the river rarely freezes
- **Dangers:** The fever; the Ironguard turns back every barge heading upriver
- **Path:** 38.5, 52.8 · 32, 54.2 · 26, 55 · 19.8, 55.2

### The Coast Road `[CANON]`
- **Type:** Road
- **From and to:** Greyhallow west to Saltmere [[04 > Saltmere]]
- **Length:** About 260 km
- **Travel time:** 6 days by coach, 9 on foot
- **Seasons:** Mud in spring and in the wet season; the last stretch floods at the Widow's Tides
- **Dangers:** Fever villages, Warm Hand snatchers, wailers at the fords
- **Path:** 38.5, 52.8 · 30, 50 · 23, 48.5 · 16.9, 47.0

### The North Road `[CANON]`
- **Type:** Road
- **From and to:** Greyhallow north through Greyroot's edge to Rimegate and on to Frosthold [[04 > Rimegate]], [[04 > Frosthold]]
- **Length:** About 470 km
- **Travel time:** 12 days by horse in summer
- **Seasons:** The Ice Gate at Rimegate is shut half the year
- **Dangers:** Choir-walkers along Greyroot's edge, cold, Pale raiders in hard winters
- **Path:** 38.5, 52.8 · 36, 40 · 37, 23.6 · 37.0, 15.0

### The Hollow Sea Lane `[CANON]`
- **Type:** Sea route
- **From and to:** Vellmouth around Ossland's southern coast to Cinderhaven [[03 > The Hollow Sea]], [[04 > Cinderhaven]]
- **Length:** About 580 km of sailing
- **Travel time:** 6 days under sail, 3 by engine ship
- **Seasons:** Summer storms; slow, cold sailing in winter
- **Dangers:** The Gullet's whirlpools; Concord and Varric warships watching each other
- **Path:** 19.8, 55.2 · 24, 66 · 36, 74 · 47, 82 · 52.8, 89.2

### The Salt Run `[CANON]`
- **Type:** Sea route
- **From and to:** Saltmere down the coast to Vellmouth
- **Length:** About 100 km
- **Travel time:** About a day under sail
- **Seasons:** Dangerous at the Widow's Tides
- **Dangers:** Quarantine boats, wailers, the Widow's Tides
- **Path:** 16.9, 47.0 · 15.5, 51 · 17, 54.5 · 19.8, 55.2

### The Pilgrims' Way `[CANON]`
- **Type:** Road
- **From and to:** Greyhallow to the Gallows Field and on to the Crossroads of Seven Ruins [[04 > The Gallows Field]], [[04 > The Crossroads of Seven Ruins]]
- **Length:** About 240 km
- **Travel time:** 2 days to the Gallows Field, 6 to the Crossroads by horse
- **Seasons:** Busiest at the Dead Days
- **Dangers:** Thieves among the pilgrims and gamblers
- **Path:** 38.5, 52.8 · 43, 60 · 50, 56 · 58.5, 50.5

### The Barrens Track `[CANON]`
- **Type:** Trail
- **From and to:** Lastlight east across the Warm Barrens to the Hot Wells [[04 > The Hot Wells]]
- **Length:** About 200 km
- **Travel time:** About 8 days on foot
- **Seasons:** The ground stays warm all year; summer is deadly hot
- **Dangers:** Seamrot, exiles, cracks that open overnight
- **Path:** 64.1, 41.8 · 70, 44 · 75, 47 · 79.5, 49.0

## How Movement Connects the Regions

_The routes above are not interchangeable lines on a map. Each carries different goods, people, information, risks, and seasonal limits. Travel times remain the established averages; the details below explain what makes a journey succeed or fail._

### The Vell: the kingdom's moving storehouse

The Vell is Varrow's cheapest way to move heavy goods between the capital and the coast. Grain, timber, iron, engine parts, salt, and people travel by barge because the river can carry loads that would require long strings of carts on the roads. Downstream traffic is faster because the current does part of the work. Upstream crews need more time, towing, or favorable water, and a barge delayed by weather or inspection can miss the next market day.

The river's importance creates a single point of failure. When the Ironguard turns upriver vessels back, the effects reach beyond the boat being inspected. Warehouses fill, buyers wait, prices change, and settlements that depend on regular deliveries begin using reserves. The quarantine therefore functions as both a public-health measure and an economic blockade, even though the people enforcing it do not understand the fever's actual transmission route.

The lower landings are not all equally visible from the official crossings. Marsh paths, working docks, and familiar local pilots allow traffic to move outside the main inspection points. That geography makes the river difficult to seal completely. It also gives local officials such as Edric Pike opportunities to sell access without appearing to break the main line.

### Roads: reliable only where people maintain them

A road's listed travel speed assumes a passable surface, bridges in service, animals in condition, and no major obstruction. The King's Road carries relic hunters and trade toward Lastlight, but its high passes can close in storms. A traveler may reach the foot of the Spine on schedule and then wait several days for the route to reopen. Food and shelter near the pass become more valuable during those delays.

The Coast Road is a different problem. Mud and floods slow coaches, while the last stretch toward Saltmere can be cut by the Widow's Tides. The road may be physically open while the destination is under quarantine. A merchant who reaches the city but cannot unload has not completed the journey in any commercially useful sense.

The North Road is governed by the Ice Gate. Its closure is not simply bad weather; it is a seasonal boundary that changes who can reach the Pale and when. Once the gate shuts, a message from Frosthold cannot be treated as a routine courier delivery. It may wait until the next opening, travel by a dangerous alternative, or never arrive.

The Pilgrims' Way carries a different kind of traffic. At the Dead Days, people travel toward the Gallows Field and the Crossroads of Seven Ruins for rites, gambling, vows, and offerings. Pilgrims bring money and stories as well as supplies. Crowds make the route more profitable for innkeepers and thieves alike, and a traveler can disappear into a procession more easily than into a small caravan.

### The sea lanes: speed, weather, and political visibility

The Hollow Sea Lane connects Vellmouth and Cinderhaven. Sailing ships take longer than engine ships, but they do not require the same engine infrastructure or stillglass supply. Engine ships are faster and more valuable, which makes them both commercial assets and visible statements of political power. Their movements are watched by Varric and Concord vessels because every crossing can carry trade, spies, or military advantage.

The Gullet's whirlpools make the southern route dangerous even in good weather. Captains choose between speed and distance from the worst currents. Summer storms can erase the advantage of a fast departure; winter sailing is slower and colder. A ship's arrival date is therefore a range of expectation, not a promise.

The Salt Run between Saltmere and Vellmouth is short, but quarantine boats and the Widow's Tides make it disproportionately risky. The shortest route is not necessarily the safest or most usable. During the fever, a boat may be stopped because of its origin even when its crew appears healthy. That delay affects the movement of medicine and food as well as the movement of people.

### The Deep Roads: dependable routes with controlled access

The Deep Roads provide the most direct connection between Karrow Deep and Lastlight. Tunnel carts can move goods without the weather exposure of the surface, but they depend on maintained tracks, ventilation, stable ceilings, and the agreements of the clans whose territory they cross. A tunnel closed by its keepers is not bypassed by simply choosing another road; alternate routes may be longer, narrower, or unsafe for carts.

The Deep Clans' control of gates and passages is a form of economic power. It allows them to decide which loads pass, when repairs take priority, and whether relic hunters can reach the Sink's walls. Broker crews cutting new tunnels are not merely trespassing on land. They threaten the controlled network that keeps settlements supplied and gives the clans leverage over surface trade.

### The Barrens Track: a route measured in exposure

The Barrens Track is not a road in the ordinary sense. It is a known line through a landscape where cracks open, warm ground carries ichor, and Seamrot accumulates with exposure. A guide's value lies in knowing where not to walk, where to rest without sleeping on a Seam, and when the heat makes a crossing unsafe.

The Hollowborn's ability to feel the Seams is valuable but does not make them immune to the damage. A guide who knows a safe line still needs water, shelter, and time away from ichor. A College expedition that treats the guide as a living instrument rather than a person will lose the very knowledge it hired them to provide.

### Freight, messages, and the time between places

Goods and information do not travel at the same speed. A barge can carry weeks of grain in one journey, while a messenger carries only what can be kept dry and understood by the recipient. A ship can arrive before a letter sent overland if the road is blocked; a rumor can arrive before either because it passes from crew to crew at every landing.

This creates local versions of the same event. Greyhallow may believe a river crossing is secure while Vellmouth knows of night landings. Cinderhaven may hear that the king is dead before a reliable dispatch arrives to deny it. Frosthold may make a winter decision without knowing what happened at the Vell weeks earlier. The world does not share a single instant of knowledge simply because the calendar gives it one date.

### When routes fail

A route can fail without disappearing from the map. A bridge may remain standing but become unsafe under heavy traffic. A pass may be open but impossible for a loaded cart. A harbor may be ice-free but closed by quarantine. A tunnel may be physically clear but closed by oath or armed guard. A sea lane may be navigable but watched by a rival fleet.

The consequences depend on what the route carries. Losing a road used by pilgrims changes income and religious attendance. Losing the Vell changes food prices and engine production. Losing the Deep Roads changes the movement of stillglass and the balance of power between the clans and surface settlements. Losing the Salt Run during fever season can isolate families from medical aid.

## Borders and Frontiers
- The Rime Wall marks the old border between Varrow and the Pale Holds; raids still cross it in hard winters.
- The Drownland border moves every year as the coast sinks, and Varrow and the Tide Courts argue over who owns what's left.
- The Sink is claimed by both Varrow and the Deep Clans and held by neither.
- The Warm Barrens are a no-man's-land where Varrow sends its exiles.
