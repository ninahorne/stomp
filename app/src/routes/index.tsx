import RouteErrorComponent from '#/components/shared/RouteErrorComponent/RouteErrorComponent.tsx'
import { createFileRoute } from '@tanstack/react-router'

// TODO: and test it!
// TODO: make a11y
// TODO add storybook
export const Route = createFileRoute('/')({
  component: Home,
  errorComponent: RouteErrorComponent,
})

function Home() {
  return <></>
}
