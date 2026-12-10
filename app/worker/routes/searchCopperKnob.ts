import copperKnob from '../search/copperKnob'
import { Hono } from 'hono'

const searchCopperKnob = new Hono<{ Bindings: Env }>().get(
  '/search/copper_knob/:search_term',
  async (c) => {
    const { search_term } = c.req.param()
    return c.json(await copperKnob(search_term, c.env.SEARCH_CACHE))
  },
)
export default searchCopperKnob
