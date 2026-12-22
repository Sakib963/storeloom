# Workflow: branches and pull requests

`main` is protected on GitHub. Nobody, including the owner and any AI using the owner's
account, can push to it directly. Every change reaches `main` through a pull request (PR).

## The flow
1. **Branch** from the latest `main`: `git switch main && git pull && git switch -c <branch>`.
2. **Commit** small, focused changes on the branch. A git hook, set up by `pnpm install`,
   checks format, lint and repo hygiene first. It also scans for secrets if `gitleaks` is installed.
3. **Push** the branch: `git push -u origin <branch>`.
4. **Open a PR** into `main` on GitHub. Fill in the template.
5. **Checks run** automatically. All must be green before merging.
6. **Review:** the owner (and optionally the Code Reviewer role) reads the diff. Fixes go on
   the same branch; the PR updates itself. Every review comment must be resolved.
7. **Merge** with "Squash and merge". The branch is deleted automatically.

## Branch names
`<type>/<short-description>`, lowercase with dashes. Types:
- `feat/` new feature, `fix/` bug fix, `docs/` docs only, `chore/` tooling or config,
  `refactor/` same behaviour, cleaner code, `test/` tests only.

Example: `feat/storefront-hero`, `fix/cart-total-rounding`, `docs/workflow`.

## Commit and PR titles
Short, imperative, says what changes: "Add cart total rounding test", not "updates".
The PR title becomes the commit on `main` (squash merge), so it matters most.

## What GitHub enforces on `main`
| Rule | Effect |
|---|---|
| Pull request required | No direct pushes |
| Approvals: none required | The owner can merge their own PRs (solo project) |
| Required checks: `Agent docs and skills`, `Secret scan (gitleaks)`, `Code quality` | Red check blocks the merge; more checks join as the apps grow |
| Branch must be up to date | Merge only after the branch includes the latest `main` |
| Conversations resolved | Every review comment closed before merging |
| Linear history, squash merge only | One clean commit per PR on `main` |
| No bypassing, no force push, no deletion | Applies to admins too |

## For AI agents
- **Plan first (D-051).** A new feature starts with its tasks in `docs/plan.md`, marked
  `proposed`, and the user's yes. Then take tasks in order, mark each `doing`, `review` and `done`,
  and stop after two or three. Work that is not in the plan needs a new line there first.
- **Show before commit (D-050).** When the work is done and the checks pass, stop and send one
  short message: the goal, what changed, what to look at, and what is not done yet. End by asking
  for a yes. Commit, push and open the PR only after it. One yes covers all three for that change;
  changes made after it need a new yes.
- **Screens:** leave the app running, open the page in the user's browser and give the link. Say
  plainly when there is little to see. **No screen:** name the files to read, or the result to check.
- **Match the mockup.** The approved mockups live in `celora-mockups/` next to this repo.
  1. Before building, read the mockup's code for the screen: its markup, styles and script.
  2. Port it directly: same structure, sizes, timings, easing and order of events. Swap raw
     values for tokens and text for messages, and change nothing else.
  3. After each step, open the page and the mockup side by side at 1440x900 and 390x844, and
     compare the still frames and the motion. Fix any gap before the next step.
  4. If the port cannot match (a rule, a token or accessibility gets in the way), stop and ask.
     List every difference you kept in the message that asks for the yes.
- **Keep it cheap:** one look in the browser per change, only at the pages it touched (a mockup
  port compares after each step instead). Use `pnpm check:affected`, not full builds; CI builds
  the apps. Take screenshots only for layout work.
- Never push to `main`. Never merge a PR yourself; the user merges.
- One concern per branch and PR. Open the PR, give the user its link, and stop.
- If `main` moved on, update the branch (`git pull origin main` on the branch) and push again.
- When a check fails, fix the cause on the branch. Never disable a check.
