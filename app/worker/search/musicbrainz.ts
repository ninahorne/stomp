import type { MusicBrainsSearchResponse } from '#shared/musicbrainz.ts'
import { fetchJsonWithCache } from '../lib/fetchWithCache'

function escapeLucene(s: string) {
  return s.replace(/([+\-&|!(){}[\]^"~*?:\\/])/g, '\\$1')
}

const MUSIC_BRAINZ_BASE_URL = 'https://musicbrainz.org'

const musicbrains = async (
  songName: string,
  artist: string,
  kv: KVNamespace,
): Promise<MusicBrainsSearchResponse> => {
  const cacheKey = `musicbrains:search:${artist}:${songName}`
  const query = `recording:"${escapeLucene(songName)}" AND artist:"${escapeLucene(artist)}"`
  const requestUrl = `${MUSIC_BRAINZ_BASE_URL}/ws/2/recording?query=${encodeURIComponent(query)}&fmt=json&limit=10`
  return fetchJsonWithCache(requestUrl, kv, cacheKey)
}

export default musicbrains
