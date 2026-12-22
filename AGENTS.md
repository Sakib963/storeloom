# Storeloom: rules for every AI agent

Storeloom is a config-driven commerce platform: Next.js storefront and admin apps on one
NestJS API, PostgreSQL via Prisma. The first demo shop is Celora (imaginary, US English, USD).
These rules apply to every tool (Claude, Codex, Gemini, Cursor, Antigravity, OpenCode).

## Start here, every session
1. Read `docs/agent/project.md`. If it says `status: new`, run onboarding (steps in that file)
   before anything else. Never run onboarding when it says `status: ready`.
2. Read `docs/decisions.md`, `docs/handoff.md` and `docs/plan.md`.
3. Working inside an app or package? Its own `AGENTS.md` applies there too.
4. Acting as a role (designer, frontend, backend, QA, copywriter, reviewer)? Read your entry in
   `docs/agent/roles.md` and load the skills it lists from `.agents/skills/` first.

## Locked decisions
- Every line in `docs/decisions.md` is a requirement, not a suggestion. Never change, undo or
  work around one, even if you think another way is better.
- If a task seems to need a change to a decision, stop and ask the user. Only with their yes,
  add a new line that supersedes the old one (skill: `storeloom-new-decision`).

## Hard rules
- **Env files:** you may help with env setup in text, but never touch the real `.env` files
  directly. Only work with `.env.example` and guide the user.
- **New packages:** never install, add or upgrade a dependency without running the
  `storeloom-security-gate` skill and getting the user's yes. Pin exact versions.
- **Destructive commands:** never run `rm -rf`, force push, `git reset --hard`, database
  drops or resets, or anything else that deletes work, without asking first.
- **Secrets:** never put keys, tokens or passwords in code, logs, tests or commits.
- **Search before creating:** look for an existing file, component or helper before adding one.
- **No stubs:** no TODO, FIXME or placeholder code. Finish the change or do not start it.
- **Match the mockup:** when an approved mockup exists for a screen, port its markup, styles,
  timings and easing directly; do not rebuild it from a description. Compare the page with the
  mockup in the browser after each step. Any difference needs the user's yes first.
  Steps: `docs/workflow.md`.
- **No em dashes** in code, UI text, copy or docs. Only outside skills may contain them (D-046).
- **Comments** explain why, never what.
- **Client-side role checks are never security.** Every permission is enforced by the API.
- **Never log** tokens, passwords, codes or request bodies.
- **Small changes:** one concern per change, so each can be reviewed and reverted alone.
- **Plan first:** before building a feature, write its tasks in `docs/plan.md` and get the
  user's yes. A session does a moderate amount, usually two or three tasks, then stops (D-051).
- **Show before commit:** finish the work, show the user the result, and wait for their yes
  before you commit, push or open a pull request (D-050). Steps: `docs/workflow.md`.
- **Branches and PRs:** never push to `main`. Work on a branch, open a pull request, give the
  user the link and stop. The user merges. Steps and naming: `docs/workflow.md`.

Most other rules are enforced by checks (lint, types, tests, CI). If a check fails, fix the
cause. Never disable a rule or skip a check to make it pass; a lint exception needs a reason
and the Reviewer's approval.

## Commands
- Install: `pnpm install --frozen-lockfile`
- Run all three apps: `pnpm dev` (storefront 3000, admin 3001, API 4000)
- Check only what changed: `pnpm check:affected` (lint, types, tests for changed packages
  and their dependents)
- Repo hygiene: `pnpm check:repo`. Format: `pnpm format`. Root scripts: `pnpm lint:root`
- Local database: `docker compose up -d`

## Where work happens
- `apps/storefront`, `apps/admin`: Next.js. `apps/api`: NestJS.
- `packages/contracts`: API types and Zod schemas shared by all apps. A contract change goes
  first, in its own change; apps build on it after.
- `packages/ui`: admin components and design tokens. `packages/config`: business config schema.
- Apps never import each other.

## Finish every session
1. Update docs, `.env.example` and `docs/decisions.md` in the same change as the code.
2. Overwrite `docs/handoff.md` (skill: `storeloom-handoff`), 30 lines max.
3. End with a short summary: what changed, which checks passed, what the user must do by hand.
