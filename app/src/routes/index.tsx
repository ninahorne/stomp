import SearchDancesResultsTable from '#/components/copperKnob/SearchDancesResultsTable/SearchDancesResultsTable.tsx'
import RouteErrorComponent from '#/components/shared/RouteErrorComponent/RouteErrorComponent.tsx'
import { searchCopperKnobQueryOptions } from '#/queries/copperKnob.ts'
import {
  Surface,
  SearchField,
  Label,
  Alert,
  ProgressCircle,
} from '@heroui/react'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

// TODO: and test it!
// TODO: make a11y
// TODO add storybook
export const Route = createFileRoute('/')({
  component: Home,
  errorComponent: RouteErrorComponent,
})

function Home() {
  const [searchTerm, setSearchTerm] = useState('')
  const {
    data: dances,
    error,
    isLoading,
    isFetching,
    isSuccess,
  } = useQuery(searchCopperKnobQueryOptions(searchTerm))

  const shouldShowSearchResults = dances && dances.length > 0 && !isFetching
  return (
    <div className="p-8 flex flex-col gap-8">
      <h1 className="text-4xl font-bold">Add Dances From Copper Knob</h1>

      <SearchField
        name="search"
        value={searchTerm}
        onChange={(value) => setSearchTerm(value)}
      >
        <Label>Search</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input className="w-70" placeholder="Search..." />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>

      {(isLoading || isFetching) && (
        <div className="max-w-150 mx-auto py-16">
          <ProgressCircle aria-label="Loading" isIndeterminate>
            <ProgressCircle.Track>
              <ProgressCircle.TrackCircle />
              <ProgressCircle.FillCircle />
            </ProgressCircle.Track>
          </ProgressCircle>
        </div>
      )}

      {error && (
        <div className="max-w-150 mx-auto py-16">
          <Alert status="danger">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Unable to connect to Copper Knob</Alert.Title>
              <Alert.Description>
                We cannot search Copper Knob right now. Please wait a few
                minutes, refresh the page, and try again.
              </Alert.Description>
            </Alert.Content>
          </Alert>
        </div>
      )}

      {!dances && !error && !isLoading && !isFetching && (
        <Surface
          className="flex flex-col gap-3 rounded-3xl p-6"
          variant="default"
        >
          <h3 className="text-base font-semibold text-foreground">
            Search Copper Knob
          </h3>
          <p className="text-sm text-muted">
            Type into the search input to add dances from Copper Knob.
          </p>
        </Surface>
      )}
      {Boolean(!dances?.length) && isSuccess && !isFetching && (
        <Alert status="danger">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>No dances match your search term.</Alert.Title>
          </Alert.Content>
        </Alert>
      )}

      {shouldShowSearchResults && <SearchDancesResultsTable dances={dances} />}
    </div>
  )
}
