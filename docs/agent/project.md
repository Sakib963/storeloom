# Project state

status: ready
active_shop_config: packages/config/shops/celora.ts

## Onboarding (run only while status is new)
Run these steps once, then set `status: ready`. Edit only the two lines above; leave the rest
of this file unchanged.

1. Check the tools: Node.js (the version in `package.json` engines) and pnpm (the version in
   `packageManager`). If either is missing or wrong, tell the user how to install it. Do not
   install it yourself.
2. Check that `active_shop_config` points to a file that exists. If it does not exist yet, keep
   the path; it is created with the first config work.
3. Env setup, in text only: show the user which variables in `.env.example` each app needs and
   how to create their own `.env` and `.env.local` files. Never open or write those files.
4. Point the user to `docs/decisions.md` and `docs/handoff.md`.
5. Set `status: ready` and say onboarding is done.
