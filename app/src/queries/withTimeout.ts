export const timeoutSignal = (signal: AbortSignal, ms = 8_000) =>
  AbortSignal.any([signal, AbortSignal.timeout(ms)])
