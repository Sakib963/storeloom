# Handoff

Overwritten at the end of every session (skill: `storeloom-handoff`). 30 lines max.

## Last session
- Date: 2026-12-20
- Tool and role: Claude (Tech Lead)
- Done: root dev tools, commit hook and `Code quality` CI job, required on `main` (PR #3, merged).
- Done: three running apps (branch `feat/scaffold-apps`, PR open until the user merges).

## State
- Apps are bare on purpose: no design tokens, copy, shop config, database or login yet.
- API: global guard refuses every route without `@Public()`; errors are
  `{ code, message, requestId }`. `@RequirePermission` comes with auth.
- CSP: storefront fixed (`next.base.mjs`), admin nonce per request (`apps/admin/proxy.ts`).
  Storefront account and checkout pages still need the nonce CSP when they are built (D-035);
  the fixed header must then stop matching them.
- Agents can open PRs with `gh` (signed in on the user's PC). The user still merges.
- `next-dev-loop` cannot run until `agent-browser` passes the security gate.

## Next
1. After 2026-12-22: check Next.js 16.5.2 for new advisories, then empty
   `minimumReleaseAgeExclude` in `pnpm-workspace.yaml`.
2. Design: mood board, then mockups of the storefront hero, product page and admin overview.
   Agree the voice for `docs/copy.md` together with the mood board.
3. Security gate for `agent-browser`, Zod, Prisma and the admin UI packages when needed.
4. Move to TypeScript 7 once `typescript-eslint` supports it.

## Open questions for the user
- None blocking.
