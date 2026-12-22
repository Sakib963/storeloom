# Handoff

Overwritten at the end of every session (skill: `storeloom-handoff`). 30 lines max.

## Last session
- Date: 2026-12-22
- Tool and role: Claude (Tech Lead and Frontend Developer)
- Done: H6 New in merged (#16): cards, filter, automatic turning with a pause button, header
  links that glide without changing the URL, and the `--tracking-display` token.
- Done (this branch, `fix/storefront-new-in-landing`): a header link lands with the New in
  headline just under the header, not on the section's blank top padding (`scroll-margin-top`
  in `app/new-in.css`).
- Done: the room walk holds its frame while a header link glides past it and catches up out of
  sight when the scroll ends or the visitor scrolls (`holdDuringGlide` in `components/nav-link.tsx`).
  The walk's listeners share one `AbortController`, keeping the file under 300 lines.
- Done: favicon `app/icon.svg`, the door C from the mockup; white on dark tab bars.
- Check: `pnpm check:affected` (lint, types, 61 storefront tests) and `pnpm check:repo` passed.
  Landing checked in the browser; the held frame is not visible in the agent's hidden tab.

## State
- The fix is in review as a PR. From other pages the URL keeps `#new-in`: removing it makes
  Next.js scroll again.

## Next
1. User merges the fix PR, then `git switch main && git pull`.
2. H7 Shop by type: write its steps in `docs/plan.md` and get a yes (D-051).

## Open questions for the user
- None blocking.
