import { Hono } from 'hono'
import { dbMiddleware } from '../middleware/db'
import { dances, songs } from '../db/schema'
import type { CopperKnobDance } from '#shared/copperKnob.ts'
import { and, eq } from 'drizzle-orm'
import musicbrains from '../search/musicbrainz'

type AddDanceBody = {
  dance: CopperKnobDance
}

const addDance = new Hono<{ Bindings: Env }>()
  .use(dbMiddleware)
  .post('/dances/add', async (c) => {
    const db = c.get('db')
    const { dance } = await c.req.json<AddDanceBody>()

    const existingDance = await db
      .select()
      .from(dances)
      .where(eq(dances.title, dance.title))
      .get()

    if (existingDance) {
      return c.json({ error: 'Dance already exists' }, 409)
    }

    let song

    if (!dance.song || !dance.artist) {
      return c.json({ error: 'Dance is missing song info' }, 400)
    }

    song = await db
      .select()
      .from(songs)
      .where(and(eq(songs.title, dance.song), eq(songs.artist, dance.artist)))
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

    return c.json(await db.select().from(dances).all(), 200)
  })

export default addDance
