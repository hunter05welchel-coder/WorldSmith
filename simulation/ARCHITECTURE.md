# Marrow Simulation Architecture

**Status:** Deterministic runtime, lifecycle, persistence, spatial, and process-transaction foundations are implemented and CI-tested. The app instantiates the runtime in Stillness, but no autonomous world processes are running; production resolver catalogues and readiness verifiers remain absent, the activation gate is closed, and the world clock is stopped.

**Authority:** This document is an out-of-world engineering specification. It does not create or amend Marrow canon. Canon remains in the numbered world files. Hunter's product decisions remain in LIVING-WORLD.md. Where they conflict, record the conflict and stop before encoding an irreversible rule.

## 1. The system being built

Marrow is intended to become the world itself, running according to its established rules. It is not a collection of scripted scenes and not a generic settlement simulator with Marrow names pasted over it.

The runtime must support:

- a persistent world state that changes through causes and consequences;
- autonomous people, groups, creatures, institutions, and beings;
- local knowledge rather than universal mortal awareness;
- actions chosen from needs, motives, relationships, beliefs, capabilities, and available resources;
- environmental and social processes that continue without a camera watching them;
- a durable record of what actually happened, what was reported, and what someone believes;
- one continuous world viewed at different geographic scales;
- AI-assisted decisions and narration within a hard spending limit, with non-AI rules continuing when the limit is reached.

The governing separation is simple: **canon defines what is possible; the simulation determines what happens; the presentation shows what happened.**

## 2. Authority and data boundaries

There are four distinct layers.

| Layer | Owns | Must not do |
|---|---|---|
| Canon source | Established facts, laws, identities, places, powers, histories, and current starting conditions in world/ | Store changing runtime state or silently absorb generated events |
| Product decisions | Approved behavior such as time speed, foreground-only running, skips, AI budget, and viewing levels in LIVING-WORLD.md | Override canon or imply an unapproved technical choice is settled |
| Simulation design | Data contracts, algorithms, persistence, validation, and implementation plans in simulation/ | Invent world facts or promote an operational assumption to canon |
| Runtime save | Current mutable state, generated people and places, active processes, event history, and simulation progress | Rewrite the canon source or be committed to the public repository |

A canon file is an initial source for the world, not the live database. Once the world starts, births, deaths, migrations, construction, discoveries, political changes, and other outcomes belong in the runtime state and event history. They do not rewrite the source files automatically.

A later expansion may add new source material, but it must enter the running world through a plausible in-world discovery, arrival, creation, or other event. It must not retroactively edit the present.

## 3. Verified baseline and current gaps

Repository inspection and the first isolated core implementation establish:

- The app parses, searches, edits, and synchronizes Markdown world files.
- The map and globe render canon-backed geography, map pins, terrain, named creatures, and calendar/sky presentation.
- The calendar module defines a 26-hour day, a 388-day year, and the Stillness date.
- The app now instantiates a Stillness-seeded runtime and lifecycle controller with a deterministic scheduler, causal journal, versioned process resolver registry, staged entity/mind/relationship/spatial transaction path, snapshot persistence, and a guarded map-presentation bridge. The app shell exposes no map-entry or activation call, and the production resolver catalogue and readiness verifiers are still absent, so no autonomous process executes and the clock cannot start. A complete Deed/action execution catalogue and integrated ecological, population, social, and physical systems remain unfinished.
- A first isolated physical-process kernel now exists at `app/src/main/assets/simulation/landscape.js`: explicit per-cell precipitation, infiltration, soil-water storage, evaporation, downhill runoff, hillslope soil erosion, sediment transport, deposition, and cumulative water/sediment conservation. It is deterministic, order-independent across cells, validates saved-state conservation, and has automated tests. It is not loaded by the app, is not yet connected to terrain tiles or world time, and does not constitute a complete climate, hydrology, geomorphology, or ecology model.
- A causal skip foundation now exists in the paused runtime. `advanceSkipBatch(resolver, limit, throughWorldTimeMs)` can commit bounded work through an intermediate world timestamp, checkpoint it, and resume after process restart without discarding the final target. `time-lapse.js` maps longer requested intervals to shorter viewing durations and samples the intermediate authoritative world timestamps; a year is faster than a month, a week, or a day. Tests cover the duration ordering, interpolation, durable partial progress, and exact final arrival. This is not yet connected to the live map renderer or a user-facing skip/Chronicle flow, and the full physical, ecological, population, and social Currents are not integrated. It is not yet a multi-year world integrator. Climate circulation, ocean currents, snow and ice, groundwater, basin-scale river evolution, coastal processes, tectonics, volcanism, weathering, soil formation, vegetation succession, species dynamics, and evolving biome classification remain unimplemented as integrated systems. The executor cannot produce a historically or physically valid skipped world until those causal systems are integrated. Do not imply otherwise.
- The Android file bridge now writes through a same-directory temporary file, flushes it to disk, and renames it into place while retaining a recoverable backup. Write success is reported to JavaScript, and reads can fall back to the backup after an interrupted replacement.
- The two-slot simulation save store verifies each serialized payload and checksum before committing its manifest pointer and can recover the previous committed generation after a corrupt slot or interrupted manifest write. It is connected to the runtime save envelope through the lifecycle controller and Android file adapter. Physical-device interruption/failure-injection testing remains outstanding.
- The browser fallback stores app files in localStorage. Large world saves should not use localStorage as their primary database.
- The app shell routes map entry/exit and Android pause/stop plus web visibility/pagehide events through the lifecycle controller. Backgrounding suspends the active runtime and checkpoints it; foregrounding does not resume or catch up. The map-presentation bridge only publishes when the map is actually mounted and active. Physical Android lifecycle and crash-recovery behavior still require device validation.

These are implementation gaps, not canon gaps. Do not describe the world as already simulating merely because the map animates or the calendar can render a date.

## 4. World time and runtime lifecycle

### Approved time behavior

The current owner-approved rules are:

- One real hour equals one Marrow hour.
- One Marrow day contains 26 hours.
- One Marrow year contains 388 days: twelve 32-day months plus four Dead Days.
- A Marrow year therefore lasts about 420.33 real days at the approved 1:1 rate.
- The initial world time is midday, hour 13, on 9 Longdark, 1312 AV.
- The world runs only while the living map/world view is actively open and being viewed. Leaving that view suspends the world even if Worldsmith remains open on another screen; closing or backgrounding the app also suspends it.
- All places continue to advance while the living map is active. Camera position, zoom, focus, and scene selection must never determine which places exist or progress.
- There is no ordinary pause control and no offline catch-up.
- The approved skip choices are a day, week, month, or year, including multiple years. Their elapsed durations are exact: 1, 7, 32, and 388 Marrow days respectively. A month is a 32-day elapsed interval; a year is the complete 388-day calendar cycle, including the four Dead Days. Skip targets are computed on absolute world time, never by mutating date fields. A skip runs the world through the requested interval, then freezes and presents a Chronicle log. Closing that log resumes ordinary real-time operation. A skip cannot be undone.

The calendar implementation in app/src/map/calendar.js is the current reference for the 26-hour day, 388-day year, and calendar conversion. Do not create a second incompatible calendar implementation.

### Clock implementation contract

- Store world time as integer milliseconds plus a persisted fractional-millisecond remainder from a fixed world epoch. Avoid floating-point accumulation as the authoritative clock, but do not discard the fractional part of each monotonic sample: repeated flooring at frame cadence would systematically slow the world. The remainder must survive save and restore.
- While the living map/world view is active, advance world time from a monotonic elapsed-time source. Leaving that view ends the active interval and commits a suspension checkpoint. On re-entry, establish a new monotonic baseline from the saved world time. Device wall-clock changes must not add, remove, or reverse world time.
- On Android, the runtime must receive explicit activity lifecycle transitions. On web, it must respond to page visibility and lifecycle events.
- Before suspension, commit the current world time and every completed state transaction. On resume, establish a new monotonic baseline from the saved world time. Do not count time spent in the background.
- The world clock is independent of render frames. A dropped frame, camera movement, paused animation, or failed scene must not alter elapsed world time.
- The runtime must never advance past the last durable state checkpoint after a crash.

### Skip semantics

A skip is a visible accelerated time-lapse, not an instant date change or a separate simplified history generator. The presentation controller maps the real viewing duration onto the exact world-time interval and supplies intermediate authoritative timestamps to the same simulation runtime. Longer intervals are compressed more aggressively: a year passes in less viewing time than a month, a week, or a day. This changes the rate at which the viewer watches the world progress, not the world's rules, causal order, or ordinary 1:1 time behavior. The target may be days, weeks, months, one year, or multiple years ahead. No arbitrary maximum duration is assumed by this product decision; practical execution limits are an engineering concern and must not silently shorten the requested interval.

- Every causal system must cover the complete interval. Systems may use different temporal resolutions, but a coarse step must preserve effects that matter to finer systems and must not skip thresholds, births, deaths, migrations, resource exhaustion, political transitions, disasters, or other consequential state changes.
- Use event-driven scheduling, analytical integration where a process has a validated model, and adaptive substeps where conditions change rapidly. A long interval may be partitioned into bounded deterministic batches. The same initial state, ruleset, and random stream must reproduce the same result.
- A skip must not be implemented as a single clock/date assignment, an LLM-invented history, or a few extrapolated headline events. The time-lapse controller advances the requested interval through intermediate timestamps; at each step the scheduler resolves due world processes and persists intermediate progress. Presentation interpolation never substitutes for causal simulation.
- Maintain a durable target timestamp, batch cursor, deterministic random state, event-journal cursor, and checkpoint. Restarting a partial skip must resume idempotently without repeating effects.
- The visible time-lapse must show the living map and its inhabitants changing while the skip runs. The Chronicle opens only after the exact target is reached and all state partitions and derived projections agree. A partial skip resumes from its last durable world timestamp; time spent with the app closed does not advance the skip.
- The Chronicle is a projection of committed events and materialized state. It may compress routine records for readability, but the underlying history remains inspectable and causally linked. Narrative may explain evidence; it may not manufacture events.
- AI is decision support, not a substitute for simulation. It may decide eligible high-impact choices and express consequential moments; deterministic models continue weather, erosion, hydrology, ecology, population, resource, and other processes when AI is unavailable or budget-limited.
- At the target time, all state partitions and derived projections must agree before the skip is marked complete. Freeze at that exact target while the Chronicle is open. No ordinary world time elapses during the log.

- Run the same causal systems used during ordinary play, but process scheduled work in bounded batches rather than attempting to render every moment.
- Keep an explicit target world time and a durable progress cursor. If the app closes during a skip, no time passes while it is closed; the unfinished skip resumes from its last committed checkpoint when the app is opened again.
- The world remains frozen at the skip endpoint while its summary is open.
- Preserve all consequential events in the journal. The visible log may summarize routine events, but it must not erase the underlying history.
- Spend AI only on the highest-priority moments during a skip. Deterministic rules continue to process ordinary events.
- Make skip execution idempotent: reopening or retrying a partially completed skip must not duplicate births, costs, journeys, attacks, or other effects.
- Month and year skip semantics are fixed elapsed-time units: 32 and 388 Marrow days. Dead Days are included in the 388-day year and remain ordinary elapsed world time; they are not a thirteenth month. Absolute-time arithmetic handles crossings cleanly without dropping or duplicating calendar days.

## 5. Runtime architecture

Keep the engine modular. A first implementation can live inside the existing app, but its responsibilities should remain separable.

| Module | Responsibility |
|---|---|
| Canon loader | Read world files, validate required source fields, resolve links, and build a read-only canonical manifest |
| Geography compiler | Build a source-grounded spatial atlas for canon regions, places, physical features, routes, political entities, and control claims; preserve provenance and uncertainty |
| Spatial state | Own versioned physical geometry, settlement footprints, infrastructure, political control, claims, disputes, and historical boundaries |
| Spatial renderer | Project the same spatial state onto the planet, known-world, regional, settlement, and close-up views without changing scale |
| World clock | Maintain world time, foreground lifecycle, calendar conversion, and skip targets |
| Scheduler | Queue due processes and decisions without updating every entity every frame |
| World-state repository | Own durable world partitions, stable entity identities, aggregate populations, and authoritative current state; load records on demand |
| Entity registry | Resolve stable IDs and hold only the active working set; it is not the complete population database |
| Relationship store | Track typed relationships such as residence, kinship, ownership, membership, employment, custody, control, and hostility, including links across unloaded partitions |
| Rules and Currents | Resolve weather, tides, decay, resource flows, disease, ecology, and other ongoing processes without requiring every affected entity to be resident in memory |
| Deed planner | Generate actions that an actor is actually eligible and able to attempt |
| Action resolver | Reserve costs, advance actions, resolve outcomes, and apply validated consequences |
| Mind service | Evaluate motives, memory, temperament, bonds, knowledge, and available choices |
| Event journal | Append consequential events and preserve causal links, witnesses, and information spread |
| Save repository | Commit coherent snapshots and journal progress with recovery protection |
| AI gateway | Request bounded decisions or narrative, validate structured responses, and account for spending |
| Presentation adapter | Render maps, places, people, movement, dialogue, alerts, and Chronicle views from state |

No module should keep a competing editable copy of another module's authoritative data. Use stable IDs and explicit interfaces.

### Map rendering and device adaptation

The map renderer uses a device-aware graphics profile. Low-power devices disable multisample antialiasing, use a default GPU power preference, and cap initial device pixel ratio at 1.0; other devices retain antialiasing and cap at 1.35. Existing adaptive resolution can lower toward 0.75 under sustained frame-time pressure. Rendering suspends when the page is hidden or the map is outside the viewport, resumes only when both are visible, and cleans up observers/listeners on unmount. WebGL context loss is prevented from silently leaving an active render loop; the renderer resumes on restoration. High-detail terrain is requested only when the camera approaches the surface, not during initial map load. Low-power devices also defer the material texture library until close zoom, cap terrain tile instances at 420 instead of 900, reduce self-shadow sampling from seven steps to four, and lower material anisotropy from eight to two. Image buffers and URLs are released, late texture uploads are discarded after unmount, and failed high-detail/material loads back off before retrying. This improves startup and lower-tier GPU cost without changing canonical geometry. A WebGL2/DecompressionStream fallback and measured older-device profiling are still required before universal compatibility can be claimed.

### Canonical geography and political map

The full geographic contract is in `simulation/GEOGRAPHIC-REALIZATION.md`. The governing rule is that all map levels are projections of one metric spatial state, not independent illustrations.

The geography compiler at `app/src/main/assets/simulation/geography.js` indexes authored region, place, feature, route, political-group, and government records. It preserves explicit region-control statements and existing normalized point pins, exempts mobile camps from fixed-pin requirements, and validates that every physical/weather entry declares its canonical spatial form. It reads the terrain frame and checks the terrain Sink diameter against the canon scale. It does not infer polygons from point pins or faction prose.

The Stillness political baseline must preserve these distinctions:
- Varrow governs the Heartlands, claims Greyroot and the Sink, and claims parts of the Drownland coast.
- The Mycel actually holds Greyroot despite Varrow's claim.
- The Deep Clans control the Spine's underground realm and claim the Sink; neither claimant holds the Sink.
- The Tide Courts govern the Drownlands while its coast sinks and its border changes.
- The Pale Holds govern the Pale.
- The Ash Concord governs the Ashward.
- The Warm Barrens remain no-man's-land.

Political geometry needs separate typed layers for sovereign control, de facto control, claim, dispute, occupation, autonomy, underground jurisdiction, and historical border. A faction's influence or reach is not automatically sovereign territory. The Rime Wall is an old Varrow–Pale border and must not be drawn as a current surveyed border without supporting canon.

Physical and political geometry must be versioned by world time and changed through causal events. The Drownlands shoreline and its political boundary move with subsidence; erosion, sediment, rivers, ice, settlement growth, roads, war, treaties, and conquest update the same spatial database. The map is a read-only projection of this state.

Scale anchors are fixed by current canon: Marrow is about eleven Earth diameters; the known-world patch is 940 km across; the terrain frame is 1,000 km with 30 km margins on every side; and the Sink is about 65 km across. The globe transform uses the 1,000 km frame scale, while its texture is cropped to the centered 940 km patch. The Sink raster radius fraction of 0.034 yields 68 km, within 5% of the approximate canon measurement. Existing map pins are normalized point positions, not geodetic coordinates or area boundaries.

**Current gap:** the compiler is loaded by the app and included in automated tests, and the renderer already has an eight-class Realm borders raster layer enabled by default, with a conservative repair that fills only tiny inland no-data holes fully enclosed by one class; coastal and mixed-control cells remain unassigned and unverified. The compiler and renderer are not yet unified through one versioned political geometry source. The Drownlands and Ashward region pins sample unassigned raster cells, but their expected territory pixels are within 1.0 km and 22.3 km respectively, so these are treated as offshore reference pins pending shoreline review. Canonical region and kingdom polygons, surveyed settlement footprints, and full terrain-to-canon visual validation remain unfinished. The 940/1,000 km globe-to-frame transform is now explicitly calibrated and covered by coordinate round-trip tests; screenshot verification at the live globe/map handoff remains open. Keep the world activation gate closed until the acceptance tests in the geographic realization specification pass.

## 6. Entity and relationship model

### Stable identity

Every persistent entity needs a stable internal ID that does not depend on its name, title, location, or current owner. Names can change; identity cannot.

Initial entity types should cover the world material already present:

- person and named creature;
- household and settlement;
- building and infrastructure;
- route and vessel;
- faction, institution, and market;
- ecosystem region and population group;
- distributed organism or network mind, such as a Mycel choir;
- item, resource stock, and important object;
- being and Leviathan.

Each record should include, where relevant:

- stable ID and entity type;
- source references into canon;
- creation event and provenance;
- lifecycle state;
- current location or spatial extent;
- components owned by the relevant systems;
- relationships to other entity IDs;
- last applied event sequence.

Do not use one generic relationship score for everything. A person may own a building without living in it, belong to a faction without obeying it, love someone while distrusting them, or control a route without owning the land around it.

### Lifecycle

Lifecycle states must be explicit and type-specific. For a mortal person, alive, dead, missing, travelling, imprisoned, and otherwise unavailable are not interchangeable. A building can be under construction, usable, damaged, abandoned, or destroyed. A ship can be docked, travelling, disabled, or lost.

A lifecycle transition must have a world timestamp, a cause, an actor or process, and its dependent effects. Never delete a persistent entity merely because it is no longer active.

### People and minds

The runtime should map the existing character records rather than invent a parallel personality system. The current mind fields in file 08 include Drives, Temper, Bonds, Magic, Health, Means, Knows, and Speaks. Preserve their meaning and existing scales.

Temporary conditions such as fatigue, fear, hunger, grief, suspicion, or confidence may be derived from events and current needs. They must not overwrite enduring traits or established biography.

A mind needs to distinguish:

- what the person wants;
- what they fear or value;
- what they can do;
- what resources and obligations they have;
- whom they trust, love, owe, obey, or oppose;
- what they have personally experienced;
- what they believe, including false beliefs;
- what they know how to do and which languages they speak.

Named people receive individual simulation detail. Groups such as households, crowds, armies, herds, and institutions can act through aggregate state where individual detail is not necessary. An unnamed person may become a fully tracked mind after a consequential event, as already specified in LIVING-WORLD.md. Promotion must preserve the group's population and history without duplicating a person.

Named beasts are characters and must use the same identity, memory, and event principles as named people, with species-specific biology and capabilities.

The Mycel requires a different agency model. Each network is one thinking choir spread across miles of soil; connected threads exchange memories, and it can move bodies it has fully grown through. It speaks through spores or a worked dead mouth, is vulnerable to fire and cold, and is starved by dry ground. Its established trade is secrets for bodies. Represent each network as one distributed mind with a spatial extent, connected threads, memory propagation, body access, and its own environmental limits. The faction The Choir in file 07 represents Mycel networks acting together; distinguish that wider coalition from the identity of each individual network. Do not model each fruiting cap or occupied corpse as a separate person, and do not assume that human household, family, or market Deeds automatically fit it.

## 7. Deeds and action execution

A Deed is a kind of action an actor may choose, not a script that forces the actor to act. The current file 20 contains 93 action entries and three supporting catalogues. The current entries are a useful first pass, not proof that every possible choice in Marrow has been covered.

The existing Deed fields provide a narrative foundation: kind, eligible actors, needs, motive, cost, duration, forms, failure modes, consequences, and connected entries. These fields are not yet a complete machine-readable execution contract. A conservative source compiler now indexes the 106 action entries, three supporting catalogues, and 434 Forms examples, assigns stable Deed IDs, and resolves connected references. It only normalizes explicit amounts and unambiguous exact durations; actor eligibility, prerequisites, motives, full cost models, failure conditions, and effects remain prose. This compiler is a validated source adapter, not an action resolver.

### Required runtime representation

Before a Deed can execute, it must be converted into a validated structured definition containing:

- stable Deed ID and source entry reference;
- eligible actor and group types;
- prerequisites and knowledge requirements;
- resource requirements, quantities or bounded ranges, and who pays;
- duration, completion conditions, and interruption rules;
- possible forms, constrained by culture, materials, skill, wealth, purpose, and local conditions;
- success outcomes and state effects;
- failure outcomes and partial costs;
- risks, detection, witnesses, and information consequences;
- affected entity IDs and the event types to append.

Do not infer precise quantities from vague prose. Unknown costs, rates, and durations remain explicitly unknown until supported by canon or approved operational decisions.

### Execution lifecycle

Represent an attempted action as a persistent process with explicit states:

1. Available — the actor is eligible and can know about the action.
2. Considered — the actor's mind weighs it against other options.
3. Planned — an intention exists, but no resources have been committed.
4. Reserved — required resources or capacity are committed.
5. In progress — the action has begun and has a completion condition.
6. Completed, failed, interrupted, or abandoned — a terminal outcome with a recorded cause.

A plan is not an event. An attempt is not a success. Costs must not be deducted twice. Failed or abandoned actions may still have consequences and must remain in the record.

The action resolver is responsible for applying all dependent effects atomically. A household moving, for example, changes residence, stores, labor, local demand, relationships, route exposure, and what nearby people can know. A Deed cannot update only the visible field and leave the rest of the world inconsistent.

### Forms and cultural variation

A Deed's form must emerge from the actor and context, not from a universal recipe. Relevant constraints include the actor's people, local custom, available materials, wealth, skill, tools, purpose, climate, law, and what they have seen others do.

Examples in LIVING-WORLD.md establish the intended principle: a Tidekin jetty, an Ashkin quay, a Deepfolk landing, a royal engine dock, and a smuggler's hidden dock may all answer the same broad need while looking and functioning differently. Such examples are possibilities, not mandatory templates for every member of a culture.

All 93 action entries already contain Forms examples: 360 indented examples in total, ranging from two to seven per Deed (about 3.87 each). This is useful authored variation, not proof that every example is exhaustive, fully source-grounded, or machine-executable. Audit the examples and compile them into validated runtime constraints; do not flatten them into mandatory cultural recipes.

## 8. Currents and autonomous processes

Currents are processes that continue whether or not an individual chooses them. Deeds are chosen actions; Currents are ongoing conditions and flows that shape what choices are possible and carry consequences forward.

Candidate process families already supported by canon include:

- weather, seasons, storms, tides, floods, freezing, and volcanic activity;
- food growth, harvest, spoilage, predation, reproduction, migration, and ecological change;
- distributed organism growth, network connectivity, memory exchange, and access to suitable bodies where established biology supports them;
- water availability, contamination, drainage, and supply;
- fatigue, healing, disease exposure, recovery, and mortality;
- decay, maintenance, wear, fire, erosion, and structural failure;
- transport capacity, route hazards, trade flow, stock, demand, and debt;
- rumor, message travel, institutional response, and changing political pressure.

Each Current needs a defined geographic scope, inputs, outputs, cadence, dependencies, limits, and event consequences. A process must not create resources from nowhere, move goods without a route, or spread a disease through a route contradicted by its established pathology.

Use event scheduling and elapsed-time accumulation. Do not run every creature, household, market, and building on every animation frame. Fine detail can be local; distant regions can be aggregated as long as their causal effects remain consistent.

### Physical geography, climate, and biome succession

The rendered terrain is a projection of changing physical state, not a static painted backdrop. A biome label classifies current conditions; it is not a permanent region type or an instruction to paint a fixed texture. The model must explain why a location is cold, hot, wet, dry, windy, fertile, frozen, or otherwise distinctive, consistently with Marrow's established geography and cosmology.

Represent the physical world as coupled fields and entities at appropriate spatial resolutions. Depending on source support, the model should account for:

- planetary and regional drivers: latitude, elevation, landform, celestial and seasonal forcing, atmospheric circulation, prevailing winds, ocean currents, and canon-established supernatural influence;
- hydrology: precipitation, snowpack, melt, infiltration, groundwater, runoff, watersheds, river discharge, sediment load, lake and wetland levels, coastal processes, and flooding;
- geomorphology: bedrock and substrate, uplift and subsidence where supported, tectonic and volcanic activity, weathering, freeze-thaw, slope stability, mass wasting, erosion, transport, and deposition;
- soils and surface cover: soil formation and loss, moisture, nutrients, vegetation succession, fire, grazing, cultivation, and human or creature disturbance;
- climate and ecology: temperature and moisture regimes, seasonality, habitat suitability, species ranges, migration, reproduction, mortality, disturbance, and ecological succession.

These systems are coupled. Climate influences water and vegetation; vegetation alters runoff, soil retention, and fire behavior; rivers transport sediment and reshape valleys and deltas; coasts respond to waves, currents, sediment supply, and sea level; elevation and landforms influence local climate; organisms and civilizations alter their surroundings. A changed biome must result from changed conditions and ecological succession, not a random biome swap. A stable biome remains stable when its drivers remain stable.

Use process-appropriate timescales. Weather and flow can change hourly or daily; floods, fires, landslides, and storms can change terrain rapidly; soil and vegetation succession may take seasons to centuries; large-scale erosion, deposition, uplift, and coastline change may accumulate over decades to millennia. These are modelling categories, not hard-coded Earth rates. Rates, thresholds, and forcing must be derived from Marrow's canon, validated physical assumptions, or explicitly marked engineering approximations. Never invent precise geological parameters and present them as canon.

Spatial resolution must be hierarchical. Planetary or regional fields carry broad conditions; watersheds, mountain systems, coastlines, and ecological regions refine them; local terrain tiles and entities resolve visible detail. Aggregation is permitted only when it preserves mass, water, energy, population, and other relevant quantities within declared tolerances. Refinement and coarsening must conserve state and preserve stable geographic identity. The viewport may request finer visual detail, but it must not decide whether underlying physical processes run.

Terrain changes are authoritative world-state changes with provenance and timestamps. The renderer derives elevation, slope, water, sediment, surface cover, and biome appearance from committed state. It must not independently animate a river into a new path or repaint a forest without a corresponding world-state transition. Historical terrain can be reconstructed from snapshots and events where data supports it; missing history must be identified rather than fabricated.

### Implemented physical-process foundation and its boundary

`simulation/landscape.js` is the first executable landscape process kernel, not a claim that the planetary model is complete.

Its state is a set of stable spatial cells with explicit area, bedrock elevation, soil depth and bulk density, surface and soil water, storage capacities, runoff fraction, erosion coefficient, sediment transport capacity, suspended sediment, and directed downstream links. Each step receives one explicit precipitation and evaporation forcing record per cell. It then applies local infiltration and evaporation, computes downhill erosion and water/sediment transfers from a shared pre-routing state, applies deposition, and validates both per-step and cumulative budgets.

The kernel deliberately has no guessed default rates, climate generator, random biome transitions, or hidden Earth-derived constants. Physical coefficients and forcing must be supplied by a separately validated Marrow-specific model. Its current limits are equally important:

- It models surface and soil water storage, not a complete hydrological cycle. There is no groundwater exchange, snowpack, melt, evapotranspiration partitioning, channel hydraulics, lake storage, floodplain, or ocean model.
- It models soil-layer erosion and sediment transport/deposition over a supplied cell graph. It does not yet model bedrock weathering, tectonics, volcanic deposition, landslides, glacial action, coastal erosion, or evolving river networks.
- It does not calculate climate, temperature, precipitation, winds, currents, habitat suitability, vegetation, species populations, or biome transitions.
- It is not yet part of the runtime save schema, scheduler, skip executor, terrain generator, map projection, or activation gate.

The module's tests prove only the implemented contract: deterministic repeatability, input immutability, cell-order independence, explicit forcing validation, checkpoint budget validation, and conservation of water and sediment through the tested process. They do not prove global physical realism or long-horizon accuracy. Integration requires calibrated Marrow-specific inputs, cross-scale aggregation rules, journal provenance, checkpoint migration, and comparison against controlled physical test cases before this module can contribute to activation readiness.

### Geological and ecological verification

Tests must include long-horizon and boundary cases, not only single-step examples: cumulative river erosion and deposition; watershed and sediment continuity; slope failure; floodplain and delta changes; coastline retreat or accretion; vegetation succession after disturbance; biome transitions driven by changing climate or hydrology; and stable conditions that should not drift. Validate conservation, monotonicity where physically required, bounded rates, reproducibility, and cross-scale consistency. A one-year skip should not cause implausible mountain ranges to appear; a sufficiently long sequence should be able to produce substantial change when modeled causes support it.

## 9. Decisions, AI, and the spending cap

### Who decides

A person's choices should reflect that person's own drives, temperament, bonds, knowledge, means, health, fears, and circumstances. A group's choices should reflect its internal structure and the people who can actually influence it.

The AI may make high-level choices for minds when budget is available, consistent with Hunter's product decision. It must choose from valid opportunities and return a structured intention or action request. The deterministic rules engine validates eligibility, knowledge, costs, timing, and consequences before any state changes.

When the monthly AI budget is exhausted, deterministic decision rules continue the world. The world becomes less narratively rich, not less alive.

### AI is not the authority on state

- AI may propose a choice, explain a motive, write dialogue, create a letter, name a newborn, or narrate a witnessed event.
- AI must not directly edit entity state, invent a resource transfer, declare a death, move a person, or create a new canon law without a validated action or approved rule.
- AI inputs must contain only the knowledge available to the acting mind, except for beings whose established omniscience is a deliberate exception.
- AI outputs must be schema-validated and checked against current state before execution.
- A stale AI response must be rejected or re-evaluated if its assumptions no longer match the world.
- Narrative text is not evidence that an event occurred. The event journal is the evidence.

### Budget control

The AI gateway needs a hard monthly budget ledger. Reserve expected cost before a call, record actual provider usage after it, and reject or downgrade calls that would exceed the cap. Use importance and narrative value to rank eligible calls. Keep deterministic fallback behavior for every AI-assisted function.

The API key must never be written into the canon repository, world save, event log, Chronicle, crash report, or AI prompt. The existing generic preference bridge is not an acceptable secret store. Android should use platform-backed encrypted secret storage; the web version should use a secure, explicit session or credential strategy rather than silently treating ordinary localStorage as a vault.

## 10. Knowledge, witnesses, and rumor

Objective world events and individual beliefs are separate records.

When an event occurs, determine who could perceive it directly. People may then learn through conversation, letters, messengers, ships, institutions, magical communication, or other established means. Each information item should preserve:

- the event or claim it concerns;
- the source or speaker;
- when and where it was learned;
- the path by which it travelled;
- confidence or credibility;
- whether it is direct observation, testimony, rumor, inference, or deliberate deception.

Knowledge can be incomplete, outdated, mistaken, or contradictory. Do not grant ordinary inhabitants access to the global entity database. The beings' established world-wide awareness is a distinct exception, not a pattern for mortal minds.

The world journal records what happened. A person's memory records what that person experienced or learned. A Chronicle report may summarize both, but must label the difference.

## 11. Events, causality, and history

Every consequential state change must be committed with an event record. An event should include, where applicable:

- stable event ID and monotonically increasing sequence;
- world timestamp and location or affected area;
- event type and participating entity IDs;
- initiating cause, action, and outcome;
- resources consumed, created, moved, or destroyed;
- earlier events that materially caused it;
- witnesses and information generated;
- random seed or stored outcome for reproducibility;
- source references and confidence where the event is inferred.

The journal is append-only. If a prior record is wrong, add a correction or superseding record; do not silently rewrite what people previously witnessed or believed.

Current state is a materialized view of the latest applied events and processes. Periodic snapshots make loading efficient, while the journal provides auditability and recovery. The event journal is not the same thing as the public changelog in file 15.

## 12. Persistence, recovery, and multiple devices

### Local save contract

A world save must contain a coherent checkpoint:

- world ID and world timestamp;
- save schema and simulation engine versions;
- canon revision used to initialize or last reconcile the world;
- entity and relationship state;
- active processes and in-progress actions;
- pending scheduled work;
- local knowledge and memories;
- event sequence and journal position;
- deterministic random state;
- skip progress, if a skip is in progress;
- AI budget ledger and call references, excluding secrets.

Write the save as a transaction. A failed write must leave the previous valid checkpoint usable. Use temporary writes, flush and verify, then atomic replacement where the platform supports it. Keep at least one recoverable prior checkpoint and validate checksums before loading.

Do not use the current direct-overwrite, error-suppressing file bridge as the only save path. On Android, implement a dedicated atomic save interface backed by app-private storage. In the browser/PWA, use transactional IndexedDB rather than localStorage for the world database. Keep a portable export format for backup and migration.

### Canon and save separation

The WorldSmith repository is public. Runtime history, private notes, credentials, and mutable save data must not be pushed into the public world/ directory or committed as ordinary Git changes.

A save references the canon revision it was built from. A later canon update requires an explicit migration or expansion event; it must not silently overwrite a running world's present.

### Cross-device continuity

The product vision expects the same world to be available on the phone and Chromebook, but the current repository does not provide a private world-save service.

Treat storage as a provider interface so local save, export/import, and a future private sync service can be added without rewriting simulation logic. Until a secure sync provider exists:

- local saves on two devices are separate copies;
- importing a save must identify its world ID, revision, schema, and last event;
- conflicting branches must be detected, not merged with last-write-wins;
- only one active writer should advance a given save at a time;
- an explicit backup/export is safer than silently uploading world state to the public canon repository.

The final cross-device provider remains an implementation decision. Do not promise automatic cross-device continuity until it is implemented and tested.

## 13. Simulation scale and presentation

The camera is an observer. It must never determine which parts of Marrow advance.

Use four presentation scales already described in LIVING-WORLD.md:

1. World — globe, major geography, large movements, and world-wide alerts.
2. Region — routes, settlements, ships, armies, weather, and regional pressures.
3. Place — canon-accurate streets, districts, buildings, and named inhabitants.
4. Scene — a close overhead view of a specific event, with movement and speech.

Every scale reads the same underlying state. Zooming in increases visual detail; it does not start a separate simulation or change event outcomes.

**The world is not stored inside the map.** Marrow's authoritative state exists independently as durable, evolving world data: entity identities and current records, relationships, populations and aggregates, spatial facts, active processes, scheduled work, and the append-only event journal. The map is a read-only spatial projection of that state. It can be opened, closed, zoomed, rebuilt, or replaced without creating, deleting, pausing, or changing the world it displays.

The renderer requests a view of the world; it does not own the world. It receives the relevant geography, visible entities, current conditions, and event effects from the simulation and presentation adapters. Map pins, rendered characters, meshes, labels, animations, and scene objects are disposable presentation objects. Their existence in memory is not proof that an entity exists, and their absence from the screen is never proof that an entity stopped existing.

**The simulation does not need every person and object loaded at once.** The durable world repository holds the full authoritative population and state, while the runtime maintains a bounded working set. Entities are hydrated by stable ID when a scheduled process, decision, event, inspection, or close-up view needs their detail. When no longer needed, their runtime objects can be released after all state changes are committed. Their identity, history, relationships, needs, memories, and pending work remain in persistent records or compact state representations.

Use level-of-detail simulation as well as level-of-detail rendering. Named people and active scenes may receive individual updates. Distant households, populations, markets, and ecosystems may be represented by aggregates and scheduled processes. Aggregation must preserve conservation, migration, disease pressure, resource flow, relationships that matter to outcomes, and important event causes. When a consequential event requires individual detail, promote the relevant people or objects from an aggregate into stable individual records. Promotion must conserve population and history, avoid duplicate identities, and preserve the aggregate's prior causal record. Demotion may compact inactive detail again, but must never erase consequential personal history or merge distinct named identities.

A scheduler determines what needs processing from elapsed world time, due work, dependencies, and event triggers. It does not scan every entity on every render frame. A regional Current can update an aggregate; a household process can hydrate its members; an individual decision can load one mind and its relevant relationships. Each transaction commits to the authoritative state and journal before a renderer is told to depict it.

A scene may fail to render, an animation may be skipped, or a device may lack the performance to display every actor. The underlying event still occurs and remains in the journal. Reopening the map reconstructs the correct view from current state and event history rather than relying on objects left alive in graphics memory.

## 14. Canon invariants the engine must protect

These are not optional simulation flavor rules:

- Mortal souls pass to the Quiet one way. No mortal soul returns.
- Pall can move and animate bodies, but it does not restore the person or return the soul.
- Ancient essence reformation is a distinct established process and must never be generalized to mortal resurrection.
- Mortal magic cannot create energy from nothing and has a cost.
- Magic granted by a being is free to the recipient under the current source text; the being may withdraw its gift.
- Beings operate outside ordinary physics and have their own established powers and agency.
- Ordinary inhabitants do not share the beings' world-wide knowledge.
- Ichor is not ordinary matter and must retain its established special behavior.
- Creature biology, disease transmission, travel, and resource movement must obey their authoritative source entries.

### Unresolved magic authority conflict

The approved cosmology interview decisions state that a Leviathan can grant magic to multiple mortals and that exceeding its gifting capacity can exhaust or incapacitate it, destabilize existing gifts, and cause additional gifts to fail.

However, the current magic source says only the beings themselves can grant magic, while the Leviathan source describes Leviathans as companions who answer to their being. The source does not yet define whether a Leviathan's gift is its own, a being's gift conveyed through it, or a distinct mechanism. Recipient cost, withdrawal, and persistence rules are also not settled.

This is a confirmed source conflict, not an implementation detail. Do not encode Leviathan gifting, its capacity, or its costs into the runtime until the authority and mechanics are reconciled. Preserve the approved Q39/Q40 decisions and request a canon clarification; do not silently discard either side.

## 15. First vertical slice

A first slice should prove that a small part of Marrow can live, not attempt to simulate the whole planet.

**Recommended candidate: one household in Frosthold, then its connection to the wider town.** Frosthold has an established layout, about 3,000 inhabitants, roughly 400 turf houses, a central Moot Ring, Ice Barrows, a cold environment, and established hunting and marine food sources. Its current state is comparatively quiet, avoiding the Greywater Fever and Lastlight relic rush as initial confounding systems.

The exact household and its members must come from established entries or be introduced as a clearly recorded runtime household without changing canon. Do not invent a named family and present it as an existing source fact.

The slice should demonstrate:

1. household membership, stores, shelter, needs, and work;
2. food and fuel consumption with local replenishment;
3. seasonal weather and travel constraints;
4. an individual making a choice from their actual knowledge and motives;
5. a Deed reserving resources, taking time, and producing a validated outcome;
6. a Current changing conditions without anyone choosing it;
7. a message or rumor travelling to someone who was not a witness;
8. a durable event record and recoverable save;
9. a camera change that reveals more detail without changing the simulation;
10. a repeatable test showing that the same initial state and random seed produce the same result where determinism is required.

Frosthold is a recommended engineering test location, not a new canon decision.

## 16. Test strategy and completion gates

### Unit tests

- calendar conversion, 26-hour day, 388-day year, Stillness start, and skip boundaries;
- stable entity IDs and typed relationships;
- lifecycle transitions and forbidden transitions;
- Deed eligibility, resource reservation, duration, failure, cancellation, and idempotency;
- resource conservation and route capacity;
- knowledge provenance and rumor propagation;
- save transactions, checksums, migrations, and crash recovery;
- AI output validation, stale-response rejection, and budget enforcement.

### Integration tests

- the Frosthold household slice from initial state through several world days;
- a closed route changing supply without teleporting replacement goods;
- a disease event following only its established transmission route;
- two people receiving different information and making different choices;
- closing and reopening the app without advancing time while it was closed;
- interrupted skip resuming without duplicated events;
- a rendering failure leaving simulation state intact.

### Completion gates

A capability moves through five explicit statuses:

1. Documented — source material exists.
2. Specified — its state, rules, dependencies, and outcomes are defined.
3. Implemented — working code exists.
4. Tested — relevant automated and integration checks pass.
5. Active — it is enabled in the running world and its persistence has been verified.

No system is called simulation-ready merely because its prose is detailed.

## 17. Implementation sequence

1. **Close the source audit.** Reconcile conflicts, inventory all entity types and Deeds, complete missing forms, and identify unknown quantities without inventing them.
2. **Build the safe runtime shell.** World clock, foreground lifecycle, atomic local save, schema versioning, stable IDs, event journal, and invariant tests. Do not start world time yet.
3. **Build one vertical slice.** Frosthold household, food, fuel, work, shelter, weather, and one complete Deed.
4. **Add local minds and groups.** Needs, drives, memory, knowledge, relationships, intention, and promotion from aggregate populations.
5. **Add Currents.** Ecology, seasonal pressure, trade, disease, wear, and migration, each with causal tests.
6. **Add AI selectively.** Validated decisions, dialogue, Chronicle, budget ledger, secure credentials, and deterministic fallback.
7. **Add geographic detail.** World, region, place, and scene views backed by the same simulation state.
8. **Scale and harden.** Larger populations, skip performance, save recovery, cross-device provider, long-duration testing, and expansion support.

Do not begin a planet-wide simulation before the first slice can prove correct causality, persistence, and recovery.


## 18. First slice implementation record

**Frosthold household slice — implemented and tested in isolation, not active.** The module `app/src/main/assets/simulation/frosthold-household.js` provides a deterministic daily household update, configurable food and fuel stores and demand, a severe-cold input, separate unmet-need counters, and an append-only local event history. It now also supports bounded provisioning jobs: required inputs are reserved at start, work advances by whole days, interruption preserves progress, completion adds the declared output exactly once, and cancellation returns reserved inputs. Snapshot/restore preserves active jobs and event history.

The initial household is unnamed and runtime-generated. Its member count, stores, consumption rates, and scenario conditions are explicit test inputs, not canon facts. The slice does not infer Frosthold's real household size, diet, fuel source, weather sequence, work, replenishment, or survival thresholds. It does not start the world clock, load into the app, persist to device storage, execute Deeds, or simulate the town. Its purpose is to prove deterministic state transitions and traceable consequences before adding those dependencies.

**Persistence boundary — implemented in isolation.** The slice now saves and restores through the two-slot store using an adapter. Tests verify that active interrupted work survives a save/load cycle and that a corrupt newest generation falls back to the previous committed state without losing its reserved inputs. The remaining boundary is the Android Native file adapter and real process-kill/restart testing; the slice is still not loaded by the app. Scenario quantities remain test inputs, not canon.


## 16. Cinematic event sources and world-visible consequences

**Product requirement confirmed by Hunter, 2026-12-16.** Every consequential event in Marrow must be observable as it happens, and its actual outcome must be visible in the world. This is a presentation of simulation truth, not a scripted narrative layer.

### One event, multiple views

The event journal is the source of truth. A presentation adapter subscribes to committed events and assembles a view model for:
- a live event/action card that identifies what is happening, where, who is involved, and whether it is proposed, underway, or resolved;
- an expandable cinematic source containing the event's actual sequence of actions, dialogue when present, witnesses, physical effects, causal links, and resolution;
- the relevant map/globe/settlement scene, showing the same entities and state changes in spatial context;
- the Chronicle, which retains the durable account after the live moment has passed.

These are different views of the same event IDs and state. They must never maintain independent outcomes or invent effects for dramatic presentation.

### Event lifecycle and honest presentation

The UI must distinguish an intention from an attempt, an action in progress, and a committed result. It must not show success before the resolver commits success. Failed, interrupted, abandoned, partial, and mixed outcomes are first-class events. A scene may reveal uncertainty while an action is unresolved; it must not imply an outcome that has not occurred.

When an event has meaningful visual consequences, the renderer applies them from the committed state: entity movement, changed occupancy, damaged or constructed structures, altered stocks, environmental effects, casualties, changed control, or other supported world-state effects. Effects persist for as long as the underlying state persists. Transient animation must not substitute for a durable state change.

### Emergent, not authored as plot

No library of fixed story scenes may decide what happens. The simulation's eligible actors, minds, Deeds, Currents, rules, available resources, knowledge, and uncertainty determine what can be attempted and how it resolves. The renderer uses reusable visual grammar and composable actions/effects to depict the resulting event. It must not restrict the world to a small list of prewritten plot outcomes.

The requirement is broad: ordinary work, travel, trade, care, arguments, discovery, diplomacy, violence, disasters, and rare supernatural events all use the same event pipeline. The user's illustrative example in the 2026-12-16 conversation is not a request to add that particular scenario to canon.

### Camera and geography

Watching is observational. Camera position, zoom, selected event, or whether a place is currently visible must not alter actor choices, event probability, simulation cadence, or outcomes. The map is a view into one continuous world. Opening an event card or zooming into its location reveals more detail about the same event; it does not start a separate instance.

### Coverage and verification

For each event type implemented, tests must verify:
1. a committed event can produce a card and a scene source from the same event identity;
2. success and failure both render their actual committed consequences;
3. the map and Chronicle agree with the authoritative state and causal event chain;
4. reopening or replaying a view does not reapply effects or duplicate events;
5. an event remains discoverable after it leaves the live feed;
6. presentation failure cannot change or roll back simulation state.

This requirement is documented and approved, but is not yet implemented in the app. The current Frosthold household slice still has no integrated event presentation, map consequence renderer, or active world clock.



**Native adapter boundary — loaded, dormant, and not yet verified across process death.** The app loads `persistence.js` and `native-adapter.js` after its file bridge is available, then constructs a `marrow-world` save store. Store construction performs no reads or writes, loads no world snapshot, and advances no time. Unit tests cover the adapter contract. Android process-kill/restart recovery and full world-snapshot integration remain outstanding.

## 19. Observer-scale inspection, intervention, and cosmic presence

**Product and canon direction approved by Hunter, 2026-12-16.** The Observer is not limited to a strategic camera or a map-level spectator. The Observer can focus on anything in Marrow at any point and at any scale, and can plant thoughts and ideas into any target. The beings must exist as actual cosmic entities in the Observer's spatial view and may wander the cosmos or descend to Marrow at any size they choose.

### Unrestricted inspection

The Observer's selection system must resolve any entity or thing in the authoritative world registry, not merely currently rendered or nearby objects. This includes:
- any mortal, from a ruler to an otherwise unremarkable peasant;
- every named or unnamed living animal, plant, fungus, and other lifeform;
- distributed minds such as a Mycel network;
- any being, Ancient, or Leviathan;
- any relic, leaving, structure, tool, object, or place;
- any other registered or discoverable world entity.

The Observer can move continuously between cosmic, planetary, regional, settlement, household, individual, and microscopic/detail views. There is no gameplay visibility, distance, line-of-sight, rarity, importance, or scene-loading restriction on Observer inspection. The renderer may stream detail as needed, but the authoritative entity and its continuity remain the same. A focus change is observational and does not advance time, alter simulation state, or create a duplicate.

Observer inspection may expose the target's complete actual state and history, including internal thoughts, knowledge, memories, motives, relationships, and hidden conditions. This is privileged Observer knowledge; it must not leak into ordinary inhabitants' minds, local AI prompts, public records, or dialogue unless an in-world process makes it known.

### Thought and idea planting

Planting a thought or idea is an explicit Observer intervention, distinct from camera movement and inspection. Any target may receive it; the Observer's authority does not impose a target-category restriction. The event record must preserve:
- Observer as the intervention source;
- exact target identity;
- the thought or idea planted;
- world time and location/context;
- the target's state before and after the intervention;
- later responses and causal consequences, linked to the originating intervention.

The planted thought is a real input to the world, not a scripted scene or guaranteed outcome. It must not silently rewrite unrelated memories, personality, relationships, or the target's entire future. The target's subsequent behavior is resolved and recorded by the ordinary simulation. This preserves a traceable distinction between the Observer's intervention and what the world does with it.

### The beings as spatially present cosmic entities

The beings are represented as actual entities in the cosmic view, with spatial presence and movement. Their presentation must be derived from their established identities, forms, scale, and nature, not generic god icons. The Observer can watch them wander, turn their attention toward Marrow, approach it, and descend.

Any being may manifest on or near the planet at whatever size it chooses. Scale is not a physical limitation for beings, who exist outside physics. The manifestation must nevertheless be represented as a real entity in the same authoritative world, with location, chosen scale/form, actions, and any consequences it causes. A descent is not a cutscene or a separate instance. If it changes the planet, that change must flow through the world state and event journal. Mortals may or may not perceive the being; Observer visibility does not imply mortal visibility.

### Interface and rendering

- A universal focus action must work from the globe, map, event cards, search, Chronicle, and entity links.
- A scale transition may be cinematic, but it must preserve exact target identity and world continuity.
- The cosmic view must show the beings as spatially present and capable of movement; the planet and its surroundings remain part of the same navigable space.
- A being's descent and chosen scale must be visible in relation to geography and other entities, not represented only by a text notice.
- The UI must distinguish observer-only information, public in-world knowledge, and a thought planted by the Observer.
- Observer inspection never changes the world. Thought planting does and therefore enters the authoritative event journal.
- Presentation must never constrain what the simulation can represent. It should stream the required detail for the selected target without requiring every microscopic entity to be rendered simultaneously.

### Verification

Tests must establish that:
1. an entity can be selected at every supported scale without a visibility or proximity gate;
2. focusing the same entity from different views resolves to the same stable ID and state;
3. inspection does not advance time or mutate the world;
4. Observer-only information never appears in ordinary actor knowledge without a causal information path;
5. thought planting creates one durable intervention event with exact provenance and target;
6. downstream actions are not predetermined by the planted thought;
7. beings can move through cosmic space and manifest at different chosen scales without duplicate identities;
8. a being's planetary manifestation and its consequences are visible in the same map/world state;
9. rendering or camera failure cannot alter the simulation.

This direction is approved and documented. It is not yet implemented in the app or active simulation.


## 20. Observer primitive implementation record

**Implemented in isolation; not active in the app.** The module `app/src/main/assets/simulation/observer.js` provides:
- unrestricted lookup/focus by stable entity ID through the authoritative registry, without distance or visibility checks;
- read-only inspection of the entity's actual stored state and its journal-linked history;
- thought planting into any registered target category, recorded as an objective event with Observer source, target, content, world time, and shared event identity;
- a target-side thought record that later mind/simulation systems can consume without treating the thought as a forced action.

Tests cover ordinary people, animals, plants, relics, beings, objects, and distributed minds, read-only inspection, event provenance, and invalid targets/inputs. This is a tested primitive only: the app does not yet load it, no full mind service consumes planted thoughts, and no cosmic scene or universal focus UI exists yet. The module does not start or advance the world clock.


## 21. Persistent Mind Bibles for AI-driven inhabitants

**Approved product requirement, 2026-12-16.** Every AI-driven character, creature, and thinking entity must have a persistent Mind Bible: its authoritative in-world identity and inner-life reference. Each entity experiences Marrow as reality and does not know it is simulated, AI-driven, or software. The beings are a special case: each genuinely understands itself as a godlike being, with individual identity and motives, while remaining unaware of out-of-world implementation.

The full specification is maintained in `simulation/MIND-BIBLES.md`. It defines identity and self-understanding, nature and perception, personality, drives, knowledge and uncertainty, memory, relationships, capabilities and limits, voice, change over time, prompt isolation, persistence, budget fallback, and verification.

Implementation requirements:
- Bind each Mind Bible to a stable entity ID and version it. Canon facts, generated detail, acquired knowledge, current beliefs, memories, and temporary conditions remain separately typed.
- Build entity-specific model context from an allowlist. Ordinary minds receive only their own identity, legitimate knowledge, relevant memories, current perceptions, and eligible actions. Never pass global state or Observer-only inspection to them.
- Preserve the beings' established world-wide awareness of Marrow as a specific canon exception, not as access to software, provider metadata, project files, or the Observer interface.
- Keep animal cognition species-specific. A living plant or fungus does not automatically become a conscious AI mind. The Mycel network remains one distributed mind per connected choir, not one agent per body or fruiting cap.
- AI proposes intentions and language; the simulation validates and commits actions and consequences.
- Persist memories and learning with event provenance. Do not rely on provider conversational memory or regenerate a character's past from scratch.
- When AI is unavailable or budget is exhausted, deterministic rules preserve the same entity and continuity.

No entity may refer to prompts, API calls, tokens, model providers, developers, game mechanics, saves, or simulation internals as in-world facts. In-world theology about creators or gods is permitted only when supported by that entity's culture, canon, and knowledge. The beings' beliefs about the Observer must preserve the established historical distance and uncertainty.

**Implementation status:** versioned Mind Bible records, event-provenanced memory/knowledge updates, and an isolated entity-specific context assembler are implemented in `app/src/main/assets/simulation/minds.js`. `app/src/main/assets/simulation/decisions.js` adds a strict intention/action proposal gate: models can select only currently eligible action IDs, permitted targets, declared parameters, and claims supported by the entity's own evidence IDs. It returns a validated proposal and cannot mutate world state. Automated tests cover mortal, creature, distributed-mind, and being-specific awareness; metadata isolation; memory provenance; and invalid actions/targets/claims. These modules are not loaded by the app, have no provider adapter or durable save integration, and do not schedule decisions or execute actions. Next: persist mind records and action/event transactions atomically, then add a provider-neutral adapter and deterministic fallback.

## 22. Validated world-and-mind save snapshots

**Implementation record, 2026-12-16.** The isolated save pipeline now has three layers:

1. `persistence.js` writes alternating slots, verifies serialized payloads, and commits a manifest only after a slot validates. It can fall back to the previous generation or discover the newest valid slot when the manifest is damaged.
2. `snapshot.js` combines a frozen clock, entity registry snapshot, relationships, scheduled processes, journal, deterministic random state, and Mind Bibles into one envelope. It validates the base save schema and confirms every Mind Bible is unique and bound to an entity in that same save.
3. Android's native file bridge performs synced temporary-file replacement and retains a backup for recovery. Browser writes verify the stored value and return a failure signal.

The modules are covered by deterministic tests for normal save/restore, checksum corruption, interrupted manifest commit, damaged manifest recovery, orphan minds, duplicate minds, and invalid clock state.

**Boundary:** these components are not loaded by the app and have not been exercised through Android process termination, device restart, browser storage pressure, or a running simulation. They establish a save pipeline; they do not establish an active world. Before activation, connect the adapter to the app lifecycle, add crash/restart integration tests, and prove that an interrupted world transaction cannot produce a save containing only half its consequences.

## 23. World state is authoritative; the map is a projection

**Product architecture clarification confirmed by Hunter, 2026-12-16.**

Marrow is a persistent world whose active existence is entered through its living map. The map is not a passive view onto a world that continues elsewhere: opening the living map enters Marrow, and leaving that view suspends the entire world. While inside, the world advances everywhere regardless of camera position or focus. The map and scenes are the visual expression of that same authoritative world, not separate simulations or containers. The distinction is foundational, not merely a rendering optimization.

### Authority and ownership

- The world-state repository owns the durable truth: stable identities, current entity state, relationships, spatial locations and extents, population aggregates, scheduled processes, active actions, memories and knowledge, resources, and event history.
- The event journal records what happened and why. Current world state is a materialized, recoverable result of committed events and process updates.
- The scheduler and simulation systems decide what advances. They operate from world time, due work, dependencies, and causal triggers, not from camera position or rendered-object count.
- The map, globe, settlement views, scene views, event cards, and Chronicle are the visual and observational expression of the same authoritative world. They do not own competing mutable versions of world truth. The simulation and its visual world are one product and one runtime, not independently startable systems.
- Visual objects are temporary. A character mesh, map pin, animation, or scene can be destroyed and recreated without affecting the entity it depicts.

### Full world, bounded working set

The world may contain far more persistent entities than a phone or Chromebook can keep loaded at once. Therefore:

1. Durable storage contains the complete world identity and its authoritative records, partitioned by suitable geography, entity type, or other access pattern.
2. The runtime loads only the records needed for due simulation work, causal dependencies, the current interaction, and the active presentation view.
3. Scheduled processes can operate on compact regional, ecological, institutional, market, household, or population aggregates when individual detail is not needed.
4. A person, animal, object, or place can be hydrated into a detailed runtime record when an event, decision, Observer inspection, or close-up view requires it.
5. Hydration never creates a new identity. It resolves the existing stable ID and restores its state, relationships, relevant history, memory, and pending work.
6. When detail is no longer needed, the runtime can release the in-memory object after committing changes. Persistent identity and consequences remain.
7. Promotion from an aggregate to individual records conserves population and resources, preserves causal history, and prevents duplicate people. Compaction may reduce inactive detail but cannot erase named identities or consequential memories.

This is not permission to simulate distant regions carelessly. Aggregates must preserve the quantities and causal influences that matter to later outcomes. If an event depends on a particular individual, the simulation must resolve or promote that individual before applying the consequence.

### Event-to-view flow

The authoritative flow is:

1. World time or a causal trigger makes a process or decision due.
2. The scheduler loads the minimum required state and dependencies.
3. Deterministic rules and, where available, an entity's bounded mind produce or validate an attempted action.
4. The action resolver commits costs, state changes, outcomes, and causal links as one transaction.
5. The event journal and materialized world state are updated durably.
6. Presentation adapters publish an event/view update to any interested map, scene, event card, or Chronicle.
7. The renderer depicts the committed result in the active living map. If the Observer is focused elsewhere within Marrow, the event still happens and is recorded; it can be opened as a live scene while it unfolds. If the living map is exited, world time and all processes suspend, so no new event happens until the Observer returns.

No renderer callback may cause a world action merely because an animation started or finished. Animation is evidence of presentation, not authority for the event.

### Observation and loading

- The Observer can request any stable entity or place by identity, even if it is outside the current viewport or not currently hydrated.
- Inspection loads the required record and history on demand. It does not require all of Marrow to be resident in memory.
- A focus request can stream progressively richer detail: cosmic, planetary, regional, settlement, household, individual, microscopic.
- The active map viewport may prioritize which visual assets and nearby details to load, but it never decides which world processes run. All of Marrow advances while the Observer is inside the living map, including places outside the viewport.
- Opening a live scene focuses the Observer on an event as it unfolds from committed simulation actions, entity behavior, dialogue, witnesses, and physical consequences. It is live observation, not a prewritten cutscene or merely a retrospective replay. The scene remains part of the active living map and does not pause world time.
- Historical reconstruction may additionally rebuild a past event from its committed journal and entity history, but it is a separate, secondary capability. It must not be confused with or substituted for live observation, and it must never invent missing actions or dialogue.
- Closing a scene, changing focus, moving or zooming the camera, or rebuilding a view does not change world truth or pause the clock.
- Exiting the living map suspends world time, the scheduler, active actions, currents, and all other world processes together. Returning resumes from the exact durable state. This suspension is invisible to inhabitants: they experience no pause, gap, or discontinuity.
- A view may be closed, moved, zoomed, rebuilt, or temporarily unloaded without changing world truth. The integrated Marrow runtime is not activated until both the simulation and the visual world are complete and operate together.

### Integrated world-and-visual activation gate

**Hunter's explicit product decision, 2026-12-16:** neither Marrow's world clock/simulation nor its live visual world may start until both are complete and integrated. They are one and the same product. The map is not an optional client that can be added after the simulation, and the simulation is not permitted to run invisibly while the visual world is unfinished.

This creates a hard activation gate:

1. The world-state model, persistence, scheduler, causal rules, Deeds, Currents, minds, Observer capabilities, and event history must be sufficiently complete to support the intended living world.
2. The visual world must be sufficiently complete to represent that same state: world/globe, geography, regions, settlements, buildings, inhabitants, creatures, movement, cosmic entities, focus/inspection, and live event presentation at the required scales.
3. Both must be connected to the same authoritative identities, spatial data, clock, committed events, and state transactions. No shadow map-state or invisible simulation-state may diverge from the other.
4. End-to-end tests must demonstrate that real simulation events produce corresponding visible changes and watchable scenes, and that visual operations cannot invent, suppress, or alter world outcomes.
5. Only after the integrated readiness review passes may the initial world clock be started. Until then, Marrow remains in the Stillness at its approved initial date and time.

Subsystems may be developed, tested, and previewed in isolation while the world remains stopped. Those engineering tests are not a running Marrow, do not advance its clock, and must not create a live world save that implies time has begun. The map may be previewed as a design surface, but it is not the active living world until connected to the simulation and the activation gate is passed.

The approved clock policy after activation is map-presence based: world time advances only while the living map/world view is actively open. Leaving that view suspends the clock and every world process, even if Worldsmith remains open on another screen. Backgrounding or closing the app also suspends it. Returning to the living map resumes from the exact saved state; there is no offline catch-up. Camera movement, zoom, focus changes, and live scene viewing inside the map never pause time. The map and simulation share that one world clock.

### Required verification

Before this architecture is called active, tests must prove:

- Exiting the living map suspends world time and all processes immediately, without changing state; re-entering resumes from the exact saved state.
- While the living map is open, an entity outside the viewport continues to receive due simulation updates.
- Zooming, panning, focusing an entity, and opening or closing a live scene do not pause or alter world time.
- Inhabitants perceive no pause or discontinuity when the Observer exits and later returns.
- An entity not currently hydrated can be found and loaded by stable ID without duplication.
- Aggregate-to-individual promotion preserves population, resources, history, and identity.
- Releasing an inactive runtime object does not erase its memories, relationships, or pending processes.
- A committed event is discoverable and can be rendered after the original scene and map session are gone.
- A render failure or dropped frame cannot change event outcomes or world time.
- The same world state produces consistent views at cosmic, regional, settlement, and individual scales.
- Storage and scheduler work remain bounded when the persistent world is much larger than the active working set.

**Status:** approved architecture and design direction. The current app still renders a map from canon files and does not yet have the durable world repository, aggregate simulation, lazy entity hydration, or independent event-driven presentation pipeline required to make this behavior real.



**Stillness seed — implemented and connected to the map.** The app builds a validated snapshot from the canonical identity index with `worldElapsedMs = 0`, an empty event journal, no active processes, no relationships inferred from mere cross-links, and canon-derived Mind Bibles for every eligible named living individual already established in the source world. Their memories remain empty until actual events occur. Map pins and routes are now projected from that same snapshot and preserve its entity IDs. This is a frozen source-state foundation only; it does not create dynamic populations, advance the clock, or open the activation gate.


**Pre-start Observer focus — source-only UI implemented.** Canon entries can be focused from their record or map pin using the shared stable ID. The view exposes authored facts and linked source entries only. It must not be mistaken for live mind inspection or a running world; thought planting and live internal-state access remain locked until the integrated activation gate opens.


## 25. Unified runtime coordinator

The runtime coordinator is the single owner of the live world lifecycle. It hydrates the frozen canon snapshot into the entity registry and owns the clock, scheduler, journal, deterministic random stream, relationships, and Mind Bibles. Observer and AI decision modules are exposed through this coordinator rather than operating as independent authorities.

### Map-presence lifecycle contract

The runtime exposes two distinct operations because approval and presence are not the same thing:

- `activate(true)` records explicit approval after every readiness requirement has evidence. It moves the approved runtime into a frozen, resumable state. It does **not** start the clock, scheduler, or world processes.
- `enterMarrow(monotonicMs)` is the only operation that starts the world clock. The application may call it only while the living map is the active, visible world experience.
- `leaveMarrow(monotonicMs)` commits the final monotonic interval, suspends the clock, transitions to the frozen state, and writes a verified durable checkpoint when a save store is configured.
- `resume` and `pause` are compatibility aliases for map entry and map exit. They do not mean generic app foreground/background state.
- A restored paused runtime never auto-resumes. It requires a new explicit map-entry transition and establishes a fresh monotonic baseline, so time spent outside Marrow is excluded.
- While the runtime is frozen, scheduling, interventions, and advancement are rejected. Camera movement, zoom, focus, and scene selection must not call either lifecycle operation.

This is an engine contract, not proof that the current application has completed its integration. The current map remains a canon-backed visual surface; it must not call `enterMarrow` until the full simulation and live visual world have passed the integrated activation gate. Android activity and web page lifecycle adapters still need to route map entry, map exit, and app suspension into this coordinator without treating app-open state as world presence.

### Activation readiness

The coordinator begins in Stillness. No subsystem is considered ready merely because its module exists or its unit tests pass. Each readiness declaration requires a named evidence record. The gate requires all of the following:

- Canonical world rules and validated Deed resolvers.
- Ecological and population simulation.
- Persistent Mind Bibles and bounded decision execution.
- Observer inspection and intervention.
- Durable persistence and recovery.
- Map projection from authoritative entity state.
- Live event rendering and cinematic scene reconstruction.
- Shared-state integration between simulation and visual systems.
- End-to-end tests proving that committed events appear visually and presentation cannot mutate outcomes.

The coordinator refuses activation if any evidence is missing and also requires an explicit approval input. The app shell instantiates the lifecycle controller in Stillness but does not mark production readiness items complete, expose activation, or call map entry. The new worldOpening readiness component has no production verifier.

### Event transaction boundary

Ordinary advancement and time skips use one staged due-process executor. A process transaction may create provenance-bound entities, update existing entities, append causal events, add/update/remove relationships, create or revise Mind Bibles, schedule jobs, and cancel jobs. All operations are validated against staged registry, journal, scheduler, spatial, relationship, random, and mind state before authoritative commit. New living person/being/creature/leviathan/distributed-mind entities require a Mind Bible in the same transaction. Every new mind memory and event-sourced knowledge item must cite an event in the staged journal. Entity creation requires process identity, exact world time, resolver version, and source references; production creation must match the registered resolver descriptor. Relationship changes require a causal event and valid unique participants. Failed resolution leaves the authoritative clock, scheduler, registry, relationships, journal, random state, spatial state, and minds unchanged. Paused saves retain the evidence that opened the gate; a restored world cannot resume without it. Stillness snapshots remain explicitly pre-start and cannot be persisted as live-world saves. Adding a new pre-start Mind Bible invalidates mind-system readiness evidence. A resolver cannot mutate an entity's stable identity or type. Events are stamped at process world time and preserve causal links.

### Observer and minds

Observer inspection is read-only and can resolve any registered entity ID regardless of map position. Thought planting is only accepted in an active world and stages the Observer event, entity intervention record, recipient Mind Bible memory, and spatial projection before commit. It does not force an action. Mind context is assembled through the allowlisted mind module using an opaque self reference; canonical self IDs and erased self-names are not exposed after awakening. Model proposals pass the strict decision validator, and only the trusted runtime resolves accepted self-target aliases back to canonical IDs.

### Save and presentation

Snapshots are only produced while the clock is suspended. They include the registry, relationships, pending processes, event history, deterministic random state, and Mind Bibles. Presentation frames are read-only projections from the same registry and journal. The coordinator does not claim that a visual renderer or the world systems are complete; the readiness gate remains closed until they are.

## 24. One world, one activation

The world and its visual representation must be delivered as a single integrated release. Development may proceed in parallel across simulation and rendering, but neither may be activated as Marrow independently. Every authoritative event must have a visible representation appropriate to its scale, and every visible representation must derive from committed world state. The first live start is a deliberate one-time transition out of the Stillness, gated on integrated simulation, visual completeness, persistence/recovery, Observer access, and end-to-end causal presentation tests. No hidden background simulation, no premature clock, and no map-only launch as the living world.

## Multi-agent orchestration: provider-neutral and perspective-isolated

**Approved product requirement, 2026-12-17.** WorldSmith must be able to run multiple AI-backed minds concurrently, using owner-supplied provider keys and purchased credits, without disclosing to those minds that they are model agents or that Marrow is being simulated. The complete behavioral and security contract is in `simulation/MIND-BIBLES.md` §5A.

This is a multi-agent orchestration layer over one authoritative world, not a multi-model world-state engine:
- The world scheduler owns when a mind may decide. The AI gateway only transports bounded requests and responses.
- Each agent request is isolated to one stable entity ID, one Mind Bible revision, one decision envelope, and one legitimate in-world perspective. No provider conversation or hidden memory is shared between entities.
- Different providers/models may serve different minds. Provider selection is an owner-controlled operational assignment, not an in-world fact. The same model may serve many minds without merging them.
- Dispatch independent decisions concurrently, but never let network completion order determine world outcomes. Every response is checked against the world and mind revisions on which it was based. Stale responses are re-evaluated or discarded.
- Deterministic arbitration resolves conflicts. Accepted transactions commit serially through the world-state repository, event journal, spatial reducer, and mind persistence. The renderer sees only committed state and events.
- AI is optional for every mind. Provider outages, missing keys, timeouts, rate limits, or exhausted credits fall back to deterministic decision rules without deleting, freezing, or rewriting the mind.

### Provider gateway and spending controls

The provider adapter must normalize request/response contracts without pretending that different providers have identical capabilities. Each adapter declares supported structured-output modes, context limits, usage reporting, cancellation behavior, and retry semantics. Provider/model configuration is versioned and replaceable without rewriting entity identity or memory.

Credential and spending rules:
- Keys are owner-managed secrets, stored only in platform-backed encrypted storage on Android or an explicitly secure credential/session mechanism on web. Never put keys in canon, source control, snapshots, event journals, Chronicle, logs, crash reports, prompts, analytics, or ordinary preferences/localStorage.
- A shared budget ledger reserves estimated cost before dispatch, records provider-reported actual usage afterward, reconciles discrepancies, and blocks requests before the configured hard cap is exceeded. Per-provider and per-model usage is inspectable by the owner.
- Parallel dispatch must reserve budget atomically. Retries and duplicate responses use idempotency keys so they cannot double-charge the world or double-commit an action. Unknown provider usage is treated conservatively until reconciled.
- The gateway exposes no credentials or provider metadata to mind-context assembly. Mind requests are constructed from the allowlisted entity context, not from provider chat history.

### Story and canon fidelity

Canon is the immutable boundary of possibility and historical truth at Stillness. It is not a script for future events. The living story emerges from canon-grounded entities, geography, laws, capabilities, Deeds, needs, knowledge, resources, and deterministic processes. Unresolved canon remains unresolved; missing parameters cannot be filled with convenient model inventions.

The event journal and authoritative state are the only sources of truth for what happened. A model can propose a decision or produce dialogue, but cannot declare an outcome. The same committed event must drive:
- entity and relationship state;
- location, movement, buildings, terrain, infrastructure, and political geometry where affected;
- persistent memories and knowledge for actual witnesses/recipients;
- Chronicle and historical records;
- visible animation, scene staging, dialogue, map updates, and later inspection.

The presentation layer must not invent a more dramatic version of events or omit a material consequence. If an event cannot yet be rendered faithfully, the world must not advance through that event until a verified presentation path exists. Visuals are a projection of the same causal history, not a second story generator.

### Integration sequence and activation blockers

This requirement is an architectural target, not a claim that multi-agent operation is already implemented. Required stages:
1. Complete deterministic process contracts and production readiness verifiers; test replay, rollback, causal ordering, save/restore, and spatial consequences.
2. Persist Mind Bibles and decision envelopes atomically with authoritative event transactions.
3. Implement the provider-neutral gateway, encrypted key management, hard-budget ledger, per-provider adapters, concurrent dispatch, stale-response rejection, deterministic conflict arbitration, and deterministic fallback.
4. Integrate AI proposals with Deed/action eligibility and canonical capability/cost/knowledge validation.
5. Build event-to-world presentation coverage so every supported consequence is visibly and historically consistent.
6. Run multi-agent stress, adversarial prompt isolation, provider failure, budget exhaustion, concurrency/replay, and full save/restore tests.

Until these stages are implemented and verified, no production provider calls are dispatched and Marrow remains in Stillness. This section does not create readiness evidence or authorize activation.

## Unified deterministic transaction path

**Implementation checkpoint, 2026-12-17.** Ordinary foreground advancement and suspended time-skip batches now use the same staged due-process executor in `runtime.js`. Both paths apply the same transaction fields: entity updates, causal events, scheduled jobs, cancellations, and version-checked Mind Bible replacements. Work is resolved in scheduler order (due time, priority, insertion sequence), with a bounded process count. Newly scheduled work may run in the same batch only when its due time is strictly later than the cause process time. Cancellation is applied before the next due job is selected. Each resolver is replayed against cloned identical entity and random inputs; divergent transaction output or random consumption rejects the batch.

All due work is staged against cloned entity, scheduler, journal, random, spatial, relationship, and mind state. Event validation and spatial reduction occur before authoritative state is replaced. Mind updates must advance the mind revision and every stored memory or event-sourced knowledge item must reference an event present in the staged causal journal. A failed resolver or invalid reference leaves the authoritative clock, entities, journal, scheduler, random state, spatial state, relationships, and minds unchanged. Ordinary advancement uses a bounded monotonic clock: when a process limit is reached with due work remaining, world time stops at the last committed process time and unconsumed monotonic elapsed time is carried into the next batch rather than lost or allowing the clock to outrun its queue. Map exit drains all processes due within the active interval before suspension and checkpoint. Time-skip batches use the same due-process executor and timestamp rule, and write a complete validated snapshot before swapping staged state into the runtime, so failed persistence does not partially commit a batch.

Observer thought planting now uses the same staging principle: the thought event, entity intervention record, recipient Mind Bible memory, and spatial event projection are prepared before any authoritative state is changed.

### First-waking transaction

`simulation/awakening.js` prepares the mandatory first-waking transition. Before the first world-clock resume, the runtime creates one causal `stillness-curse-dissolved` event and one private, cognition-tailored communication for every Mind Bible seeded from Stillness. The event records delivery identities and counts, not the private message text. Each message is stored only in its recipient's new communication memory. The Choir is handled as its single distributed Mind Bible.

The transition clears pre-awakening memories, acquired knowledge, remembered relationships, prior intentions, remembered self-name, social role, memory-dependent biography, learned language, and learned skills while retaining the entity's present nature, body-level/sensory properties, innate capabilities, instincts, temperament, and drives. The canonical entity name remains an internal stable identifier and is removed from the waking mind's context. The communication conveys the frozen-by-curse, mysterious-dissolution, and resulting-memory-loss facts as direct mental meaning, so delivery does not assume the recipient remembers a language. The source's identity, curse origin, and purpose remain unrevealed. The complete staged event and all Mind Bible replacements are checkpointed together before the clock is allowed to resume. Existing awakening event detection makes retries idempotent.

A new `worldOpening` readiness component is required. Its production verifier is intentionally absent, so this feature does not create readiness evidence or open the activation gate.

### Remaining transaction work

This is not yet the complete world transaction system. Versioned resolver-provenance entity creation, same-transaction Mind Bible creation, and relationship add/update/remove are now part of the shared staged transaction path, but type-specific canon schemas and deeper relationship invariants still need validation. Full decision-envelope persistence, durable transaction outbox/recovery for ordinary active intervals, production resolver catalogues, provider-neutral multi-agent proposal arbitration, and full replay/rollback coverage across all persisted partitions remain unfinished. Do not infer activation readiness from this checkpoint.
