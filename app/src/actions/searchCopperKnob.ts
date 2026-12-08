const searchCopperKnob = async (searchTerm: string) => {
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
    return json
  } catch (err) {
    console.error('searchCopperKnob failed:', err)
    throw err
  }
}
export default searchCopperKnob
