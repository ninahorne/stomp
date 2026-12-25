import * as z from 'zod'
import { SEARCH_TERM_MAX_LENGTH, SEARCH_TERM_MIN_LENGTH } from './consts'

export const MusicBrainsSearchResponse = z.object({
  recordings: z.array(
    z.object({
      id: z.string(),
      score: z.int(),
    }),
  ),
})

export type MusicBrainsSearchResponse = z.infer<
  typeof MusicBrainsSearchResponse
>

const SearchMusicbrainsArtistTerm = z
  .string()
  .trim()
  .min(SEARCH_TERM_MIN_LENGTH)
  .max(SEARCH_TERM_MAX_LENGTH)

const SearchMusicbrainsSongNameTerm = z
  .string()
  .trim()
  .min(SEARCH_TERM_MIN_LENGTH)
  .max(SEARCH_TERM_MAX_LENGTH)

const SearchMusicbrainzParams = z.object({
  artist: SearchMusicbrainsArtistTerm,
  songName: SearchMusicbrainsSongNameTerm,
})

export { SearchMusicbrainzParams }
