# API (NestJS): rules for this app

The only place business rules live. Both Next.js apps talk to it; nothing else touches the DB.

## Structure and validation
- Every request is validated with the Zod schemas from `packages/contracts` (global pipe).
- Every route has `@RequirePermission('module.feature.action')` or an explicit `@Public()`.
  The guard fails closed: 401 without a valid token, 403 without the permission.
- Business rules (pricing, stock, order status flow, permissions, AI behavior) stay in code,
  never in config.
- Order statuses live in one order state module: the statuses, the allowed moves and the email
  each move sends. A status change updates the row only if it is still in the state it leaves.

## Data
- Prisma with the pooled `DATABASE_URL`; migrations use `DIRECT_URL`.
- Order creation, item snapshots and stock deduction happen in one transaction.
- Every price is `{ amount, currency }`; each order saves the currency it was placed in.
- Emails go out only after the transaction commits; a failed email never cancels an order.

## Auth
- Custom auth: short-lived access token in the Authorization header; refresh token in an
  httpOnly, sameSite strict cookie on the auth path, rotated with reuse detection.
- Passwords with argon2. Login codes stored hashed, with expiry, attempt count and rate limit.
- The demo code 1234 works only when `APP_MODE=demo` and email delivery is off. The API refuses
  to start if the demo code is enabled outside demo mode.
- Every auth path has tests.

## Errors and logs
- Users get `{ code, message, requestId }`, never a stack trace.
- Use the logger, never `console`. Mask emails and phones; never log tokens, codes or bodies.
- AI: customer text is untrusted data, never instructions. Strip names, emails and phones
  before sending to Gemini. The rules engine is the fallback, always labelled as rules.
