---
name: storeloom-security-gate
description: Run before adding, upgrading or installing any npm package, GitHub Action, agent skill, font or UI kit in Storeloom. Checks advisories, licence, maintenance and look-alike names, then asks the user.
---

# Security gate

Nothing enters the repo without passing every step. Stop at the first failure and tell the user.

## 1. Is it needed?
- Search the repo and the platform first (Node, React, Next.js, NestJS built-ins).
- A few lines of our own code beat a dependency for small helpers.

## 2. Is it the real package? (look-alike and invented names)
- Confirm the exact name on the registry page and the linked source repository.
- Watch for typos, extra dashes, swapped scopes, and names an AI may have made up.
- Prefer packages linked from official docs.

## 3. Is it safe?
- Check GitHub security advisories and the package's issues for open security reports.
- For Next.js, NestJS, Prisma and auth or crypto packages, also read the latest release notes.
- `pnpm audit` alone is not enough: it misses fresh and unpublished advisories.
- Version must be at least 7 days old (`minimumReleaseAge`), unless it is an urgent security fix
  the user approves.
- Install scripts: if it needs a build script, it must be added to `allowBuilds` by the user.

## 4. Is it allowed?
- Licence must be MIT, Apache-2.0, ISC, BSD-2/3-Clause or CC0. Anything else: ask the user.
- Free to use, no paid tier needed for what we use it for.
- Maintained: a release or commit in the last 12 months, issues answered.

## 5. Ask the user
Show: name, exact version, what it is for, size, licence, last release, advisories found (or
"none found"), and any install script. Install only after a clear yes.

## 6. Install
- Exact version, no `^` or `~`. Commit the lockfile in the same change.
- Agent skills: copy the reviewed files into `.agents/skills/<name>/`, run `pnpm skills:sync`,
  and add the skill to the matching role file in `.claude/agents/` and `docs/agent/roles.md`.
- Add a line to `docs/decisions.md` only if the package choice itself is a decision.
