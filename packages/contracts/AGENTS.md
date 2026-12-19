# Contracts: rules for this package

The single source of truth for what the API accepts and returns.

- Zod schemas plus their inferred TypeScript types. Nothing else lives here.
- Imports nothing from any app. Apps import from here, never the other way.
- A change here goes first, in its own change, before any app uses it.
- Breaking changes (renamed or removed fields) need the user's yes and a line in
  `docs/decisions.md`.
- The OpenAPI document is generated from these schemas; commit it when it changes.
