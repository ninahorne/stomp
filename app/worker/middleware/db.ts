import { drizzle } from 'drizzle-orm/d1'
import { factory } from '../factory'

export const dbMiddleware = factory.defineMiddleware(async (c, next) => {
  c.set('db', drizzle(c.env.DB))
  await next()
})
