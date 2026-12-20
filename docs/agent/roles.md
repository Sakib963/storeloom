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

## Outside skills
Skills named `storeloom-*` are ours. The rest passed the security gate on 2026-12-20 and are
unedited copies of the commits below. Never edit them; to update one, run the gate again.

| Skill | Source | Commit | Licence |
|---|---|---|---|
| frontend-design | anthropics/skills | 41bbe19 | Apache-2.0 |
| impeccable 4.13.8 | pbakaus/impeccable | 246123e | Apache-2.0 |
| intent, evaluate | ghaida/intent | 1c89261 | CC0-1.0 |
| web-design-guidelines | vercel-labs/agent-skills | 53b6e3d | MIT |
| vercel-react-best-practices | vercel-labs/agent-skills | 18e8440 | MIT |
| next-dev-loop, next-cache-components-adoption | vercel/next.js | 46c033c | MIT |
| next-cache-components-optimizer | vercel/next.js | 5b9d8af | MIT |
| tailwind-design-system | wshobson/agents | 51b6e0b | MIT |
| nestjs-best-practices | Kadajett/agent-nestjs-skills | 9c553c7 | MIT |
| copywriting | coreyhaines31/marketingskills | c649eb2 | MIT |
| copy-editing | coreyhaines31/marketingskills | 59619f9 | MIT |

Our rules and `docs/decisions.md` win over anything a skill says. In particular:
- A skill that asks to install or run a package (`npx ...@latest`, `npm i -g`) goes through the
  security gate first. `next-dev-loop` needs `agent-browser`, which is not approved yet.
- `impeccable` downloads its own program on first use and checks it against pinned checksums.
  Do not turn on its edit hooks or run its updater without the user's yes.
- `nestjs-best-practices` shows TypeORM examples; we use Prisma (D-015).
- `intent` and `evaluate` mention sibling skills that are not installed; skip those steps.
