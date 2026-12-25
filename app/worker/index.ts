import { Hono } from 'hono'
import searchCopperKnob from './routes/searchCopperKnob'
import dancesRoute from './routes/dances'
import searchMusicbrains from './routes/searchMusicbrains'

const app = new Hono<{ Bindings: Env }>()
  .basePath('/api')
  .route('/dances', dancesRoute)
  .route('/', searchCopperKnob)
  .route('/', searchMusicbrains)

// TODO: add 500 error handler
// TODO: add 404 error
// TODO: add tests for everything
// TODO: add husky pre commit and pre push functions
// TODO: add `pnpm check` to .github/workflows/deploy.yml. Husky hooks are
// local and skippable with --no-verify, CI is the actual gate

export default app
export type AppType = typeof app
