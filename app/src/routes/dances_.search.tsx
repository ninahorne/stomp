import SearchCopperKnobPage from '#/components/copperKnob/SearchCopperKnobPage/SearchCopperKnobPage.tsx';
import RouteErrorComponent from '#/components/shared/RouteErrorComponent/RouteErrorComponent.tsx'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dances_/search')({
  component: SearchCopperKnobPage,
  errorComponent: RouteErrorComponent,
})

