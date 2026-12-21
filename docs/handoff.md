# Handoff

Overwritten at the end of every session (skill: `storeloom-handoff`). 30 lines max.

## Last session
- Date: 2026-12-21
- Tool and role: Claude (Tech Lead)
- Done: H2, static demo products and photos in `apps/storefront/demo` and
  `apps/storefront/public/demo/photos`, each photo with its Pexels source (D-028).
- Done: shop by type lists only types with products, via `stockedProductTypes()` (D-052).
- Done: photo labels are free text the shop edits in the admin, up to 5 photos suggested (D-053).
- Done: homepage control and catalog pages added to `docs/plan.md`.

## State
- H2 is in review; the user commits and opens the PR by hand.
- Homepage still shows only the heading; the demo data is not on screen yet.
- Knits has no product, so it stays hidden until one is added.
- Photo alt text for "What Celora stands for" and the footer door data wait for H8 and H9.

## Next
1. H3, header and footer links, after H2 is merged.
2. Homepage control is planned as `proposed`: C5 to C7 in Phase 3, catalog pages in Phase 4,
   P1 and P2 in Phase 5. P1 needs a decision that supersedes part of D-012 first.
3. After 2026-12-22: check Next.js 16.5.2 for new advisories, then empty
   `minimumReleaseAgeExclude` in `pnpm-workspace.yaml`.

## Open questions for the user
- The limits for C5 (suggested: up to 6 types, up to 8 products in New in).
