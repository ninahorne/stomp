import type { SearchCopperKnobResult } from '../../shared/types'

const copperKnob = async (
  searchTerm: string,
): Promise<SearchCopperKnobResult> => {
  // TODO: validate search term for length and type of input using zod
  const res = await fetch(
    `/api/search/copper_knob/${encodeURIComponent(searchTerm)}`,
  )
  if (!res.ok) {
    // TODO: read the JSON `{ error }` body the worker's onError handler returns
    // and use that message instead of throwing away the server's explanation
    throw new Error(
      `Error scraping copper knob: ${res.status} ${res.statusText}`,
    )
  }

  const json: unknown = await res.json()
  // TODO: Validate the result. zod?
  return json as SearchCopperKnobResult
}
// TODO: rename to fetchCopperKnobSearch. worker/search/copperKnob.ts is also
// named copperKnob, so the two are indistinguishable at the call site
export default copperKnob
