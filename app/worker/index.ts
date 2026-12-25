import { Hono } from 'hono'
import searchCopperKnob from './routes/searchCopperKnob'
import getLibrary from './routes/getLibrary'
import searchMusicbrains from './routes/searchMusicbrains'
import addDance from './routes/addDance'
import removeDance from './routes/removeDance'

const app = new Hono<{ Bindings: Env }>()
  .basePath('/api')
  .route('/', getLibrary)
  .route('/', searchCopperKnob)
  .route('/', searchMusicbrains)
  .route('/', addDance)
  .route('/', removeDance)

// TODO: add 500 error handler
// TODO: add 404 error
// TODO: add tests for everything
// TODO: add husky pre commit and pre push functions
// TODO: add `pnpm check` to .github/workflows/deploy.yml. Husky hooks are
// local and skippable with --no-verify, CI is the actual gate

export default app
export type AppType = typeof app
