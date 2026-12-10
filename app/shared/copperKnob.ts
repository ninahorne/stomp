import * as z from 'zod'

// Shared by the Worker (worker/) and the React app (src/).
// Keep this file free of DOM and Worker globals: only zod, types and constants.

export const SEARCH_TERM_MIN_LENGTH = 3
export const SEARCH_TERM_MAX_LENGTH = 500

export const CopperKnobDance = z.object({
  title: z.string(),
  url: z.url(),
  choreographer: z.string(),
  country: z.string().nullable(),
  level: z.string().nullable(),
  song: z.string().nullable(),
  artist: z.string().nullable(),
  date: z.string().nullable(),
})

export type CopperKnobDance = z.infer<typeof CopperKnobDance>

export const SearchCopperKnobSearchTerm = z
  .string()
  .trim()
  .min(SEARCH_TERM_MIN_LENGTH)
  .max(SEARCH_TERM_MAX_LENGTH)

export const SearchCopperKnobParams = z.object({
  search_term: SearchCopperKnobSearchTerm,
})
