import type { Meta, StoryObj } from '@storybook/react-vite'
import ErrorAlert from './ErrorAlert.tsx'

const meta = {
  title: 'shared/ErrorAlert',
  component: ErrorAlert,
  tags: ['autodocs'],
} satisfies Meta<typeof ErrorAlert>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    titleText: 'Something went wrong.',
    description: 'We could not load dances from Copper Knob. Please try again.',
  },
}

export const TitleOnly: Story = {
  args: {
    titleText: 'Something went wrong.',
  },
}
