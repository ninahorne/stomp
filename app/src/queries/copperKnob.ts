import * as z from 'zod'
import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import { api } from './honoClient'
import type { InferResponseType } from 'hono'
import { timeoutSignal } from './withTimeout'
import { SearchCopperKnobParams } from '#shared/copperKnob.ts'
import { SEARCH_TERM_MIN_LENGTH } from '#shared/consts.ts'

const MAX_RETRIES = 3

const search = api.search.copper_knob[':search_term'].$get

export type SearchCopperKnobResult = InferResponseType<typeof search, 200>

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message)
    this.name = 'HttpError'
  }
}

const fetchSearchCopperKnob = async (
  searchTerm: string,
  signal: AbortSignal,
): Promise<SearchCopperKnobResult> => {
  const { search_term } = SearchCopperKnobParams.parse({
    search_term: searchTerm,
  })
  const res = await search(
    {
      param: { search_term: encodeURIComponent(search_term) },
    },
    { init: { signal } },
  )

  if (!res.ok) throw new HttpError(res.status, `Search failed: ${res.status}`)

  return res.json()
}

const searchCopperKnobQueryOptions = (searchTerm: string) =>
  queryOptions({
    queryKey: ['copper-knob', 'search', searchTerm],
    queryFn: async ({ signal }) => {
      return fetchSearchCopperKnob(searchTerm, timeoutSignal(signal))
    },
    enabled: searchTerm.trim().length >= SEARCH_TERM_MIN_LENGTH,
    retry: (failureCount, error) => {
      if (error instanceof z.ZodError) return false
      if (
        error instanceof HttpError &&
        error.status >= 400 &&
        error.status < 500
      )
        return false
      return failureCount < MAX_RETRIES
    },
    staleTime: 5 * 60_000,
    placeholderData: keepPreviousData,
  })

export { searchCopperKnobQueryOptions }
