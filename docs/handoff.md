# Handoff

Overwritten at the end of every session (skill: `storeloom-handoff`). 30 lines max.

## Last session
- Date: 2026-12-22
- Tool and role: Claude (Tech Lead and Frontend Developer)
- Done: Token `--tracking-display` (-0.015em) on every `h1`/`h2`; footer headings stay normal.
- Done: H6 New in, ported from the mockup's shop section: `components/new-in.tsx`,
  `components/new-in-card.tsx`, `app/new-in.css`. One filter button per type (user), from
  `newInTypes()` in `demo/products.ts`. Price formatting shared in `components/price.ts`.
- Done: New in cards turn on their own (user): one card every 1.6 s with a 1.4 s soft wipe, only
  while on screen and the tab is visible; hover or focus holds a card; a pause button (WCAG 2.2.2);
  none with reduced motion. Rule in `components/new-in-turns.ts`, tested.
- Done: Trench coat labels now Front, Belt, Collar (user); its landscape photo is Hands on hips.
- Done: Header New in and Help glide to their section, URL unchanged (`components/nav-link.tsx`).
- Check: `pnpm check:affected` (lint, types, 61 storefront tests) and `pnpm check:repo` passed.
  Compared with the mockup at 1440x900 and 390x844. Live turning not seen: agent tabs are hidden.

## State
- `feat/storefront-new-in` holds the token and H6 (one branch, user); PR opened.
- From other pages the URL keeps `#new-in`: removing it makes Next.js scroll again.
- Kept: labels never break, a long row wraps (D-053); photos `alt=""`, the link names the product.

## Next
1. User merges the H6 PR, then `git switch main && git pull`.
2. H7 Shop by type: write its steps in `docs/plan.md` and get a yes.

## Open questions for the user
- None blocking.
