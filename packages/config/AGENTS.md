# Config package: rules for this package

Who the shop is: its name, contact details, policies shown to customers, and on/off switches.

- `shop.ts` is the shape every shop must fill in. `shops/<name>.ts` holds one shop's values.
- The active shop is the file that `exports` in `package.json` points to. Keep
  `active_shop_config` in `docs/agent/project.md` the same.
- Apps read it with `import { shop } from '@storeloom/config'`. Never hardcode a value that is here.
- Add a field only when a page being built needs it.
- No secrets: these values reach the browser. Keys belong in env files.
- No business rules (D-012): prices, stock, permissions and what an order may do live in the API.
- Page text belongs in the translation layer, colors and fonts in `packages/ui`. The one
  exception is `roomColors`, the shop's own room colors for fixed doors (D-055).
- Imports nothing from any app.
