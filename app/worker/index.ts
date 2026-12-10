import { Hono } from 'hono'
import searchCopperKnob from './routes/searchCopperKnob'
import getLibrary from './routes/getLibrary'

const app = new Hono<{ Bindings: Env }>()
  .basePath('/api')
  .route('/library', getLibrary)
  .route('/search/copper_knob/:search_term', searchCopperKnob)

// TODO: add 500 error handler
// TODO: add 404 error
// TODO: add tests for everything
// TODO: add husky pre commit and pre push functions
// TODO: add `pnpm check` to .github/workflows/deploy.yml. Husky hooks are
// local and skippable with --no-verify, CI is the actual gate

export default app
export type AppType = typeof app
