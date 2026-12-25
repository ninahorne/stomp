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

      songId = song.id
    }

    await db.insert(dances).values({
      title: dance.title,
      choreographer: dance.choreographer,
      level: dance.level,
      url: dance.url,
      songId,
    })

    return c.json(await db.select().from(dances).all(), 200)
  })

export default addDance
