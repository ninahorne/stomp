import RouteErrorComponent from '#/components/shared/RouteErrorComponent/RouteErrorComponent.tsx'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dances')({
  component: RouteComponent,
  errorComponent: RouteErrorComponent,
})

function RouteComponent() {
  return <div>Hello "/dances"!</div>
}
