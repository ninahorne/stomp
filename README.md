# stomp

A web app for a dance library. The React frontend and its API ship together as a single [Cloudflare Worker](https://developers.cloudflare.com/workers/), with a [D1](https://developers.cloudflare.com/d1/) (SQLite) database.

**Live:** https://stomp.ninahorne.workers.dev

## How it fits together

Everything lives in `app/`, which is one [Vite](https://vite.dev) project with two halves:

| Folder | What it is | Built with |
|---|---|---|
| `app/src/` | The React app (what you see in the browser) | [TanStack Router](https://tanstack.com/router), [TanStack Query](https://tanstack.com/query), [HeroUI](https://heroui.com), [Tailwind CSS](https://tailwindcss.com) |
| `app/worker/` | The API, served under `/api` | [Hono](https://hono.dev), [Drizzle](https://orm.drizzle.team) |
| `app/migrations/` | The history of database schema changes | Drizzle Kit (generates them), Wrangler (applies them) |

When a request comes in, paths starting with `/api/` run the Hono code in `worker/`. Every other path serves the React app. The frontend and API share an origin, so the frontend calls `fetch("/api/...")` with no CORS setup and no API URL to configure.

## Prerequisites

- **Node.js 22.23 or newer.** The exact version is in [`.nvmrc`](.nvmrc). With [nvm](https://github.com/nvm-sh/nvm): `nvm install && nvm use`.
- **pnpm 10.** Enable it with `corepack enable`. Corepack ships with Node, and it uses the version pinned in `app/package.json`.

You do **not** need a Cloudflare account to run the app locally. The database and the Workers runtime both run on your machine.

## Getting started

```bash
git clone <this repo>
cd stomp
nvm use                 # switch to the pinned Node version
corepack enable         # use the pinned pnpm version

cd app
pnpm install
pnpm typecheck          # also generates the Cloudflare types (the `Env` type) the API code needs
pnpm migrate:local      # creates the local database and its tables
pnpm dev
```

Open the URL `pnpm dev` prints (usually http://localhost:5173). One server runs both the app and the API, and both reload when you save.

The local database starts empty. To add some data:

```bash
pnpm exec wrangler d1 execute stomp --local --persist-to .cloudflare/state \
  --command "INSERT INTO dances (name) VALUES ('Waltz'), ('Cha Cha')"
```

Then check http://localhost:5173/api/library.

> **Why `--persist-to .cloudflare/state`?** The dev server keeps its local database in `.cloudflare/state/`. Wrangler defaults to a different folder, so without this flag your queries would go to a separate, empty database.

## Commands

Run these from `app/`.

| Command | What it does |
|---|---|
| `pnpm dev` | Start the app and API locally |
| `pnpm build` | Build both halves for production |
| `pnpm typecheck` | Regenerate Cloudflare types and type-check everything |
| `pnpm lint` | Lint with ESLint |
| `pnpm format` | Format with Prettier and auto-fix lint issues |
| `pnpm generate` | Write a new migration after you change the database schema |
| `pnpm migrate:local` | Apply migrations to your local database |
| `pnpm migrate:remote` | Apply migrations to the **production** database (CI does this) |
| `pnpm run deploy` | Deploy to Cloudflare (CI does this). Note the `run`: plain `pnpm deploy` is a different, built-in pnpm command |

## Common tasks

### Add a page

Create a file in `app/src/routes/`. The file name becomes the URL:

- `routes/index.tsx` → `/`
- `routes/about.tsx` → `/about`
- `routes/dances/$id.tsx` → `/dances/123`

The route tree (`src/routeTree.gen.ts`) regenerates automatically while `pnpm dev` is running. Don't edit it by hand. `routes/__root.tsx` wraps every page, so shared layout like a header goes there.

### Add an API endpoint

Add a route in `app/worker/index.ts`. Everything there is already under `/api`:

```ts
import { eq } from "drizzle-orm";

app.get("/dances/:id", async (c) => {
  const db = drizzle(c.env.DB);
  const id = Number(c.req.param("id"));
  const [dance] = await db.select().from(dances).where(eq(dances.id, id));
  return dance ? c.json(dance) : c.notFound();
});
```

This serves `GET /api/dances/:id`. Call it from the frontend with `fetch("/api/dances/1")`, usually inside a TanStack Query `useQuery`.

### Change the database schema

1. Edit `app/worker/db/schema.ts`.
2. Run `pnpm generate`. This writes a new SQL file in `app/migrations/`.
3. Run `pnpm migrate:local` to apply it to your local database.
4. Commit the new migration together with your code.

Migrations reach production automatically when your change merges (see below). They run a few seconds **before** the new code goes live, so each one has to work with the code that's already deployed:

- **Adding** tables or columns is always safe.
- To **rename or remove** a column, use two merges: first stop using it in code, then remove it.

Never edit a migration that has already been merged; write a new one instead.

### Change the theme

Colors, corner radius and font are CSS variables in `app/src/styles.css` (a [HeroUI theme](https://heroui.com/docs/react/getting-started/theming)). Dark mode applies when `<html>` has the `dark` class.

## Environment variables and secrets

There's no `.env` file to set up for local development.

- **Frontend:** anything named `VITE_*` is compiled into the public JavaScript, so anyone visiting the site can read it. Never put secrets there.
- **API secrets** (for example, a key for a third-party service): declare them in `app/cloudflare.config.ts` with `bindings.secret()`, and put the local value in `app/.dev.vars` (`NAME=value`). That file is gitignored. In production, set the value as a Worker secret in Cloudflare.

## Deployment

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which does:

1. typecheck → lint → build. If any of these fail, it stops before touching anything.
2. `pnpm migrate:remote`: applies new migrations to the production database.
3. `pnpm run deploy`: uploads the new Worker.

The workflow needs two repository secrets (Settings → Secrets and variables → Actions):

| Secret | Value |
|---|---|
| `CLOUDFLARE_API_TOKEN` | A Cloudflare API token with **Workers Scripts: Edit**, **D1: Edit**, **Account Settings: Read**, **User Details: Read** and **Memberships: Read**, limited to the stomp account |
| `CLOUDFLARE_ACCOUNT_ID` | The Cloudflare account ID: 32 characters, no dashes. Not the database ID |

To deploy by hand instead (needs access to the Cloudflare account):

```bash
cd app
pnpm exec cf auth login
pnpm migrate:remote
pnpm run deploy
```

## Troubleshooting

- **`Unknown file extension ".ts"`** when running `pnpm dev`, `build` or `typecheck`: your Node is too old. Run `nvm use` (needs 22.23+), and open a new terminal if it still shows the old version.
- **`no such table: dances`**: the local database hasn't been migrated. Run `pnpm migrate:local`.
- **`Env` is underlined red in the editor:** run `pnpm typecheck` to generate the Cloudflare types, then restart the TypeScript server (VS Code: `Cmd+Shift+P` → "TypeScript: Restart TS Server").
- **The deploy fails with `code: 7403`:** the API token is missing a permission (usually D1), or `CLOUDFLARE_ACCOUNT_ID` is wrong. See [Deployment](#deployment).

## Tooling notes

- The app is built, run and deployed with Cloudflare's `cf` CLI (which runs Vite under the hood). `app/wrangler.jsonc` exists only because `cf` doesn't have database migration commands yet; keep its database settings in sync with `app/cloudflare.config.ts`.
- `app/AGENTS.md` has project conventions for AI coding assistants.
