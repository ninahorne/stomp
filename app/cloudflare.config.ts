import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'stomp',
    compatibilityDate: '2024-12-07',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: 'worker/index.ts',
    // The React app (built from src/) is served as static files.
    // Unknown paths fall back to index.html so TanStack Router can handle them;
    // only /api/* runs the Hono code in worker/index.ts.
    assets: {
      notFoundHandling: 'single-page-application',
      runWorkerFirst: ['/api/*'],
    },
    env: {
      DB: bindings.d1({
        name: 'stomp',
        id: '6190a1a6-06c4-4806-b0d8-a302c6fc03e6',
      }),
      SEARCH_CACHE: bindings.kv({
        id: 'dcf3764dbe2743faa805b82bdea57ea2',
      }),
    },
  },
})
