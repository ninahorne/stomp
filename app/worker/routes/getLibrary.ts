import { Hono } from 'hono'
import { dbMiddleware } from '../middleware/db'
import { dances } from '../db/schema'

const getLibrary = new Hono<{ Bindings: Env }>()
  .use(dbMiddleware)
  .get('/library', async (c) => {
    const db = c.get('db')
    return c.json(await db.select().from(dances).all(), 200)
  })

export default getLibrary
