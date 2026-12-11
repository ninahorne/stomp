import * as z from 'zod'
import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import { api } from './honoClient'
import type { InferResponseType } from 'hono'
import { timeoutSignal } from './withTimeout'
import { SearchMusicbrainzParams } from '#shared/musicbrainz.ts'
import { SEARCH_TERM_MIN_LENGTH } from '#shared/consts.ts'
import retry, { HttpError } from './retry'

const search = api.search.musicbrainz[':artist'][':songName'].$get

export type SearchMusicbrainzResult = InferResponseType<typeof search, 200>

const fetchSearchMusicbrainz = async (
  artistQuery: string,
  songNameQuery: string,
  signal: AbortSignal,
): Promise<SearchMusicbrainzResult> => {
  const { artist, songName } = SearchMusicbrainzParams.parse({
    artist: artistQuery,
    songName: songNameQuery,
  })
  const res = await search(
    {
      param: {
        artist: encodeURIComponent(artist),
        songName: encodeURIComponent(songName),
      },
    },
    { init: { signal } },
  )

  if (!res.ok) throw new HttpError(res.status, `Search failed: ${res.status}`)

  return res.json()
}

const searchMusicbrainzQueryOptions = (artist: string, songName: string) =>
  queryOptions({
    queryKey: ['musicbrainz', 'search', artist, songName],
    queryFn: async ({ signal }) => {
      return fetchSearchMusicbrainz(artist, songName, timeoutSignal(signal))
    },
    enabled:
      artist.trim().length >= SEARCH_TERM_MIN_LENGTH ||
      songName.trim().length >= SEARCH_TERM_MIN_LENGTH,
    retry: retry,
    staleTime: 5 * 60_000,
    placeholderData: keepPreviousData,
  })

export { searchMusicbrainzQueryOptions }
