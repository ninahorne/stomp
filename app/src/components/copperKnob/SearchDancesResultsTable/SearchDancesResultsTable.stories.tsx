import type { Meta, StoryObj } from '@storybook/react-vite'
import SearchDancesResultsTable from './SearchDancesResultsTable.tsx'
import testDances from './types.ts'

const meta = {
  title: 'copperKnob/SearchDancesResultsTable',
  component: SearchDancesResultsTable,
  tags: ['autodocs'],
} satisfies Meta<typeof SearchDancesResultsTable>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { dances: testDances },
}

export const Empty: Story = {
  args: { dances: [] },
}
