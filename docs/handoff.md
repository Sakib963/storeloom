# Handoff

Overwritten at the end of every session (skill: `storeloom-handoff`). 30 lines max.

## Last session
- Date: 2026-12-21
- Tool and role: Claude (Tech Lead)
- Done: H3, sticky header with the door logo and a phone menu (native popover, no library),
  and the footer's contact, Shop, Help, fine print and demo lines, all in the root layout.
- Done: every storefront path lives in `apps/storefront/routes.ts`; links use final paths
  before the pages exist (D-054). Unbuilt pages show the styled `app/not-found.tsx`.

## State
- H3 PR is open from `feat/storefront-header-footer`; the user merges it.
- Header "New in" jumps to `/#new-in`: H6 must give its section `id={sections.newIn}`.
- Footer Help column has `id={sections.help}`, the target of the header "Help" link.
- Cookie settings and privacy choices buttons in the fine print wait for H9's cookie strip.
- Copywriter reviewed all H3 text; the not-found page is the one error with a joke (docs/copy.md).
- The 404 page is a full-width hallway of six doors from `shop.roomColors`, no product data (D-055);
  they link to `/#rooms`, so H4 must give its section `id={sections.rooms}`.

## Next
1. H4, rooms, after H3 is merged.
2. After 2026-12-22: check Next.js 16.5.2 for new advisories, then empty
   `minimumReleaseAgeExclude` in `pnpm-workspace.yaml`.

## Open questions for the user
- Later, not now: the frontend agent always works in a worktree from `main`, so it cannot see
  uncommitted branch work. Decide how agents should work on a branch that is not committed yet.
- The limits for C5 (suggested: up to 6 types, up to 8 products in New in).
