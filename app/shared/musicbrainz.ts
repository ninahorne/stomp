import * as z from 'zod'
import { SEARCH_TERM_MAX_LENGTH, SEARCH_TERM_MIN_LENGTH } from './consts'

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
