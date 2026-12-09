import * as z from 'zod'
import { queryOptions } from '@tanstack/react-query'
import { api } from './honoClient'
import type { InferResponseType } from 'hono'
import { timeoutSignal } from './withTimeout'

const MIN_LENGTH = 3
const MAX_LENGTH = 500

const SearchCopperKnobSearchTerm = z.string().min(MIN_LENGTH).max(MAX_LENGTH)

const search = api.search.copper_knob[':search_term'].$get

export type SearchCopperKnobResult = InferResponseType<typeof search, 200>

const fetchSearchCopperKnob = async (
  searchTerm: string,
  signal: AbortSignal,
): Promise<SearchCopperKnobResult> => {
  SearchCopperKnobSearchTerm.parse(searchTerm)
  const res = await search(
    {
      param: { search_term: encodeURIComponent(searchTerm) },
    },
    { init: { signal } },
  )
  return res.json()
}

const searchCopperKnobQueryOptions = (searchTerm: string) =>
  queryOptions({
    queryKey: ['copper-knob', 'search', searchTerm],
    queryFn: async ({ signal }) => {
      return fetchSearchCopperKnob(searchTerm, timeoutSignal(signal))
    },
    enabled: !!searchTerm,
  })

export { searchCopperKnobQueryOptions }
