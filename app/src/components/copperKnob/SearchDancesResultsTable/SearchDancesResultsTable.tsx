import type { SearchCopperKnobResult } from '#/queries/copperKnob.ts'
import { PlusIcon } from '@heroicons/react/24/solid'
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/solid/esm/index'
import { Button, Table, Tooltip } from '@heroui/react'
import { buttonVariants } from '@heroui/styles'

type SearchDancesResultsTableProps = {
  dances: SearchCopperKnobResult
}

const SearchDancesResultsTable = ({
  dances,
}: SearchDancesResultsTableProps) => {
  if (!dances.length) return null
  {
    /*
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
            <Table.Column>Level</Table.Column>
            <Table.Column>Song</Table.Column>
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
                  <Table.Cell>{dance.level}</Table.Cell>
                  <Table.Cell>
                    {dance.song} | {dance.artist}
                  </Table.Cell>
                  <Table.Cell className="flex gap-2">
                    <Tooltip delay={0}>
                      <Tooltip.Trigger>
                        <a
                          href={dance.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open external link to dance"
                          className={buttonVariants({
                            isIconOnly: true,
                            size: 'sm',
                            variant: 'primary',
                          })}
                        >
                          <ArrowTopRightOnSquareIcon />
                        </a>
                      </Tooltip.Trigger>

                      <Tooltip.Content>
                        <p>Open in Copper Knob</p>
                      </Tooltip.Content>
                    </Tooltip>
                    {/* TODO: hook up to action */}
                    <Tooltip delay={0}>
                      <Button
                        isIconOnly
                        aria-label="Add dance to library"
                        size="sm"
                        variant="primary"
                      >
                        <PlusIcon />
                      </Button>{' '}
                      <Tooltip.Content>
                        <p>Add dance to library</p>
                      </Tooltip.Content>
                    </Tooltip>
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
