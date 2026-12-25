import { CopperKnobDance } from '#shared/copperKnob.ts'
import { zValidator } from '@hono/zod-validator'
import { and, eq } from 'drizzle-orm'
import { Hono } from 'hono'
import * as z from 'zod'
import { dances, songs } from '../db/schema'
import { dbMiddleware } from '../middleware/db'
import musicbrains from '../search/musicbrainz'

const DanceParams = z.object({ id: z.coerce.number().int().positive() })

const dancesRoute = new Hono<{ Bindings: Env }>()
  .use(dbMiddleware)
  .get('/', async (c) => {
    const db = c.get('db')
    return c.json(await db.select().from(dances).all())
  })
  .post(
    '/',
    zValidator('json', CopperKnobDance, (result, c) => {
      if (!result.success) {
        return c.json({ message: 'Invalid dance' }, 400)
      }
    }),
    async (c) => {
      const db = c.get('db')
      const dance = c.req.valid('json')

      const existingDance = await db
        .select()
        .from(dances)
        .where(eq(dances.url, dance.url))
        .get()

      if (existingDance) {
        return c.json({ error: 'Dance already exists' }, 409)
      }

      // CopperKnob doesn't always list a song and artist, so the link is optional
      let songId: number | null = null

      if (dance.song && dance.artist) {
        let song = await db
          .select()
          .from(songs)
          .where(
            and(eq(songs.title, dance.song), eq(songs.artist, dance.artist)),
          )
          .get()

        if (!song) {
          const musicbrainzSong = await musicbrains(
            dance.song,
            dance.artist,
            c.env.SEARCH_CACHE,
          )

          song = await db
            .insert(songs)
            .values({
              title: dance.song,
              artist: dance.artist,
              musicBrainsId: musicbrainzSong.recordings[0].id,
            })
            .returning()
            .get()
        }

        songId = song.id
      }

      const newDance = await db
        .insert(dances)
        .values({
          title: dance.title,
          choreographer: dance.choreographer,
          level: dance.level,
          url: dance.url,
          songId,
        })
        .returning()
        .get()

      return c.json(newDance, 201)
    },
  )
  .delete(
    '/:id',
    zValidator('param', DanceParams, (result, c) => {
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

export default dancesRoute
