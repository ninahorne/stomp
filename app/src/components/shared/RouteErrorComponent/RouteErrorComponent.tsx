import { Alert } from '@heroui/react'

const RouteErrorComponent = () => {
  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center">
      <Alert className="max-w-150" status="danger">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>
            Oops! Something went wrong rendering this page.{' '}
          </Alert.Title>
          <Alert.Description>
            Please refresh the page and try again.
          </Alert.Description>
        </Alert.Content>
      </Alert>
    </div>
  )
}

export default RouteErrorComponent
