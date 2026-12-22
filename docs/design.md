# Design

Storeloom wins on UI. This file is the design source of truth for every tool. The user approved
the direction below from mockups of the homepage, product page and admin overview (D-048).

## Process
Mood board, mockups, tokens, then code. No UI is built in code before its look is agreed.

## Storefront: Color Rooms
Each product has its own room, painted one color. The visitor walks from room to room.
Customers are 18 to 28; the feel is bold, fresh and daring, at $60 to $300.

- **Color rule:** the page is white and navy. Every other color is a room, and comes from the
  background of that product's photo. No decorative color anywhere else.
- **Photos:** whole photos, edge to edge, never cut out. One garment on one painted wall, several
  angles per product, the clothes always the main thing you see. Never crop a head on hover.
- **Cast:** a real mix of people across every page, East and South Asian models included.
- **Regular shop parts stay:** new in, shop by type, filters, prices, sizes, help, footer.
- **Type:** Imbue, light and tall, for headlines. Hanken Grotesk for everything else (D-049).
- **Logo:** an open door that forms the C, followed by "elora" in Imbue. The door alone is the icon.

### Homepage, in order
1. Opening: the door opens into the C, the name slides out, the logo moves to the header and the
   rooms open. Under 3 s, once per visit, any input skips it, never with reduced motion.
2. Rooms: five side by side under a navy overlay with the headline. Scrolling fades the overlay,
   fills the screen with the first room, then walks sideways. Color doors jump to a room.
3. New in: four across on desktop, two on phones, with photo labels that change the photo. The
   shop writes and renames the labels in the admin (D-053).
4. Shop by type: a large list that changes the photo and the wall color. Only types with
   products appear (D-052).
5. What Celora stands for: an opening line, then three full-screen photos that slide over each other.
6. Footer: six doors that close and spell Celora, then contact, shop, help and fine print.

### Product page
The wall color fills the page. Photos run edge to edge and the buying panel stays beside them.
On phones the photos swipe and a small bar keeps "Add to bag" in reach. No size is chosen in
advance. Cash, no-account and returns lines sit under the button. Next products are doors.

### Cookies
A slim strip at the bottom that never covers the headline. "Only necessary" and "Accept all" have
equal weight. Nothing optional runs before a yes. The choice can be changed from the footer.

## Admin portal
Calm and dense. White panel on a gray frame, side menu with labels, one blue for actions, other
colors only for status, always with a word. shadcn/ui and Lucide icons (D-026). The overview
answers three questions: how are sales, what needs attention, what sold. On phones the menu
becomes a bottom bar and table rows become cards.

- **Lists:** status tabs with counts, then search and sort, table, pages. Ticking rows swaps the
  search for the actions that fit all of them.
- **Row actions:** one action shows its button. With several, show the next step and put the rest
  in the three-dot menu, with what cannot be undone last and in red.
- **Button height:** buttons that sit together share one height, the menu button included: 36px in
  rows, 42px in page headers and on phones.
- **Details:** progress and items on the left, people and history on the right, next step on top.
- **Forms:** short ones open in a dialog, long ones get a page with a save bar that appears on the
  first change. Errors sit under the field. Leaving with unsaved changes asks first.
- **Choices:** dropdowns, tick boxes, radio buttons and switches are always our own components.
  Never show the browser's default ones.
- **Pop-up messages:** top center, newest first. Good news leaves after 6 s, a failure stays until
  closed. New orders, messages and stock warnings also stay under the bell.
- **Inbox:** the suggested reply shows why it was suggested; a person edits, approves or drops it.
- **Every list and page** has loading, empty, failed and no-access states.

## Motion
Rich but quick. Doors, sliding and opening are the only movements; CSS transforms first. Content
is never hidden until an animation runs. With reduced motion the rooms are a plain sideways list.

## Never
- Template looks, default gradients, generic hero layouts.
- Raw color, size or spacing values outside the tokens.
- Motion without a reduced-motion version.

## Quality bar
- Lighthouse 95 or higher on mobile for performance and accessibility.
- Main image visible within 2.0 s, layout shift under 0.05, tap response under 200 ms. Shorten the
  opening if it breaks this.
- Photos stay sharp on 2x screens. Zero axe errors. Each key screen reviewed with the Impeccable
  and Intent skills.

## Tokens
Approved values. In code they live in `packages/ui/tokens/`; change this table and those files together.

| Storefront | Value | Admin | Value |
|---|---|---|---|
| Ink | `#16263a` | Ink | `#1c232c` |
| Soft text | `#506075` | Soft text | `#5a6673` |
| Line | `#d9dfe5` | Line | `#e3e7eb` |
| Page | `#ffffff` | Frame | `#eceff1` |
| Corners | square | Action blue | `#2d5f8e` |
| Easing | `cubic-bezier(.16, 1, .3, 1)` | Corners | 10px controls, 14px boxes |
| Easing, whole screen | `cubic-bezier(.7, 0, .2, 1)` | | |
| Headline tracking | `-0.015em` | | |

Room colors are product data, not tokens: blue `#174a78`, yellow `#dcae12`, coral `#d9737b`,
violet `#4d2f93`, rust `#86431f`, pink `#eeb3d6`. The shop's six signature room colors also live in
the business config, for fixed doors that never fetch data, such as the 404 page (D-055).
