# Handoff

Overwritten at the end of every session (skill: `storeloom-handoff`). 30 lines max.

## Last session
- Date: 2026-12-22
- Tool and role: Claude (Tech Lead and Frontend Developer)
- Done: Rebased `feat/storefront-opening` on main after #14 (match-the-mockup rule).
- Done: H5 opening, ported from `celora-mockups/home.html`: head script `components/opening-script.ts`,
  sequence `components/opening.tsx`, styles `app/opening.css`. Same timings, easing and order.
- Done: New token `--ease-swing` (`cubic-bezier(.7, 0, .2, 1)`) in `packages/ui/tokens/storefront.css`
  and the `docs/design.md` table.
- Done: Plays only when a visit starts on the homepage, once per visit (session storage), never with
  reduced motion or a `#hash`; a 4 s timer removes `pre` if it never starts. 8 tests on the script.
- Check: `pnpm check:affected` (lint, types, 55 storefront tests) and `pnpm check:repo` passed.
  Paused frames at 250, 600 and 1000 ms match the mockup at 1440x900 and 390x844.

## State
- H5 is in review on `feat/storefront-opening`, not committed yet (D-050).
- Kept differences from the mockup: no `celora-open` event yet (nothing listens to it; the H9 cookie
  strip will add it). Hidden panels use `display: none` so their lazy photos wait.
- The dev overlay shows one hydration issue caused by a browser extension (`bis_skin_checked`).
- The head script runs on every page; once account pages use the nonce CSP it needs the nonce.

## Next
1. User reviews H5, then commit, push and open the PR (docs/workflow.md).
2. Make the `-0.015em` display tracking a token for all headings (user said yes).
3. H6 New in: write its steps in `docs/plan.md` and get a yes.

## Open questions for the user
- None blocking.
