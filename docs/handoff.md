# Handoff

Overwritten at the end of every session (skill: `storeloom-handoff`). 30 lines max.

## Last session
- Date: 2026-12-21
- Tool and role: Claude (Frontend Developer), taking over H4 from Codex after the user found
  it did not match the mockup (`celora-mockups/home.html`).
- Done: Rebuilt the room walk as a direct port of the mockup's walk: photo-width panels in
  sequence, garment crops clamped to the panel with a slight parallax, the product name on each
  room's first panel only, a sideways swipe on phones, and the reduced-motion sideways list.
- Done: Hover widening is a time-based spring (about 0.7 s, same at 60 and 120 Hz).
- Done: The stage uses `overflow: clip` so focusing a door cannot scroll it sideways.
- Check: `pnpm check:affected` (lint, typecheck, 47 tests) and `pnpm check:repo` passed.
  Compared with the mockup in the browser at 1440x900 and 390x844.
- H4 committed on `feat/storefront-rooms`; PR opened for the user to merge.

## State
- H3 is merged (#12). H4 is in review as a PR. Headline tracking (`-0.015em`) is local to
  `rooms.css`; there is no tracking token yet.

## Next
1. User merges the H4 PR. Then `git switch main && git pull`.
2. Start H5 (the opening): write its steps in `docs/plan.md` as `proposed` and get a yes
   (D-051). Source: the opening script and `.pre`/`.shutters` styles at the end of the mockup.
   It belongs in the root layout (every page), not the homepage only.
3. Port the mockup's code directly, then compare against the mockup in the browser at each step.

## Open questions for the user
- Should the `-0.015em` display tracking become a design token for all headings?
