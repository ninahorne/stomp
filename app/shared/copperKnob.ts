import * as z from 'zod'
import { SEARCH_TERM_MAX_LENGTH, SEARCH_TERM_MIN_LENGTH } from './consts'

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
