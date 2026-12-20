# UI package: rules for this package

Design tokens for both apps, and later the admin's shadcn/ui (Base UI) components.

- `tokens/storefront.css` and `tokens/admin.css` are the only places where a color, font, corner
  or easing value is written. The approved values and their meaning are in `docs/design.md`;
  change both together, and only as the UI/UX Designer role.
- The token files switch off Tailwind's own colors and corners, so a class like `bg-red-500`
  does nothing. A missing value is a design question, not a reason to write a raw one.
- Room colors are product data, not tokens. They never go in here.
- Each app loads its own fonts with `next/font` in `app/fonts.ts`, because Next.js only allows
  that inside an app. The token files point at the variables it sets.
- Storefront components live in `apps/storefront`, not here.
- Imports nothing from any app.
