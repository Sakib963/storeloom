# Handoff

Overwritten at the end of every session (skill: `storeloom-handoff`). 30 lines max.

## Last session
- Date: 2026-12-20
- Tool and role: Claude (Tech Lead)
- Done: onboarding (`status: ready`).
- Done: 13 outside skills passed the security gate and were added on branch
  `chore/outside-skills`. Sources and limits: `docs/agent/roles.md`.
- Done: em dash ban now covers code and UI text, not only docs (D-046).

## State
- No app code yet. No dependencies installed.
- `next-dev-loop` cannot run until `agent-browser` passes the security gate.
- `impeccable` has not been run yet; its program downloads on first use. Its hooks are off.

## Next
1. Security gate and install for the root dev tools (TypeScript, ESLint, Prettier, Vitest,
   git hook runner), then scaffold the three apps.
2. Design: mood board, then mockups of the storefront hero, product page and admin overview.
3. Security gate for `agent-browser`, once the Next.js apps exist.

## Open questions for the user
- None blocking. Optional: turn off `impeccable` telemetry? Off also removes its online
  visual direction catalog.
