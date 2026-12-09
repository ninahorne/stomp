import { Surface } from '@heroui/react'

const SearchDancesInitialMessage = () => {
  return (
    <Surface className="flex flex-col gap-3 rounded-3xl p-6" variant="default">
      <h3 className="text-base font-semibold text-foreground">
        Search Copper Knob
      </h3>
      <p className="text-sm text-muted">
        Type into the search input to add dances from Copper Knob.
      </p>
    </Surface>
  )
}

export default SearchDancesInitialMessage
