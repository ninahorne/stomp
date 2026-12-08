# AGENTS.md

A [Hono](https://hono.dev) app on Cloudflare Workers with a D1 (SQLite) database accessed through Drizzle. The Hono app is `src/index.ts` (default export); `cloudflare.config.ts` declares it as the Worker's entrypoint, and Vite (`@cloudflare/vite-plugin`) builds it.

## Run

This project uses **pnpm**. Always use `pnpm` / `pnpm exec` in commands and instructions, never `npm` / `npx`. Node version is pinned in the repo-root `.nvmrc`.

- `pnpm install`
- `pnpm dev` starts `cf dev`. It is for humans; do not start it to check your work.
- `pnpm build` builds (use this to verify the app loads); `pnpm typecheck` regenerates types and runs `tsc`.
- `pnpm run deploy` deploys with the `cf` CLI. Always include `run`: bare `pnpm deploy` is a built-in pnpm command, not this script. Deploys normally happen in CI (`.github/workflows/deploy.yml`) on push to `main`; do not deploy unless the user asks.

## Database (D1 + Drizzle)

- Schema lives in `src/db/schema.ts`. Query with `drizzle(c.env.DB)` from `drizzle-orm/d1`. Drizzle is 1.0: `drizzle()` takes no `schema` option.
- To change the schema: edit `src/db/schema.ts`, run `pnpm generate` (writes `migrations/<timestamp>_<name>/migration.sql`), then `pnpm migrate:local`. Commit the migration files. Never edit a migration that has already been applied remotely; generate a new one.
- `pnpm migrate:remote` applies migrations to the production database. CI runs it before deploying; do not run it unless the user asks.
- Migrations run before the new code is live, so keep them backward compatible with the currently deployed code (add columns/tables first; drop or rename in a later release).
- To inspect local data: `pnpm exec wrangler d1 execute stomp --local --persist-to .cloudflare/state --command "<SQL>"`. The `--persist-to .cloudflare/state` flag is required so wrangler uses the same local database as `cf dev`.

## Cloudflare

- The app is built, run and deployed with the `cf` CLI. `cf` is in beta: run `pnpm exec cf --help` first; find commands with `pnpm exec cf cli search "<task>"`.
- `wrangler.jsonc` exists **only** for D1 migrations (`cf` has no migrations command). Keep its D1 entry (binding `DB`, `database_id`, `migrations_dir`, `migrations_pattern`) in sync with `cloudflare.config.ts`. Do not use wrangler for dev, build or deploy.
- Bindings (KV, D1, R2, vars) are declared in `cloudflare.config.ts` with the `bindings` helpers from `cf/config`. After changing it, run `pnpm typecheck` (it regenerates `.cloudflare/types`) and use the generated `Env` type: `new Hono<{ Bindings: Env }>()`. Never write the bindings type by hand.
- `bindings` is imported from `cf/config`: `bindings.kv()`, `bindings.d1()`, `bindings.r2()`, `bindings.text('value')`. Do not create Cloudflare resources (KV, D1, R2) or set IDs unless the user asks.
- A secret (a password, a signing key) is `bindings.secret()`. Put its local value in `.dev.vars` as `NAME=value`; the file is gitignored.
- Hono CLI runs the app through Vite, so `c.env` has the real local bindings automatically.

## Hono CLI

Run `pnpm exec hono --help` first, and use the CLI instead of a dev server.

## Docs

Fetch https://hono.dev/llms.txt to find the page, then fetch it with the `Accept: text/markdown` header, for example `curl -H "Accept: text/markdown" https://hono.dev/docs/guides/best-practices`.

For Cloudflare (bindings, the `cf` CLI, Workers APIs), start from https://developers.cloudflare.com/llms.txt; its pages also serve markdown with `Accept: text/markdown`.
