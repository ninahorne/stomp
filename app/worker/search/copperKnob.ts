import * as cheerio from 'cheerio'
import * as z from 'zod'

const COPPER_KNOB_BASE_URL = 'https://www.copperknob.co.uk'

const CopperKnobDance = z.object({
  title: z.string(),
  url: z.url(),
  choreographer: z.string(),
  country: z.string().nullable(),
  date: z.string().nullable(),
})

type CopperKnobDance = z.infer<typeof CopperKnobDance>

const copperKnob = async (searchQuery: string): Promise<CopperKnobDance[]> => {
  // TODO add an abort signal timeout
  // TODO zod to validate this search term
  // TODO: add caching = cache api or kv
  const res = await fetch(
    `${COPPER_KNOB_BASE_URL}/search?Search=${encodeURIComponent(searchQuery)}`,
    {
      headers: { 'User-Agent': 'StompScraper/1.0 (nina.horne@hey.com)' },
    },
  )

  if (!res.ok) {
    // TODO: throw HTTPException(502) instead, so an upstream outage isn't
    // reported as our own 500, and include res.status in the message
    throw new Error('Error scraping CopperKnob')
  }

  const html = await res.text()
  const $ = cheerio.load(html)

  // TODO find a way to log an error if this doesn't match anything
  // or test to see if hte reuslts container is actually there

  const dances = $('.listTitle')
    .toArray()
    .map((el) => {
      const row = $(el)
      const link = row.find('a').first()

      const credit = row.find('.listTitleColor2').text().trim()

      const match = credit.match(/^(.*?)\s*\((\w+)\)\s*-\s*(.+)$/)

      // TODO log title and url failures
      const title = link
        .find('.listTitleColor1')
        .text()
        .replace(/\s+/g, ' ')
        .trim()

      const text = $(el).find('p.listIcons').text().replace(/\s+/g, ' ').trim()

      const level = text.match(/Wall\s+(.+?)\s+Music:/)?.[1]

      const music = text.match(/Music:\s*(.+)$/)?.[1]
      const [, song, artist] = music?.match(/^(.*)\s+-\s+(.*)$/) ?? []

      const href = link.attr('href')
      if (!href || !title) {
        return null
      }

      const url = new URL(href, COPPER_KNOB_BASE_URL).href
      const choreographer = match?.[1] ?? credit
      const country = match?.[2] ?? null
      const date = match?.[3] ?? null
      return {
        title,
        url,
        choreographer,
        country,
        date,
        level,
        song,
        artist,
      }
    })

  return dances.filter((dance) => dance !== null)
}

export default copperKnob
