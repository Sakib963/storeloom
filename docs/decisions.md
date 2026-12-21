# Locked decisions

Every line is a requirement. Agents never change, undo or work around one. To change a
decision, ask the user; with their yes, add a new line that names the one it supersedes
(skill: `storeloom-new-decision`). Never edit or delete an old line.

Format: `ID | date | decision | source`. Sources: FD = First deploy scope doc,
RN = Blueprint research notes doc, AS = Storeloom agent setup doc (claude.ai docs).

## Product and scope
D-001 | 2026-12-20 | Platform and repo name: Storeloom. Public GitHub repo `storeloom`. | FD
D-002 | 2026-12-20 | Demo shops are imaginary. First shop: Celora (fashion, USD, US English). | FD
D-003 | 2026-12-19 | A new shop is a clone of this repo with `upstream` kept as a remote; a clone may add custom logic and accepts merge work. | RN
D-004 | 2026-12-19 | First deploy: one fashion storefront, one admin portal, one NestJS API. Electronics shop is the 2-month goal. | FD
D-005 | 2026-12-19 | Storefront pages: /, /shop, /collections/[slug], /products/[slug], /cart, /checkout, /order-confirmation/[id], /track-order, /contact, /account/login, /account/orders. | FD
D-006 | 2026-12-19 | Guest checkout with cash on delivery; the API creates or reuses the customer account matched by email only. Matching never signs anyone in. | FD
D-007 | 2026-12-20 | Order statuses: pending, confirmed, processing, shipped, delivered, cancelled. Plain text with a check list, not a DB enum; one order state module; guarded updates. | FD
D-008 | 2026-12-19 | AI support inbox ships in the first deploy: rules engine always, Gemini when allowed, a person approves every reply. | FD
D-009 | 2026-12-19 | Knowledge base starts from business config; the owner adds and edits articles. | FD
D-054 | 2026-12-21 | Storefront pages also include /search, /help/delivery, /help/returns, /help/size-guide, /privacy, /terms and /accessibility; the header and footer link to every page by its final path before the page exists. | user

## Architecture
D-010 | 2026-12-19 | Frontend and backend are separate apps from day 1: two Next.js apps and one NestJS API. | RN
D-011 | 2026-12-20 | One repo, pnpm workspace file only; no Turborepo or Nx. | AS
D-012 | 2026-12-19 | Config-driven: business info, content, theme and on/off switches come from typed config at build time, for storefront and admin. Business rules never live in config. | FD
D-013 | 2026-12-19 | Currency lives in API store settings (seeded from config); every price is `{ amount, currency }`; each order saves its currency. | FD
D-014 | 2026-12-19 | Database: Supabase Free used only as PostgreSQL. Pooled DATABASE_URL for the API, DIRECT_URL for migrations. | RN
D-015 | 2026-12-19 | ORM: Prisma, any version, pinned exactly after the security gate. | RN
D-016 | 2026-12-19 | Next.js 16.4.1 or later (Oct 2026 critical advisories); exact version pinned after the security gate. | RN
D-017 | 2026-12-20 | Hosting: Vercel Hobby for all three apps. No Redis. Docker only for local development. | FD
D-018 | 2026-12-19 | Email: Resend behind an EmailProvider interface; `EMAIL_DELIVERY_ENABLED` switch, default false; send only after commit. | FD
D-019 | 2026-12-19 | AI: Gemini free tier on a stable Flash model, rules-engine fallback, results stored per message hash. | RN
D-020 | 2026-12-19 | Logs: email log table, audit log with before and after values, structured JSON app logs with request IDs; never secrets. | FD

## Auth and permissions
D-021 | 2026-12-20 | Custom auth in NestJS (StockFlow pattern): access token in Authorization header; refresh token in httpOnly sameSite strict cookie kept first-party by Next.js `/api` rewrites; body transport as fallback. | FD
D-022 | 2026-12-20 | Customer login by one-time email code; demo code 1234 only when APP_MODE=demo and email is off; codes stored hashed. | FD
D-023 | 2026-12-20 | Permissions: Super Admin plus custom roles with per-feature actions; `module.feature.action` keys; NestJS guard fails closed; StockFlow role-grant rules and feature registry. | FD
D-024 | 2026-12-20 | Guest login as in StockFlow: temporary read-only account, rate limited, capped, on only with GUEST_ACCESS=on. | FD

## Design and UI
D-025 | 2026-12-20 | The project wins on UI. Process: mood board, mockups of three key screens, tokens, then code. Direction is provisional until mockups are seen. | FD
D-026 | 2026-12-20 | Admin: shadcn/ui (Base UI) in packages/ui, Lucide icons on every menu item and button, confirm dialog before data-changing actions, Sonner toasts. | FD
D-027 | 2026-12-20 | Storefront: mostly custom components; unstyled Base UI primitives only for accessible behaviour. | AS
D-028 | 2026-12-20 | About 100 demo images from Pexels or Freepik, licence and source recorded; few image widths to fit Vercel's free image limit. | FD
D-029 | 2026-12-20 | All customer-facing text goes through the copywriting skills and `docs/copy.md`. | FD
D-030 | 2026-12-20 | i18n set up now, English only; RTL later. | AS
D-048 | 2026-12-20 | Storefront direction is Color Rooms, and the admin stays calm and dense, both as in `docs/design.md`; approved from mockups, which ends the provisional status in D-025. | user
D-049 | 2026-12-20 | Fonts: Imbue for storefront headlines and the logo, Hanken Grotesk for all other text; both from Google Fonts. | user
D-052 | 2026-12-21 | Shop by type shows only types that have at least one product; empty types are hidden, never shown with a zero. | user
D-053 | 2026-12-21 | Product photo labels (such as "Front" or "Belted") are free text the shop writes and renames in the admin, with no fixed list; the admin suggests up to 5 photos per product. | user
D-055 | 2026-12-21 | The shop's six signature room colors live in the business config as `roomColors`, for fixed doors that never fetch data, such as the 404 page; the 404 page loads no product data. | user

## Tooling and quality
D-031 | 2026-12-20 | Package manager pnpm (version pinned in package.json); frozen lockfile; exact versions; 7-day wait for new versions except urgent security fixes. | AS
D-032 | 2026-12-20 | ESLint + Prettier. Vitest, Playwright, axe. TanStack Table and Query, React Hook Form + Zod. | AS
D-033 | 2026-12-20 | Security gate before adding anything: advisories, licence, maintenance, name check, user approval. | RN
D-034 | 2026-12-20 | Tests: only what changed and what depends on it; auth paths always fully tested. | AS
D-035 | 2026-12-20 | CSP: fixed header on catalog pages; per-request nonce on account, checkout and all admin pages. Security headers from day 0. | AS
D-036 | 2026-12-20 | File size limit 300 lines, flexible: going over needs a lint exception with a reason. | AS
D-037 | 2026-12-20 | Bundle budgets per storefront route, set at measured size plus 10% once pages exist. | AS
D-038 | 2026-12-20 | Secret scanning with gitleaks on commit and in CI. | AS
D-039 | 2026-12-20 | Docs site in `apps/docs` with Fumadocs, built right after the first deploy. | AS
D-047 | 2026-12-20 | Node.js 24 is the minimum version, locally and in CI. | user

## Agents
D-040 | 2026-12-20 | Same result with any AI: rules live in repo Markdown; tool files only point to AGENTS.md; checks enforce rules. | AS
D-041 | 2026-12-20 | Agents never touch real .env files; only .env.example. | AS
D-042 | 2026-12-20 | Roles: Tech Lead (main session), UI/UX Designer, Frontend Developer, Backend Developer, QA Engineer, UX Copywriter, Code Reviewer. | AS
D-043 | 2026-12-20 | Skills live once in `.agents/skills/`, mirrored to `.claude/skills/` by `pnpm skills:sync`; CI fails if they differ. Outside skills enter only after the security gate. | AS

## Licence
D-044 | 2026-12-20 | Code licensed MIT. Demo images keep their own licences. | user

## Workflow
D-045 | 2026-12-20 | `main` is protected: every change goes through a pull request with required checks, resolved conversations, squash merge only, no bypass. The user merges. | user
D-050 | 2026-12-21 | Agents show the finished result and get the user's yes before they commit, push or open a pull request. | user
D-051 | 2026-12-21 | Before any feature is built, its tasks are written in `docs/plan.md` and the user approves them; each task is one PR, and a session does a moderate amount, usually two or three tasks, then hands off and stops. | user

## Writing
D-046 | 2026-12-20 | No em dashes in code, UI text, copy or docs; only outside skills may contain them. | user
