import type { Meta, StoryObj } from '@storybook/react-vite'
import LoadingSpinner from './LoadingSpinner.tsx'

const meta = {
  title: 'shared/LoadingSpinner',
  component: LoadingSpinner,
  tags: ['autodocs'],
} satisfies Meta<typeof LoadingSpinner>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
