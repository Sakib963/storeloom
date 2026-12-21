# Storefront (Next.js): rules for this app

Celora's public shop. Design wins the project, so read `docs/design.md` before any UI work.
Next.js 16 differs from older versions: before using one of its APIs, read the guide in
`node_modules/next/dist/docs/` (inside this folder).

## Components and styling
- Custom components built for Celora's design. Do not use the admin's shadcn components here.
- For tricky accessible behaviour (dialog, menu, drawer), use the unstyled Base UI primitive
  under custom styling.
- Colors, type, spacing, radius and motion come from design tokens only. No raw values.
- Every animation has a reduced-motion version. CSS first; a library only where CSS cannot.

## Data and rendering
- Server components by default. Keep `'use client'` at the leaves of the tree.
- Server-only modules import `server-only`.
- Catalog pages (home, shop, collections, products) are pre-built and cached; they use the fixed
  CSP header. Account and checkout pages render per request and use the nonce CSP.
- The browser never sends prices or totals. The API calculates them.
- Every data view has loading, empty, error (with retry) and content states.
- No `Date.now()`, random values or browser-only APIs during render (hydration safety).

## Content
- All customer-facing text goes through the translation layer (English only for now) and is
  written or reviewed by the UX Copywriter role, following `docs/copy.md`.
- Text lives in `messages/en-US.json` and is read with next-intl: `useTranslations` in
  components, `getTranslations` in async server code. Keys are typed in `i18n/types.d.ts`.
- Shop name, contact details, policies and SEO defaults come from the business config.
  Never hardcode them.
- Images: `next/image` with width and height or an aspect ratio, allowed widths only.
- Until Phase 3 connects the API, homepage products live in `demo/products.ts` and their photos
  in `public/demo/photos` (an 800-wide `-sm` and a full `-lg` file each). A new photo needs its
  Pexels source in `demo/photos.ts`; the tests fail on any file without one (D-028).
- Every public page has a title, description and Open Graph image.
