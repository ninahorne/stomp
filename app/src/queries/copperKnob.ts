import * as z from 'zod'
import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import { api } from './honoClient'
import type { InferResponseType } from 'hono'
import { timeoutSignal } from './withTimeout'

const MIN_LENGTH = 3
const MAX_LENGTH = 500
const MAX_RETRIES = 3

const SearchCopperKnobSearchTerm = z.string().min(MIN_LENGTH).max(MAX_LENGTH)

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
  SearchCopperKnobSearchTerm.parse(searchTerm)
  const res = await search(
    {
      param: { search_term: encodeURIComponent(searchTerm) },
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
    enabled: searchTerm.length >= MIN_LENGTH,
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
