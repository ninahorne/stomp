import type { Meta, StoryObj } from '@storybook/react-vite'
import SearchDancesInitialMessage from './SearchDancesInitialMessage.tsx'

const meta = {
  title: 'copperKnob/SearchDancesInitialMessage',
  component: SearchDancesInitialMessage,
  tags: ['autodocs'],
} satisfies Meta<typeof SearchDancesInitialMessage>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
