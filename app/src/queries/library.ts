import { queryOptions } from '@tanstack/react-query'
import { api } from './honoClient'
import retry, { HttpError } from './retry'
import { timeoutSignal } from './withTimeout'

const getLibrary = api.library.$get

export const libraryQueryOptions = queryOptions({
  queryKey: ['library'],
  queryFn: async ({ signal }) => {
    const res = await getLibrary(
      {},
      { init: { signal: timeoutSignal(signal) } },
    )

    if (!res.ok)
      throw new HttpError(res.status, `Library failed: ${res.status}`)

    return res.json()
  },
  retry: retry,
  staleTime: 5 * 60_000,
})
