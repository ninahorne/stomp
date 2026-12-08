# stomp

A React app and its API, deployed together as one Cloudflare Worker.

- `src/`: the React app: [TanStack Router](https://tanstack.com/router) (file-based routes), TanStack Query, [HeroUI](https://heroui.com), Tailwind CSS v4.
- `worker/`: the API: [Hono](https://hono.dev) routes under `/api`, with a D1 (SQLite) database via [Drizzle](https://orm.drizzle.team).
- `migrations/`: database migration history.

In production, `/api/*` runs the Hono code and every other path serves the React app. The frontend calls the API with relative URLs like `fetch("/api/library")`, so there's no CORS or API-URL config.

## Commands

```bash
pnpm install
pnpm dev               # app + API on one local server
pnpm build             # build both halves
pnpm typecheck
pnpm lint

pnpm generate          # after editing worker/db/schema.ts: write a new migration
pnpm migrate:local     # apply migrations to the local database
pnpm migrate:remote    # apply migrations to production (CI does this)
pnpm run deploy        # deploy (CI does this on push to main). Note: `run` is required
```

Look at local data:

```bash
pnpm exec wrangler d1 execute stomp --local --persist-to .cloudflare/state --command "SELECT * FROM dances"
```

## Routing (frontend)

Routes are files in `src/routes/` (`index.tsx` → `/`, `about.tsx` → `/about`). `src/routes/__root.tsx` wraps every page. `src/routeTree.gen.ts` is generated; don't edit it.

## Styling

`src/styles.css` imports Tailwind, `@heroui/styles`, then the custom HeroUI theme (colors, radius, Figtree font). Dark mode applies when `<html>` has the `dark` class or `data-theme="dark"`.

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`: typecheck → lint → build → migrate the production database → deploy. It needs the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets.
