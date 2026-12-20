# Handoff

Overwritten at the end of every session (skill: `storeloom-handoff`). 30 lines max.

## Last session
- Date: 2026-12-21
- Tool and role: Claude (Tech Lead)
- Done: `packages/ui` created with the design tokens for both apps; both fonts load through
  `next/font` and are served from our own address (D-048, D-049).
- Done: show the result and get a yes before commit, push or PR (D-050).
- Done: `packages/config` with Celora's details; both apps read the shop name from it (D-012).

## State
- Both apps show only a heading with the shop name. Tailwind's own colors and corners are off.
- Mockups and photos are outside the repo, on the user's PC in `celora-mockups`, with the Pexels
  source of every photo in `photo-sources.txt`.
- API: global guard refuses every route without `@Public()`. Storefront account and checkout
  pages still need the nonce CSP when they are built (D-035).

## Next
1. After 2026-12-22: check Next.js 16.5.2 for new advisories, then empty
   `minimumReleaseAgeExclude` in `pnpm-workspace.yaml`.
2. Before the homepage: the English translation layer (D-030), in its own change.
3. Homepage, section by section, from `home.html` in the mockups.
4. Later: policy pages (need a new decision, D-005 does not list them). Security gate for `agent-browser`, Prisma and the admin UI
   packages when needed. TypeScript 7 once `typescript-eslint` supports it.

## Open questions for the user
- None blocking.
