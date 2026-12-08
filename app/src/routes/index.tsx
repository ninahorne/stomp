import copperKnob from '#/queries/copperKnob.ts'
import { PlusIcon } from '@heroicons/react/24/solid/esm/index'
import { Button, Table, Surface, SearchField, Label } from '@heroui/react'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

// TODO: add errorcomponent
export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const [searchTerm, setSearchTerm] = useState('')

  // TODO set a timeout on this. maybe a helper hook
  // TODO: query tuning Query tuning — retry (don’t retry 4xx), staleTime, placeholderData: keepPreviousData. Separate from debouncing.
  // TODO: query options colocation when this moves
  const { data: dances } = useQuery({
    queryKey: ['search', 'copper knob', searchTerm],
    queryFn: async () => {
      return copperKnob(searchTerm)
    },
    enabled: !!searchTerm,
  })
  // TODO: show the error state
  // TODO: show is pending and is loading states
  // TODO: distinguish "nothing searched yet" from "search returned 0 dances".
  // Right now both render an empty <ul>, as does a broken scraper selector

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

      {!dances && (
        <Surface
          className="flex min-w-[320px] flex-col gap-3 rounded-3xl p-6"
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
      {dances && (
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
                {dances.map((dance) => {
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
