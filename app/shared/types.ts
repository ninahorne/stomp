// TODO: use hono RPC instead of shared types
export type SearchCopperKnobResult = {
  title: string
  url: string
  choreographer: string
  country: string | null
  date: string | null
}[]
