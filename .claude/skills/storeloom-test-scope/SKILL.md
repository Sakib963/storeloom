---
name: storeloom-test-scope
description: Use when deciding which tests to write and run for a change in Storeloom. Tests only what changed and what depends on it.
---

# Test scope

## What to write
- New behaviour gets tests. Changed behaviour updates its existing tests.
- Pure refactors with unchanged behaviour need no new tests; existing ones must still pass.
- Always full tests, whatever changed: auth (login, codes, refresh rotation, reuse detection,
  rate limits, lockout), permission guards, order creation and stock, cancel restoring stock.
- Bug fix: first a test that fails because of the bug, then the fix.

## Which kind
- Logic and API services: Vitest unit tests next to the file.
- API endpoints: integration tests against a test database.
- Pages and flows: Playwright, only for user-visible flows (checkout, login, admin actions).
- Accessibility: axe inside the Playwright tests of the pages you touched.

## What to run
1. `pnpm check:affected`: lint, types and tests for changed packages and their dependents.
2. Inside one package, run only the tests related to the files you touched (Vitest related mode).
3. A change in `packages/contracts` runs the tests of every app that uses it.

## Never
- Delete, skip or weaken a failing test to make a change pass.
- Snapshot whole pages; assert what matters.
- Call real external services (Resend, Gemini) in tests; use the provider interfaces' fakes.
