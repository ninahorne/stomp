import RouteErrorComponent from '#/components/shared/RouteErrorComponent/RouteErrorComponent.tsx'
import { Button, Separator, Typography } from '@heroui/react'
import { createFileRoute, Link } from '@tanstack/react-router'

// TODO: and test it!
// TODO: make a11y
// TODO add storybook
export const Route = createFileRoute('/')({
  component: Home,
  errorComponent: RouteErrorComponent,
})

function Home() {
  return (
    <div className="p-20">
      <div>
        <div className="space-y-1">
          <Typography type="h1" className="text-small text-default-400">
            stomp DJ{' '}
          </Typography>
          <Typography type="body">
            a personalized app for managing line dancing sessions at stompshack
          </Typography>
        </div>
        <Separator className="my-8" />
        <div className="text-small flex h-5 items-center space-x-4">
          <div>
            <Button
              render={(props) => (
                <Link {...(props as object)} to="/dances/search">
                  Add Dances
                </Link>
              )}
            ></Button>
          </div>

          {/* <Separator orientation="vertical" />
        <div>Docs</div>
        <Separator orientation="vertical" />
        <div>Source</div> */}
        </div>
      </div>
    </div>
  )
}
