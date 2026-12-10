import type { Meta, StoryObj } from '@storybook/react-vite'
import SearchDancesResultsTable from './SearchDancesResultsTable.tsx'

const dances = [
  {
    title: 'Cowboy Hustle',
    choreographer: 'Rachael McEnaney-White',
    country: 'UK',
    date: 'May 2023',
    url: 'https://www.copperknob.co.uk/stepsheets/1',
  },
  {
    title: 'Boot Scootin Boogie',
    choreographer: 'Bill Bader',
    country: 'CA',
    date: 'January 2019',
    url: 'https://www.copperknob.co.uk/stepsheets/2',
  },
]

const meta = {
  title: 'copperKnob/SearchDancesResultsTable',
  component: SearchDancesResultsTable,
  tags: ['autodocs'],
} satisfies Meta<typeof SearchDancesResultsTable>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { dances },
}

export const Empty: Story = {
  args: { dances: [] },
}
