import { Alert } from '@heroui/react'

type ErrorAlertProps = {
  titleText: string
  description?: string
}
const ErrorAlert = ({ titleText, description }: ErrorAlertProps) => {
  return (
    <Alert status="danger">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>{titleText}</Alert.Title>
        {description && <Alert.Description>{description}</Alert.Description>}
      </Alert.Content>
    </Alert>
  )
}

export default ErrorAlert
