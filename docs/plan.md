# Plan

The task list for every tool (D-051). Before any feature is built, its tasks are written here
and the user says yes to them. Each task is one branch and one pull request. A session takes a
moderate amount of work, usually two or three tasks, then writes the handoff and stops.

Status: `proposed` (waiting for the user's yes), `open`, `doing`, `review` (PR open), `done`.

## How a feature is built
1. **UI first, with static data.** The screen is built to the approved design and shown to the
   user. This is where we learn what the data must hold.
2. **Data.** From the finished screens: the contract in `packages/contracts`, then the database
   tables and their links to other features.
3. **API.** Endpoints, permissions and audit entries, with tests.
4. **Connect.** The screens swap their static data for the API.

## Done
| # | Task | Status |
|---|---|---|
| F1 | Design tokens and fonts in both apps | done (#6) |
| F2 | Show the result before commit (D-050) | done (#7) |
| F3 | Celora's shop config in `packages/config` | done (#8) |
| F4 | Task plan and the plan-first rule (D-051) | done (#9) |

## Phase 1: Storefront homepage, static data
Built from `home.html` in the mockups and the homepage order in `docs/design.md`. Products and
photos are static files in the storefront until Phase 3 connects them.

| # | Task | Status |
|---|---|---|
| H1 | English text layer (D-030); the package goes through the security gate | done (#10) |
| H2 | Static demo products and photos for the homepage, with sources and licences (D-028) | done (#11) |
| H3 | Header with the door logo, and the footer's links and fine print (D-054) | done (#12) |
| H4 | Rooms: five rooms, the headline, the sideways walk, the plain list for reduced motion | done (#13) |
| H5 | Opening: the door into the C, under 3 s, once per visit, skippable | done (#15) |
| H6 | New in: four across, two on phones, photo labels that change the photo (D-053) | done (#16) |
| H7 | Shop by type: the large list that changes the photo and wall color, stocked types only (D-052) | open |
| H8 | What Celora stands for: the opening line and three sliding photos | open |
| H9 | Footer doors that spell Celora, and the cookie strip | open |
| H10 | Quality pass: Lighthouse 95, axe, layout shift, bundle budget (D-037) | open |

### H6 proposal
A direct port of the `.shop` section of `celora-mockups/home.html` (markup, `.hd`, `.filt`,
`.grid`, `.card`, `.ph`, `.inf` styles and the card script), on branch `feat/storefront-new-in`,
compared with the mockup in the browser after each step. The `-0.015em` headline tracking token
ships on the same branch, first (user, 2026-12-22).
1. **Section.** Under the rooms, with `id={sections.newIn}` so the header's New in link lands
   here. Headline "New in, and none of it quiet" and the filter labels go through `next-intl`.
2. **Cards.** One per product in `newIn` from `demo/products.ts`, in that order: the photo on
   the product's wall color, the angle labels, the name and price as one link, and the sizes.
   Four across, two on phones. Prices use the shop's currency format, as the rooms do.
3. **Angles (D-053).** Each card shows the product's first three photos and their labels from
   the data. Moving the mouse across the photo turns to the matching angle and back to the first
   on leaving; clicking or tapping a label turns too, with the same sideways wipe. Labels are
   buttons with `aria-pressed`, so keyboards and screen readers get the same control.
4. **Filter.** Everything, then one button per type that has products in New in, in the
   product types' order; empty types never show (as D-052 does for Shop by type). One button
   per type, not the mockup's combined "Coats and blazers" (user, 2026-12-22).
5. **Photos.** `next/image` with the existing `-sm` and `-lg` files, lazy, sized half the screen
   on phones and a quarter on wide screens. Reduced motion turns the wipe off.
6. **Turning on their own** (user, 2026-12-22). While New in is on screen and the tab is open,
   one card at a time turns to its next photo with a slower, softer wipe, so each card changes
   every few seconds and never all at once. A hovered or focused card holds still. A pause and
   play button by the filter stops them all (WCAG 2.2.2). Reduced motion: no turning, no button.
7. **Labels.** The pink trench coat's first labels become the mockup's Front, Belt, Collar; its
   landscape photo, also called Front, becomes Hands on hips so the room walk never repeats one.
8. **Header links** (user, 2026-12-22). New in and Help glide to their section on the same
   page without changing the URL; from other pages New in lands under the header once the rooms
   have sized. A link lands with the headline just under the header, and the room walk holds
   its frame while a link glides past it (user, 2026-12-22).
9. **Checks.** Tests for the filter list (stocked types only, order) and card data. Server HTML
   shows every card before any script. `pnpm check:affected`, then show before commit (D-050).

## Phase 2: Admin sign-in, roles and audit
Every later change in the admin is made by a known person and written to the audit log (D-020).

| # | Task | Status |
|---|---|---|
| A1 | Security gate for the admin UI kit (shadcn/ui, Base UI, Lucide, Sonner) (D-026) | proposed |
| A2 | Admin shell, static: side menu, top bar, phone bottom bar, the four page states | proposed |
| A3 | Sign-in screens, static: sign in, forgot password, no access | proposed |
| A4 | Staff, roles and audit log screens, static | proposed |
| A5 | Data: contracts and tables for staff, roles, permissions, sessions and audit log | proposed |
| A6 | API: sign-in, refresh tokens, sign-out (D-021), fully tested (security gate for Prisma) | proposed |
| A7 | API: roles, permission guard and the audit log writer (D-023), fully tested | proposed |
| A8 | Connect: admin sign-in, staff, roles and audit screens to the API | proposed |

## Phase 3: Product catalog
| # | Task | Status |
|---|---|---|
| C1 | Admin product list and product form, static | proposed |
| C2 | Data: contracts and tables for products, variants, photos, stock and types, from the homepage and admin screens | proposed |
| C3 | API: product endpoints with permissions and audit entries | proposed |
| C4 | Connect: admin products, then the homepage, to the API | proposed |
| C5 | Admin, static: a "Show on homepage" switch on each type and "Featured" on each product, with the limits shown | proposed |
| C6 | Data and API: featured types and products with limits the API enforces, a `content.homepage.edit` permission and audit entries; a product that sells out, is hidden or is deleted leaves the homepage on its own | proposed |
| C7 | Connect: the homepage shows featured types and products; New in fills with the newest products and pinned ones on top; a section with too few items hides; saving refreshes the cached homepage | proposed |

## Phase 4: Storefront catalog pages
All products on /shop and one type on /collections/[slug] (D-005), so every product and type
can be found, not only the ones on the homepage. Broken into tasks here before it starts.

## Phase 5: Homepage control in the admin
Needs a new decision first: homepage section settings come from the API at runtime, which
supersedes part of D-012.

| # | Task | Status |
|---|---|---|
| P1 | Admin: order of featured items, and each homepage section on or off with how many items, within fixed limits | proposed |
| P2 | Preview: a private storefront preview page shown in an admin frame with unsaved changes; only the admin may frame it (D-035) | proposed |

## Later phases
Each is broken into tasks here, and approved, before it starts.
- Product page.
- Homepage rooms chosen in the admin, with wall color and focus point checks; scheduling.
- Cart, checkout and order confirmation.
- Orders in the admin, and order tracking.
- Customer sign-in and my orders.
- Support inbox.
- Launch: policy pages, deploy.

## Open questions
- None blocking.
