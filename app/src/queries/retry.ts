import * as z from 'zod'

const MAX_RETRIES = 3

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message)
    this.name = 'HttpError'
  }
}
const retry = (failureCount: number, error: Error) => {
  if (error instanceof z.ZodError) return false
  if (error instanceof HttpError && error.status >= 400 && error.status < 500)
    return false
  return failureCount < MAX_RETRIES
}

export default retry
