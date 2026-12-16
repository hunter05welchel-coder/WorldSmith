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
