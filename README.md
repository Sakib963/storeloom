# Storeloom

Config-driven commerce platform: Next.js storefronts and admin on one NestJS API.
First shop: Celora, an imaginary fashion label.

## Status
Setup stage. The three apps run and are checked in CI, but have no shop features yet. Design
comes next.

## Run it
Needs Node.js 24 and pnpm (the version in `package.json`).

```
pnpm install --frozen-lockfile
pnpm dev
```

Storefront: http://localhost:3000. Admin: http://localhost:3001. API:
http://localhost:4000/api/health. No env file is needed yet.

## Layout
| Path | What |
|---|---|
| `apps/storefront` | Celora's shop (Next.js) |
| `apps/admin` | Admin portal (Next.js) |
| `apps/api` | API (NestJS) |
| `packages/contracts` | API types and Zod schemas shared by all apps |
| `packages/ui` | Admin components and design tokens |
| `packages/config` | Business config schema and shop configs |
| `docs/` | Decisions, design, copy, roles, handoff |

## Working with AI agents
Every AI tool starts at [`AGENTS.md`](AGENTS.md). Decisions in
[`docs/decisions.md`](docs/decisions.md) are locked; tools follow them instead of
re-deciding. Every change reaches `main` through a pull request: see
[`docs/workflow.md`](docs/workflow.md).

## Stack
Next.js 16, NestJS, PostgreSQL (Supabase), Prisma, pnpm, Vercel.

## Licence
MIT. Demo images keep their own licences.
