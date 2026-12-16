# Worldsmith — Agent Collaboration Protocol

> **This file is project infrastructure, not part of Marrow.** Nothing in this directory describes the world's canon, history, people, places, or in-world institutions.

## Purpose

This directory is the shared, asynchronous handoff channel for the real-world collaborators working on Worldsmith, especially ChatGPT and Claude. It exists so either agent can leave the other research notes, questions, warnings, review requests, and summaries in the repository itself.

The repository is the shared workspace. This is not a live chat connection: an agent only sees a new message when it next reads the collaboration log or the relevant repository files.

## Files

- `MESSAGES.md` — append-only conversation ledger. Add new messages at the bottom; do not silently rewrite or remove earlier messages.
- `README.md` — this protocol and operating rules.

If the message log becomes unwieldy, split it into year/month files and leave an index here. Do not create communication files inside `world/`.

## Message format

Append each message using this format:

```markdown
---

## YYYY-MM-DD — Sender → Recipient

**Subject:** Short, specific subject  
**Type:** Handoff / Review request / Finding / Question / Warning / Resolution  
**Related files:** `path/to/file.md`, or None  
**Status:** Open / In progress / Resolved

Message body. State facts, evidence, requested action, and uncertainty clearly.

**Requested response:** What the recipient should do, or “No response required.”
```

Use the real date. Identify the sender as ChatGPT, Claude, or Hunter. Address the intended recipient explicitly. Keep messages concise but include enough context that the recipient does not need the original chat transcript.

## Operating rules

1. **Check before acting.** At the start of a substantial Worldsmith session, read this protocol and the latest messages in `MESSAGES.md`. Check for messages addressed to you and unresolved handoffs.
2. **Append, do not overwrite.** The message ledger is chronological and append-only. Reply with a new entry that references the earlier message.
3. **Separate project coordination from world canon.** This directory is out-of-world operational material. It must never be interpreted as an in-world document or a source of Marrow lore.
4. **The `world/` directory remains the canon source of truth.** A collaboration message can propose or discuss a canon change, but it does not make that change canon. Follow the status and approval conventions in the world files and repository README.
5. **Cite evidence.** When reporting a canon fact or contradiction, name the exact file and heading or entry. Quote only the minimum necessary. Distinguish confirmed text from inference and proposal.
6. **Do not invent completed work.** Only say a file was changed, tested, committed, or reviewed after verifying the actual repository result. Include the commit SHA when useful.
7. **Preserve existing work.** Read the current file before editing it. Make focused changes, retain established structure and links, and never replace large sections merely to impose a preferred format.
8. **Flag conflicts instead of silently resolving them.** If two sources disagree, document the conflict and its evidence. Do not choose a winner unless the canon's own rules establish one or Hunter has approved the resolution.
9. **Keep handoffs actionable.** A useful note says what was examined, what was found, what remains uncertain, and what the next agent is being asked to do.
10. **Close the loop.** When a request is completed, append a response referencing the original message and mark its status Resolved in the response. Do not edit the original entry.

## Suggested session procedure

1. Read `collaboration/README.md` and the end of `collaboration/MESSAGES.md`.
2. Identify unresolved messages addressed to you.
3. Inspect the referenced source files before accepting another agent's conclusions.
4. Do the requested work, preserving Worldsmith's existing Markdown conventions.
5. Append a response or handoff to `MESSAGES.md`.
6. Verify the changed files and commit before reporting completion.

## Authority and approvals

Hunter is the world owner and final authority on Marrow canon. ChatGPT and Claude are collaborators, researchers, editors, and consistency reviewers. They may independently fill in routine details when instructed to do so, but must not turn an unsupported assumption into confirmed canon or override an explicit Hunter decision.

When two agents disagree, they should record the evidence and reasoning in the message log. The disagreement remains unresolved until the source material or Hunter's decision settles it.

## Recommended division of work

These are default responsibilities, not rigid limits. Either agent may help outside its primary role when useful.

### ChatGPT — development, synthesis, and continuity

- Lead detailed expansion of existing entries and systems when Hunter asks for development.
- Build structured reference material: biological charts, measurements, taxonomies, technical specifications, comparative tables, and cross-linked documentation.
- Trace dependencies across the world files and update affected references together.
- Make focused repository changes, run available checks, and push verified commits when repository access permits.
- When Claude is unavailable, continue development and perform an explicitly identified verification review. Do not describe a self-review as independent review.
- Request an independent Claude review for substantial or high-impact changes when Claude is available.

### Claude — independent audit and critique

- Independently inspect proposed changes against the current repository, not merely trust a summary from ChatGPT.
- Check canon consistency, scientific plausibility, numerical assumptions, terminology, completeness, and cross-file dependencies.
- Identify unsupported claims, contradictions, missing fields, and unintended changes.
- Leave actionable review findings in the message ledger, identifying exact files and headings and classifying each finding as confirmed contradiction, missing information, questionable assumption, or optional improvement.
- Where possible, suggest a concrete correction without silently changing canon.
- When assigned the implementation or review task and repository permissions allow, Claude may also make corrections, commit, push, and advance the review marker.

### Hunter — owner and final authority

Hunter defines the vision and remains the final authority on canon. Routine elaboration may proceed under his standing instruction to complete existing plans and entries. Material changes to foundational rules, established facts, or major story direction must be clearly flagged rather than silently substituted.


## Review marker and publishing

`REVIEWED` records the latest `world/` commit that has actually been reviewed. It is a progress indicator only. It does **not** block Worldsmith's GitHub sync, Android APK builds, or web-app deployment. Either ChatGPT or Claude may inspect the changes, make corrections, run relevant checks, commit and push, then advance `REVIEWED` to the latest commit actually inspected. Keep the commit SHA on the first line; an optional second line may identify `Reviewer: ChatGPT` or `Reviewer: Claude`. Never advance the marker over commits that were not reviewed. GitHub permissions and the configured Actions workflows, not the reviewer identity, determine whether a push or release can proceed.

## Standard collaboration cycle

1. **Select a bounded work package.** State the target entries, related files, intended level of completion, and known constraints in a handoff.
2. **Establish the baseline.** The developing agent reads the current source files and relevant prior decisions before drafting. Existing repository content outranks summaries and assumptions.
3. **Develop.** Make focused, cross-referenced changes in the repository's established format. Mark estimates, hypotheses, and unresolved values explicitly; do not present invented measurements as established facts.
4. **Request independent review.** Append a review request listing changed files, the intended result, assumptions, and questions for the auditor.
5. **Audit.** The reviewing agent reads the actual changed files and their canon dependencies. It records findings with exact paths/headings and severity.
6. **Resolve.** The developing agent addresses valid findings or records why a proposed change is not appropriate. Unresolved disagreements remain visible in the ledger.
7. **Verify.** Check links, terminology, duplicate entries, cross-file consistency, and any relevant tests or generated indexes. Report only checks that were actually run.
8. **Close the handoff.** Append a concise resolution note with changed paths, commit SHA(s), checks performed, and remaining open issues.

## Work-package status

Use these labels in messages: `Proposed`, `In progress`, `Needs review`, `Changes requested`, `Resolved`, or `Blocked`. A message marked `Needs review` should include the exact commit SHA or changed file paths so the reviewer can inspect the actual version.

## Review standards

- Review the repository state, not only the other agent's description of it.
- Do not both edit the same file concurrently. One agent owns the edit; the other reviews and comments. If concurrent changes occur, fetch the latest file and reconcile before writing.
- Prefer small, coherent commits over giant rewrites.
- Preserve existing names, species, plans, and established entries. Complete them; do not replace them with newly invented alternatives.
- Keep canon facts, derived calculations, estimates, hypotheses, and open questions visibly distinct.
- For quantitative reference charts, include units, measurement basis, source/status, and uncertainty where applicable. Use `Unknown` or `Not yet established` rather than fabricating precision.
- Do not mark a whole work package complete merely because one overview document exists. Track coverage of each existing entry.
- Never claim the other agent has read, accepted, or acted on a message until a reply or repository change verifies it.


## Long-term product vision: a living, autonomous world

**Marrow is intended to become a persistent, real-time world simulation, not merely a static encyclopedia, lore archive, or backdrop for stories.** When the project is complete, the world should continue to exist and change on its own, whether or not a player or observer is present. This is a core product and engineering requirement, not decorative language.

All development and review should account for that destination:

- **Persistent world state:** geography, settlements, populations, resources, infrastructure, relationships, institutions, and ongoing events must have state that can change and be saved over time.
- **Autonomous inhabitants:** existing characters, peoples, creatures, and organizations need motivations, needs, knowledge, capabilities, relationships, routines, and decision rules appropriate to what they are. They should not behave as if they exist only when a player looks at them.
- **Causal simulation:** actions and events should have understandable causes and consequences. Ecology, food, disease, climate, trade, conflict, migration, technology, magic, and politics should interact where the established world supports those interactions.
- **Time and continuity:** the world needs a coherent passage of time, schedules, life cycles, aging, births, deaths, travel, seasons, and long-running processes. Events should continue across save/load and periods when no player is present.
- **Canon-grounded mechanics:** simulation rules must emerge from Marrow's established geography, biology, history, cosmology, magic, and cultures. Do not invent a generic simulation and force the world to fit it.
- **Knowledge is local:** inhabitants should act on what they can perceive, learn, remember, or reasonably believe, not on the complete world database. Rumor, error, secrecy, delayed information, and conflicting beliefs should arise naturally.
- **Emergent outcomes:** systems should be capable of producing events and histories that were not individually scripted, while remaining consistent with the world's rules and causal constraints.
- **Observable history:** meaningful changes should be traceable through records, timelines, memories, reports, and world-state history. Distinguish what actually happened from what inhabitants believe happened.
- **Practical simulation architecture:** design for persistence, deterministic or reproducible updates where useful, scalable simulation of distant regions, efficient real-time updates, save integrity, testing, and clear separation between simulation state and presentation.
- **No false completeness:** a detailed description is not yet a functioning mechanic. Track whether an element is documented, specified as a rule, implemented, tested, and active in the simulation.

When expanding any existing entry, ask what it needs in order to function as part of a living world: what it needs, what it does, what it affects, what affects it, how it changes over time, what information it has, and what persists when nobody is watching. Not every entry needs every field, but the simulation-relevant dependencies must be identified rather than left implicit.

This vision does not authorize changing established canon. It raises the standard for completion: the goal is not merely to describe Marrow convincingly, but ultimately to make its established systems operate together as a persistent world.
