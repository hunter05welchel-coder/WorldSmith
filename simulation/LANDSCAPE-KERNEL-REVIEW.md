# Landscape Process Kernel Review

**Review type:** ChatGPT implementation self-review, not an independent Claude review  
**Reviewed implementation:** `a382394f5a74652d2ccc13ccb05645077fb7722d`  
**Follow-up test commits:** `50866def82b9d3f87b6762f64e4a170a89bb9d4d`, `d468c48720387bfb916c75d3c11aa28a4634ceae`  
**Files:** `app/src/main/assets/simulation/landscape.js`, `tests/landscape.test.js`, `package.json`  
**Canon changes:** None

## Findings

### Resolved: kernel tests were not part of the standard test command

The dedicated `tests/landscape.test.js` file existed, but `package.json`'s `npm test` script did not execute it. The standard validation workflow therefore did not cover the new kernel. The test command now includes it. The follow-up commit adds boundary coverage, and the GitHub validation workflow completed successfully on that change.

### Verified behavior: one downstream edge is traversed per process step

Routing transfers are staged and applied only after every source cell has completed its routing pass. Water arriving at a downstream cell therefore cannot leave that cell until a later call to `advanceLandscape`. A three-cell chain test now records this behavior explicitly.

This is deterministic and avoids cell-order dependence, but it is not yet a physical travel-time model. The duration represented by one process step is undefined, and the model has no channel velocity or travel-time calculation. **Do not connect this kernel to world time or long-horizon skips until the process-step duration and routing-time semantics are specified.**

### Integration limitation: physical forcing is external

Precipitation and evaporation demand are supplied explicitly for every cell on every step. The kernel does not generate climate, weather, or water-cycle forcing. Its coefficients are also per-step inputs. It cannot independently advance a real landscape through days, months, or years.

### Integration limitation: sediment is represented as one bulk mass

The kernel conserves total soil and suspended-sediment mass. It does not distinguish grain size, mineral composition, sorting, compaction, porosity, or material-specific transport. Deposited mass changes the receiving cell's soil depth using that cell's configured bulk density. This is a deliberately narrow model boundary, not a complete sedimentology model.

### Verified routing boundary cases

Additional tests now cover closed-basin retention, explicit outlet accounting for water and sediment, saturated-soil infiltration limits, weighted multi-destination routing, and one-edge-per-step transfer. These tests check the present implementation contract; they do not establish physical calibration or long-horizon realism.

## Recommended next dependency

Before runtime integration, define the physical duration of a landscape step and its relationship to the authoritative 26-hour Marrow day. Then define the terrain-cell mapping and a canon-grounded climate/forcing interface that supplies precipitation and evaporation consistently across spatial scales. Do not add guessed Marrow coefficients or imply that the isolated kernel already supports geological time skips.

## Readiness

The kernel is a useful deterministic conservation foundation. It is not yet a complete hydrology model, a climate model, an evolving planetary landscape, or an integrated part of the living-world runtime. Marrow must remain in the Stillness until the world systems and their visual representation are complete and integrated.
