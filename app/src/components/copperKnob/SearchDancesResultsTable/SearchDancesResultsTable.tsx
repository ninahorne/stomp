import type { SearchCopperKnobResult } from '#/queries/copperKnob.ts'
import { PlusIcon } from '@heroicons/react/24/solid'
import { Button, Table } from '@heroui/react'

type SearchDancesResultsTableProps = {
  dances: SearchCopperKnobResult
}

const SearchDancesResultsTable = ({
  dances,
}: SearchDancesResultsTableProps) => {
  if (!dances.length) return null
  {
    /* TODO: add song and level to this table
      TODO: make whole row clickable
      TODO: link should be an icon button
    */
  }
  return (
    <Table>
      <Table.ScrollContainer>
        <Table.Content
          aria-label="Coppper Knob Search Results"
          className="min-w-150"
        >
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
                  {/* TODO: turn into an icon button */}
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
                  {/* TODO: hook up to action */}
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
  )
}

export default SearchDancesResultsTable
