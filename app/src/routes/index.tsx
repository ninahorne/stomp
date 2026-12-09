import SearchDancesInitialMessage from '#/components/copperKnob/SearchDancesInitialMessage/SearchDancesInitialMessage.tsx'
import SearchDancesResultsTable from '#/components/copperKnob/SearchDancesResultsTable/SearchDancesResultsTable.tsx'
import ErrorAlert from '#/components/shared/ErrorAlert/ErrorAlert.tsx'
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
  const shouldShowErrorMessage =
    Boolean(!dances?.length) && isSuccess && !isFetching

  const shouldShowInitialMessage =
    !dances && !error && !isLoading && !isFetching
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
          <ErrorAlert
            titleText="Unable to connect to Copper Knob"
            description=" We cannot search Copper Knob right now. Please wait a few
          minutes, refresh the page, and try again."
          />
        </div>
      )}

      {shouldShowInitialMessage && <SearchDancesInitialMessage />}

      {shouldShowErrorMessage && (
        <ErrorAlert titleText="No dances match your search term." />
      )}

      {shouldShowSearchResults && <SearchDancesResultsTable dances={dances} />}
    </div>
  )
}
