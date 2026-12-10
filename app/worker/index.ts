import { Hono } from 'hono'
import { drizzle } from 'drizzle-orm/d1'
import { dances } from './db/schema'
import copperKnob from './search/copperKnob.ts'

// Every route here lives under /api. All other paths are served
// from the React app's static files (see cloudflare.config.ts).
// TODO: split these up and import with app.route
const app = new Hono<{ Bindings: Env }>()
  .basePath('/api')
  .get('/library', async (c) => {
    // TODO: move this to middleware
    const db = drizzle(c.env.DB)
    return c.json(await db.select().from(dances).all(), 200)
  })
  .get('/search/copper_knob/:search_term', async (c) => {
    const { search_term } = c.req.param()
    return c.json(await copperKnob(search_term, c.env.SEARCH_CACHE))
  })

// TODO: add 500 error handler
// TODO: add 404 error
// TODO: validate :search_term on the server (length/emptiness) and 400 on bad
// input. The zod TODO in src/queries is client-side only; the API is public
// TODO: add tests for everything
// TODO: add husky pre commit and pre push functions
// TODO: add `pnpm check` to .github/workflows/deploy.yml. Husky hooks are
// local and skippable with --no-verify, CI is the actual gate
// TODO: move these project-wide TODOs somewhere better than this file

export default app
export type AppType = typeof app
