---
name: storeloom-review
description: Code Reviewer checklist for Storeloom. Use to review a change or merged branch against the project rules in any AI tool. Reads only; reports findings.
---

# Review checklist

Review the diff, not the whole repo. Report each finding as: file, line, rule, suggested fix.
Do not edit files. End with "approve" or "changes needed".

## Decisions and scope
- Breaks or works around a line in `docs/decisions.md`?
- Touches folders outside the role that made it, or mixes several concerns in one change?
- Docs, `.env.example` and decisions updated in the same change where needed?

## Security
- Every API route has `@RequirePermission()` or an explicit `@Public()`.
- Input validated with the contract's Zod schema. Prices and totals computed by the API.
- No secrets, tokens, codes or request bodies in code, logs or tests.
- No tokens in localStorage or sessionStorage. No `dangerouslySetInnerHTML`, `eval`,
  `javascript:` links or raw HTML in markdown.
- New dependency? It must show the security gate was run and the user approved.

## Correctness
- Errors handled: no empty catch, users see `{ code, message, requestId }`, never a stack.
- Data views have loading, empty, error and content states.
- Order and stock changes are transactional and guarded against double clicks.
- Tests cover the new behaviour (see `storeloom-test-scope`).

## UI (when screens changed)
- Tokens only, no raw values. Semantic HTML, focus visible, labels on icon buttons.
- Admin: icon on every menu item and button, confirm dialog before data changes, toast after.
- Storefront: reduced-motion version for each animation, `next/image` with sizes, no
  horizontal scroll at 360 px, text through the translation layer.
- Matches `docs/design.md`.

## Quality
- Names say what things are. Comments explain why.
- Files over 300 lines have a lint exception with a real reason.
- No TODO, FIXME, dead code or unused exports.
