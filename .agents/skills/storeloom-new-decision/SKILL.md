---
name: storeloom-new-decision
description: Use when the user decides something new for Storeloom, or approves changing an existing decision. Adds one line to docs/decisions.md.
---

# New decision

Only the user makes decisions. An agent never adds a line on its own judgement.

## Steps
1. Make sure the user said yes to this exact decision in this session.
2. Take the next free ID (`D-0NN`) from `docs/decisions.md`.
3. Add one line under the right heading:
   `D-0NN | YYYY-MM-DD | <the decision in one sentence> | user`
4. If it replaces an older decision, end the line with `Supersedes D-0XX.` and leave the old
   line exactly as it is. Never edit or delete an old line.
5. Update any file the decision makes untrue (AGENTS.md, roles.md, design.md, configs) in the
   same change.

## Keep it short
One sentence, the decision itself, not the discussion. Reasons belong in the commit message.
