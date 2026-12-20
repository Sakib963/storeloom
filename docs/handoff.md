# Handoff

Overwritten at the end of every session (skill: `storeloom-handoff`). 30 lines max.

## Last session
- Date: 2026-12-20
- Tool and role: Claude (UI/UX Designer)
- Done: direction, voice, fonts and starting tokens approved and recorded (D-048, D-049).
- Done: mockups of homepage, product page and admin. They live outside the repo, on the user's PC
  in `celora-mockups`, with the Pexels source of every photo in `photo-sources.txt`.

## State
- No app code, font or image was added. Fonts and Pexels passed the security gate.
- Admin list, details, form, inbox, notification and basic-part mockups wait for the user's yes;
  not in `docs/design.md` yet. Mockups not tested with axe or real phones.
- API: global guard refuses every route without `@Public()`. Storefront account and checkout
  pages still need the nonce CSP when they are built (D-035).

## Next
1. After 2026-12-22: check Next.js 16.5.2 for new advisories, then empty
   `minimumReleaseAgeExclude` in `pnpm-workspace.yaml`.
2. Add the admin screen rules to `docs/design.md` once the user approves them.
3. Put the tokens and both fonts in code, then build the homepage.
4. Later: policy pages (privacy, terms, returns, cookies); they need a new decision because D-005
   does not list them. Cookie strip on or off belongs in the business config.
5. Security gate for `agent-browser`, Zod, Prisma and the admin UI packages when needed.
   TypeScript 7 once `typescript-eslint` supports it.

## Open questions for the user
- None blocking.
