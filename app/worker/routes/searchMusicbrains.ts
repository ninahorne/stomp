import { zValidator } from '@hono/zod-validator'
import { Hono } from 'hono'
import musicbrains from '../search/musicbrainz'
import { SearchMusicbrainzParams } from '#shared/musicbrainz.ts'

const searchMusicbrains = new Hono<{ Bindings: Env }>().get(
  '/search/musicbrainz/:artist/:songName',
  zValidator('param', SearchMusicbrainzParams, (result, c) => {
    if (!result.success) {
      return c.json({ message: 'Invalid search term' }, 400)
    }
  }),
  async (c) => {
    const { songName, artist } = c.req.valid('param')
    return c.json(await musicbrains(songName, artist, c.env.SEARCH_CACHE))
  },
)
export default searchMusicbrains
