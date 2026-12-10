import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { SearchCopperKnobParams } from '#shared/copperKnob.ts'
import copperKnob from '../search/copperKnob'

const searchCopperKnob = new Hono<{ Bindings: Env }>().get(
  '/search/copper_knob/:search_term',
  zValidator('param', SearchCopperKnobParams, (result, c) => {
    if (!result.success) {
      return c.json({ message: 'Invalid search term' }, 400)
    }
  }),
  async (c) => {
    const { search_term } = c.req.valid('param')
    return c.json(await copperKnob(search_term, c.env.SEARCH_CACHE))
  },
)
export default searchCopperKnob
