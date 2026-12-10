import type { Meta, StoryObj } from '@storybook/react-vite'
import RouteErrorComponent from './RouteErrorComponent.tsx'

const meta = {
  title: 'shared/RouteErrorComponent',
  component: RouteErrorComponent,
  tags: ['autodocs'],
  // The component fills the viewport, so give it the whole canvas.
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof RouteErrorComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
