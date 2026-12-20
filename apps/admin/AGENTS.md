# Admin portal (Next.js): rules for this app

The shop owner's back office. Calm and dense; color only for meaning (see `docs/design.md`).
Next.js 16 differs from older versions: before using one of its APIs, read the guide in
`node_modules/next/dist/docs/` (inside this folder).

## Components
- shadcn/ui (Base UI) components from `packages/ui`, themed only through design tokens.
- Icons from Lucide only. Every menu item and every button has a fitting icon next to its label.
  Icon-only buttons also get a screen-reader label and a tooltip.
- Tables: TanStack Table. Server data: TanStack Query. Forms: React Hook Form with the Zod
  schemas from `packages/contracts`.

## Interaction rules
- Confirm first: every action that changes data asks for confirmation in an Alert Dialog that
  names what will happen ("Cancel order #1042? The customer gets an email.").
  No confirmation for navigation, search, filters, opening a form, or read-only actions.
- After an action, show a toast (Sonner): success, error, warning, info or loading.
  Error toasts stay until closed and say what to do next.
- Every data view has loading, empty, error (with retry) and content states.

## Security
- The sidebar and screens come from the API's boot payload, already filtered by permission.
  Hiding a button is never security; the API refuses what the user may not do.
- Access token in memory only. Never use `localStorage` or `sessionStorage` for tokens.
- All admin pages render per request and use the nonce CSP.
- Guest users (`GUEST_ACCESS=on`) can view what their role allows and change nothing.
