import { zValidator } from '@hono/zod-validator'
import { eq } from 'drizzle-orm'
import { Hono } from 'hono'
import * as z from 'zod'
import { dances } from '../db/schema'
import { dbMiddleware } from '../middleware/db'

const RemoveDanceParams = z.object({ id: z.coerce.number().int().positive() })

const removeDance = new Hono<{ Bindings: Env }>().use(dbMiddleware).delete(
  '/dances/:id',
  zValidator('param', RemoveDanceParams, (result, c) => {
    if (!result.success) {
      return c.json({ message: 'Invalid dance id' }, 400)
    }
  }),
  async (c) => {
    const { id } = c.req.valid('param')
    // Already-removed dances also return 204, so repeat requests are harmless
    await c.get('db').delete(dances).where(eq(dances.id, id))
    return c.body(null, 204)
  },
)

export default removeDance
