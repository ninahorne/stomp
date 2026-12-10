import { Hono } from 'hono'
import searchCopperKnob from './routes/searchCopperKnob'
import getLibrary from './routes/getLibrary'

const app = new Hono<{ Bindings: Env }>()
  .basePath('/api')
  .route('/library', getLibrary)
  .route('/search/copper_knob/:search_term', searchCopperKnob)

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
