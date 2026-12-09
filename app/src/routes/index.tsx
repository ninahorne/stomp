import { searchCopperKnobQueryOptions } from '#/queries/copperKnob.ts'
import PlusIcon from '@heroicons/react/24/solid/esm/PlusIcon'
import {
  Button,
  Table,
  Surface,
  SearchField,
  Label,
  Alert,
  ProgressCircle,
} from '@heroui/react'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

// TODO: move this to its own new route not on the home route and break up the components to make more sense
// TODO: and test it!
// TODO: make a11y
export const Route = createFileRoute('/')({
  component: Home,
  errorComponent: () => (
    <div className="w-screen h-screen flex flex-col justify-center items-center">
      <Alert className="max-w-150" status="danger">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>
            Oops! Something went wrong rendering this page.{' '}
          </Alert.Title>
          <Alert.Description>
            Please refresh the page and try again.
          </Alert.Description>
        </Alert.Content>
      </Alert>
    </div>
  ),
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
  oops
  return (
    <div className="p-8 flex flex-col gap-8">
      <h1 className="text-4xl font-bold">Add Songs From Copper Knob</h1>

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
      {/* TODO: add song and level to this table
          TODO: make whole row clickable
          TODO: link should be an icon button
        */}
      {Boolean(dances?.length) && !isFetching && (
        <Table>
          <Table.ScrollContainer>
            <Table.Content aria-label="Team members" className="min-w-150">
              <Table.Header>
                <Table.Column isRowHeader>Dance Name</Table.Column>
                <Table.Column>Choreographer</Table.Column>
                <Table.Column>Link</Table.Column>
                <Table.Column>Actions</Table.Column>
              </Table.Header>
              <Table.Body>
                {dances?.map((dance) => {
                  return (
                    <Table.Row key={dance.url}>
                      <Table.Cell>{dance.title}</Table.Cell>
                      <Table.Cell>
                        {dance.choreographer} | {dance.country} | {dance.date}
                      </Table.Cell>
                      <Table.Cell>
                        <a
                          className="underline"
                          target="_blank"
                          rel="noopener noreferrer"
                          href={dance.url}
                        >
                          Cooper Knob
                        </a>
                      </Table.Cell>
                      <Table.Cell>
                        <Button
                          isIconOnly
                          aria-label="Add to library"
                          size="sm"
                          variant="primary"
                        >
                          <PlusIcon />
                        </Button>{' '}
                      </Table.Cell>
                    </Table.Row>
                  )
                })}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      )}
    </div>
  )
}
