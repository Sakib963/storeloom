---
name: storeloom-handoff
description: Use at the end of every Storeloom session to overwrite docs/handoff.md so the next session, in any AI tool, continues without re-deciding anything.
---

# Handoff

Overwrite `docs/handoff.md` completely. 30 lines max. Facts only, no narration.

## Template
```
# Handoff

Overwritten at the end of every session (skill: `storeloom-handoff`). 30 lines max.

## Last session
- Date: YYYY-MM-DD
- Tool and role: <tool> (<role>)
- Done: <one line per finished item>

## State
- <what works now, what is half done and where>

## Next
1. <most important next step>

## Open questions for the user
- <only questions that block work>
```

## Rules
- Never put secrets, tokens or env values in the handoff.
- Decisions go in `docs/decisions.md`, not here. Link the decision ID if relevant.
- Update the status of each task you worked on in `docs/plan.md`. The handoff's Next list
  points to the next open tasks there.
- If a check failed and is still failing, say which one and why.
