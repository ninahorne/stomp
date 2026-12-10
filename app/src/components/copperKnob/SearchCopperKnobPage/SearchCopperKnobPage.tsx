import ErrorAlert from '#/components/shared/ErrorAlert/ErrorAlert.tsx'
import LoadingSpinner from '#/components/shared/LoadingSpinner/LoadingSpinner.tsx'
import { searchCopperKnobQueryOptions } from '#/queries/copperKnob.ts'
import { Label, SearchField } from '@heroui/react'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import SearchDancesInitialMessage from '../SearchDancesInitialMessage/SearchDancesInitialMessage'
import SearchDancesResultsTable from '../SearchDancesResultsTable/SearchDancesResultsTable'

const SearchCopperKnobPage = () => {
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

  const shouldShowLoadingSpinner = isLoading || isFetching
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

      {shouldShowLoadingSpinner && <LoadingSpinner />}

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

export default SearchCopperKnobPage
