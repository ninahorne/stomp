import type { Meta, StoryObj } from '@storybook/react-vite'
import SearchCopperKnobPage from './SearchCopperKnobPage.js'

const meta = {
  title: 'shared/SearchCopperKnobPage',
  component: SearchCopperKnobPage,
  tags: ['autodocs'],
} satisfies Meta<typeof SearchCopperKnobPage>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'SearchCopperKnobPage',
  },
}
