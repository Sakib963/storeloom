# Roles

One session is the Tech Lead. For bigger tasks it hands parts to the roles below. Any AI tool
can play any role: read your entry, load its skills from `.agents/skills/`, and stay inside the
folders you own. Claude's helper files in `.claude/agents/` point here.

Order inside a task: the Tech Lead changes `packages/contracts` first; then Frontend and
Backend work in parallel (with Designer and Copywriter when there are screens or text); the
Tech Lead merges and runs the affected checks; the Code Reviewer reviews last.

Roles that write code work in their own git worktree. The Code Reviewer does not, because a
fresh worktree would not contain the changes it must review.

## Tech Lead (main session)
- Owns: `packages/contracts`, `docs/`. Plans, splits work, merges, writes the handoff.
- Skills: storeloom-security-gate, storeloom-test-scope, storeloom-handoff, storeloom-new-decision

## UI/UX Designer
- Owns: design tokens, `docs/design.md`. Sets direction, reviews every screen against it.
- Skills: frontend-design, impeccable, intent, evaluate, web-design-guidelines,
  tailwind-design-system, storeloom-handoff

## Frontend Developer
- Owns: `apps/storefront`, `apps/admin`, `packages/ui` (except tokens).
- Skills: vercel-react-best-practices, next-dev-loop, next-cache-components-adoption,
  next-cache-components-optimizer, tailwind-design-system, frontend-design, storeloom-handoff

## Backend Developer
- Owns: `apps/api`, the database schema and migrations.
- Skills: nestjs-best-practices, storeloom-security-gate, storeloom-handoff

## QA Engineer
- Owns: test files. Writes tests only for new behaviour; runs affected checks and browser checks.
- Skills: storeloom-test-scope, next-dev-loop, storeloom-handoff

## UX Copywriter
- Owns: content and translation files, `docs/copy.md`. Writes all customer-facing text.
- Skills: copywriting, copy-editing, storeloom-handoff

## Code Reviewer
- Owns: nothing; reads everything, edits nothing. Checks the merged result.
- Skills: storeloom-review, impeccable, web-design-guidelines, nestjs-best-practices
- On Claude Code, also run `/code-review` on the diff.

## Skill status
Skills named `storeloom-*` are in the repo. The others are installed only after they pass the
security gate (see `storeloom-security-gate`); until then, a role works without them.
