import { createFactory } from 'hono/factory'
import type { DrizzleD1Database } from 'drizzle-orm/d1'

export type AppEnv = {
  Bindings: Env
  Variables: { db: DrizzleD1Database }
}

export const factory = createFactory<AppEnv>()
