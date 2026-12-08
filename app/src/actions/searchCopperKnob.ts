import type { SearchCopperKnobResult } from '../../shared/types'

const searchCopperKnob = async (
  searchTerm: string,
): Promise<SearchCopperKnobResult> => {
  try {
    const res = await fetch(
      `/api/search/copper_knob/${encodeURIComponent(searchTerm)}`,
    )
    if (!res.ok) {
      throw new Error(
        `Error scraping copper knob: ${res.status} ${res.statusText}`,
      )
    }

    const json: unknown = await res.json()
    // TODO: Validate the result
    return json as SearchCopperKnobResult
  } catch (err) {
    console.error('searchCopperKnob failed:', err)
    throw err
  }
}
export default searchCopperKnob
