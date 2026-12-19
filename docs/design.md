# Design

Storeloom wins on UI. This file is the design source of truth for every tool. The direction
below is provisional until the mockups are seen (D-025).

## Process
Mood board, then mockups of three key screens (storefront homepage hero, product page, admin
overview), then design tokens, then code. No UI is built in code before its look is agreed.

## Direction (provisional)
| Area | Direction |
|---|---|
| Storefront | Gallery architecture: strict grid, monochrome surfaces, sharp sans-serif type, products shown like objects on plinths, precise hover details |
| Product page | Gallery base plus an atelier touch: warm paper tones, small caps, tailoring details, scroll-led storytelling |
| Admin portal | Calm and dense: neutral palette, sharp type, color only for meaning, polished charts on the overview |
| Photography | One look across all ~100 images: same light and background tone, one shared color grade |
| Motion | View Transitions, image reveals, hover states; CSS first; reduced motion respected; nothing moves for show |
| Fonts and kits | Free fonts and free components only, through the security gate |

## Never
- Template looks, default gradients, generic hero layouts.
- Raw color, size or spacing values outside the tokens.
- Motion without a reduced-motion version.

## Quality bar
- Lighthouse 95 or higher on mobile for performance and accessibility.
- Main image visible within 2.0 s, layout shift under 0.05, tap response under 200 ms.
- Zero axe errors. Each key screen reviewed with the Impeccable and Intent skills.

## Tokens
Defined after the mockups are agreed. Until then, no token values are invented here.
