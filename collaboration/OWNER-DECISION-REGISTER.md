# WorldSmith Owner Decision Register

**Status:** Active engineering decision record  
**Updated:** 2026-12-18  
**Authority:** Owner-confirmed decisions from the WorldSmith AI-integration interview, reconciled with existing repository governance where known.

This file records decisions that must not be re-asked as unanswered questions. It is not a substitute for Marrow canon. Canon remains authoritative for world facts; this register records owner-approved system behavior.

## Confirmed AI-integration decisions

| ID | Owner answer | Decision | Implementation requirements |
|---|---|---|---|
| AI-01 | C | Maximum agent autonomy within assigned responsibilities and system boundaries. | Agents may act independently only within explicit permissions, validated capabilities, canon, budgets, and transaction rules. |
| AI-02 | C | Initial monthly AI budget target: $10–$30. | Enforce shared hard spending limits, atomic reservations, usage reconciliation, model routing, and safe behavior at exhaustion. This is a target, not a guarantee that every desired workload fits. |
| AI-03 | D | Safeguards determine which actions require approval, with an audit trail. | Implement risk classification, policy checks, escalation, and traceable approval decisions. |
| AI-04 | E | Use multiple providers if that produces the best overall system. | Provider-neutral gateway, model/provider capability routing, provider isolation, and safe failover. No provider is selected yet. |
| AI-05 | B | If Deed/rule details are incomplete, safe reversible portions may proceed while unresolved portions remain blocked. | Never invent missing canon, eligibility, costs, duration, prerequisites, or consequences. Partial work must be explicitly separable, reversible, and validated. |
| AI-06 | E | Independent arbitration reviews agent disagreements; high-risk unresolved decisions are paused and escalated. | Arbitration is evidence-based and deterministic at the world boundary. It cannot override canon, permissions, or safety rules. |
| AI-07 | C | On provider outage, switch to another configured provider when safe; otherwise queue work and preserve state. | Revalidate queued work before execution; preserve idempotency, revisions, privacy, and world state. |
| AI-08 | A | The world pauses completely while the user is away. | No offline world-time progression or autonomous simulation. Resume from saved state; do not catch up elapsed real time. |
| AI-09 | C | Minds use layered memory: detailed recent memories, compressed long-term memories, and durable important memories. | Preserve identity, consequential experiences, relationships, and knowledge; compression must not rewrite history. Stillness awakening memory wiping remains a separate mandatory atomic event. |
| AI-10 | D | Critical failures isolate affected subsystems, preserve valid state, and halt dependent operations as necessary. | Fail closed for uncertain state; no partial transaction commits or silent continuation from corruption. Independent safe subsystems may continue only when isolation is proven. |
| AI-11 | A | Simulation speed is fixed while the user is inside the world. | No user-adjustable speed setting. Processing optimization must not alter the established simulation-time rate. |
| AI-12 | D | Save protection includes automatic backups, manual restore points, integrity verification, and recovery testing before old backups are discarded. | Verify backup integrity and restoreability; never delete the last known-good recovery path before a replacement is validated. |
| AI-13 | C | Agents may make routine, non-contradictory refinements within defined authority; major canon changes require owner approval. | Existing canon remains authoritative. Proposed canon changes and contradictions require individual review and owner approval. Routine refinements cannot silently alter foundational facts, history, cosmology, or established laws. |

## Existing governance constraints that overlap these decisions

These are not new questions and must not be re-asked as if unresolved:

- Canon is authoritative; agents do not get to invent or overwrite it.
- Proposed canon changes and contradictions require individual review and owner approval. This is consistent with AI-13, not a separate competing policy.
- Providers return proposals, never world truth. Deterministic validation and committed transactions establish world history.
- Each AI-backed mind receives only its legitimate in-world perspective. Provider IDs, credentials, budgets, token use, and orchestration metadata remain outside Mind Bibles and in-world memories.
- Provider completion order must never determine world history.
- Provider failure or exhausted credits must not corrupt, duplicate, or silently freeze world state.
- Stillness remains the current world state. The world clock is stopped. The activation gate remains closed until genuine production readiness evidence is complete and the owner separately approves first start.
- The first transition out of Stillness must perform the approved tailored awakening message and atomic per-mind memory wipe. No provider dispatch or clock start is authorized by this decision register.

## Provider selection and setup: pending, not yet a decision

The owner explicitly wants help selecting the best provider strategy for WorldSmith and step-by-step setup. Do not ask the owner to choose a provider before presenting a current comparison grounded in the actual workload and $10–$30/month target.

When provider selection becomes actionable:
1. Compare suitable providers/models for reasoning quality, long-context handling, structured tool use, concurrency, reliability, privacy/data controls, rate limits, and current pricing.
2. Evaluate whether a mixed-provider routing strategy is genuinely better than a single provider under the budget.
3. Explain expected workload limits and cost trade-offs without promising an unrealistic number of agents.
4. Recommend a configuration and explain why.
5. Guide account creation, API access, secure credential storage, budget caps, and a small end-to-end test one step at a time.
6. Never ask the owner to paste API keys or secrets into chat or commit them to the repository.

## Anti-duplication and new-chat continuity protocol

Before asking any new mandatory question:
1. Search this register, the canon's open-question/change log, prior owner decisions, and relevant review/handoff notes.
2. Compare meaning, not merely wording. Treat semantically equivalent questions as already answered.
3. If a new question overlaps an existing decision, apply the recorded decision and do not ask again.
4. If prior records conflict, stop and reconcile the conflict against source chronology and explicit owner corrections before asking anything.
5. Ask only when a genuinely unresolved owner choice materially blocks safe implementation. Prefer technical judgment for engineering choices.
6. Give each genuinely new decision a stable ID, record the answer and implications here, and update the relevant subsystem documentation.
7. Keep unanswered questions separate from confirmed decisions. Never infer an answer from silence.

When a new chat is needed because of lag, prepare a handoff containing:
- repository and branch, latest commit, and verified workflow/test state;
- completed implementation and exact files changed;
- outstanding engineering blockers and their evidence;
- confirmed decisions and genuinely unresolved questions;
- canon corrections and non-negotiable constraints;
- exact next actions, with no repeated interview questions.

The new chat must read this register and current repository state before asking questions or changing implementation.

## Audit status

The 13 decisions above are confirmed. This does **not** mean the full historical canon interview and all earlier mandatory question batches have been completely reconciled. Continue auditing historical decision sources before introducing any additional numbered interview batch. Do not invent questions 14 onward merely to keep numbering moving.

The register itself is not readiness evidence. It does not authorize provider dispatch, world activation, or world-clock start.

## Canon interview cross-reference: do not confuse with AI integration IDs

The existing canon log in `world/15_changelog-and-open-questions.md` is a separate interview and numbering system. Its answered Q1–Q25 are not new AI-integration questions. Its currently listed open canon items include:

- **Q26:** Map/world-view representation and exact placements of the seven unplaced Leviathans.
- **Q27:** Reconcile the relationship between Leviathan-granted magic and the existing canon rule that only the Ancients grant gifts. Preserve the already approved Cosmology Q39–Q40 decisions; do not reopen or overwrite them.
- **Q28:** Complete power-by-power energy/entropy accounting for the Measure of Magic.
- **Q29:** Physical quantities supporting Marrow's established 140,000 km diameter and slightly stronger-than-Earth gravity, including mass/density implications.
- **Q30:** Complete Seams lifecycle and interaction with geology and living systems.
- **Q31:** Physical mechanism and map/navigation implications of Reach and the endless seas.
- **Q32:** Biological measurements still requiring in-world research.

These are genuine open canon/research topics, but they are **not** a numbered continuation of AI-01–AI-13 and are not automatically mandatory blockers for the current provider-gateway engineering work. Before presenting any of them as owner questions, inspect their source entries and prior conversation decisions. Some may be answerable through research or implementation without another interview.

Other previously established canon guardrails in the same log include the one-way Quiet (no returning souls), human lineages remaining one species, and biological atlases supplementing rather than replacing established species canon. These must be preserved without re-asking.


## Implementation progress checkpoint: durable decision persistence

As of 2026-12-18, the decision-ledger foundation is connected to runtime snapshot creation, staged process checkpoints, and runtime decision issuance/acceptance. Issuance persists before an envelope is exposed; pending envelopes restore after restart; accepted normalized proposals and stale expirations persist before in-memory consumption; duplicate replay is rejected. The runtime restart/replay regression is included in CI.

This closes only the durable-envelope lifecycle portion. The accepted-proposal-to-world transaction remains open: proposal acceptance must still be staged with memory effects, Deed/process execution, resources, clock changes, causal events, and spatial projection as one recoverable commit. Provider gateway, provider adapters, credential vault, budget reservations, concurrent dispatch, production process catalogue, complete visual projection, and real production readiness verifiers remain unimplemented. Stillness, activation gate, and world clock remain unchanged.


## Implementation progress checkpoint: provider budget accounting

A provider-neutral hard-budget accounting module now supports integer microdollar reservations, idempotent request keys, hard-limit checks over both settled usage and reserved maximums, uncertain reservations when a provider outcome is unknown, and usage reconciliation using token-count fields only. This implements the accounting primitive for AI-02 but is not yet connected to persistent orchestration storage or provider dispatch. The $10–$30/month target is unchanged, no provider is selected, and no API spending is enabled.


The budget accounting primitive now also has a separate two-slot durable store using checksum, read-back verification, and recovery through the existing persistence mechanism. Reservations are written before any future provider request. This is still not a live gateway or provider integration.


## Implementation progress checkpoint: provider-neutral gateway

A disabled-by-default provider-neutral gateway prototype now supports explicit ordered routes, capability checks, bounded concurrency, request timeouts, failover, durable pre-dispatch budget reservations, uncertain reservation handling, strict response validation against immutable decision envelopes, and deterministic batch result ordering. It returns normalized proposals only and cannot commit world state. The app shell loads the module, but no real adapters are registered, no instance is enabled, and runtime dispatch is not connected. Provider choice, credential vault, real pricing/usage adapters, and live integration remain open. No API spending or world activation is enabled.


## Provider research checkpoint — provisional, not owner-approved

**Checked:** 2026-12-18 against current first-party model/pricing documentation. Prices are USD per million tokens; actual cost depends on prompt length, output, caching, tools, retries, and request volume.

| Model | Context / max output | Standard input / output | Relevant capabilities | Preliminary role |
|---|---:|---:|---|---|
| OpenAI GPT-6 Luna | 1.05M / 128K | $0.10 / $0.50 | Responses API, function calling, structured outputs, reasoning effort, tool support | Best cost-first candidate for routine high-volume mind decisions |
| OpenAI GPT-6.1 Terra | 1.05M / 128K | $1 / $5 | Responses API, function calling, structured outputs, reasoning effort, tool support | Same-provider escalation for harder tasks |
| Anthropic Claude Sonnet 5.5 | 1M / 128K | $2 / $10 | Adaptive thinking, agentic tool use, prompt caching, fast latency | Independent-provider escalation/failover candidate |
| Google Gemini 3.8 Flash | 1M / 64K | $0.75 / $3.75 through 2026-12-31; $1.50 / $7.50 from 2027-01-01 | Structured output, function calling, long-horizon agent workflows | Possible alternative, but introductory price ends imminently |

**Provisional recommendation:** benchmark GPT-6 Luna as the routine high-volume primary and Claude Sonnet 5.5 as the independent-provider fallback/escalation option. Use GPT-6.1 Terra only when a more capable same-provider escalation is warranted. Do not route ordinary minds to premium models by default. Gemini Flash should not be selected solely on its temporary December price because it doubles on January 1, 2027. This is a research recommendation, not an owner-approved provider choice or authorization to create accounts, enable billing, or dispatch requests.

Illustrative token-only cost at standard rates:
- GPT-6 Luna, 10M input + 1M output: about $1.50.
- GPT-6.1 Terra, same volume: about $15.
- Claude Sonnet 5.5, same volume: about $30.

These figures exclude tools, caching writes, taxes, retries, and any overage caused by usage not bounded before dispatch. A 1M context window is not a reason to send the entire canon on every call; use scoped perspective assembly and cache stable prompt prefixes. Confirm current account rate limits and billing controls before selecting a model.

First-party references:
- OpenAI GPT-6 Luna: https://developers.openai.com/api/docs/models/gpt-6-luna
- OpenAI GPT-6.1 Terra: https://developers.openai.com/api/docs/models/gpt-6.1-terra
- OpenAI pricing: https://developers.openai.com/api/docs/pricing
- Anthropic Claude Sonnet 5.5: https://platform.claude.com/docs/en/models/sonnet-5-5/overview
- Anthropic pricing: https://platform.claude.com/docs/en/about-claude/pricing
- Google Gemini pricing: https://ai.google.dev/gemini-api/docs/pricing
- Google Gemini structured output: https://ai.google.dev/gemini-api/docs/get-started

No provider has been selected. The next provider step is to run a small, source-grounded evaluation of the leading candidates using the same Mind Bible context, proposal schema, and canon boundary tests before any live dispatch is enabled.


## Implementation progress checkpoint: durable provider response recovery

A normalized provider response journal now persists the validated proposal and exact envelope before budget settlement. If the app stops between receiving a response and settling the reservation, a restarted gateway can reconcile the reservation and replay the same response without making another billable request. Only normalized proposal data and allowlisted token usage are retained; raw provider output and credentials are excluded. This remains disconnected from runtime/world commits and uses mock adapters only.


## Implementation progress checkpoint: atomic intention commit

The runtime can now turn a validated, accepted proposal into a durable active intention. It rechecks world/mind revisions, stages the Mind Bible update and journal event, marks the decision ledger entry committed, and saves the full snapshot before swapping live state. Save failure leaves live state untouched; restart recovery and duplicate-commit rejection are covered by tests. This is not execution of the intended Deed/action. The deterministic action resolver, costs, duration, resource effects, interruption, consequences, and spatial projection still need to be completed before an intention can change the world.
