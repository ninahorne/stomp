import * as cheerio from 'cheerio'
import type { SearchCopperKnobResult } from '../../shared/types'

const COPPER_KNOB_BASE_URL = 'https://www.copperknob.co.uk/'

const searchCopperKnob = async (
  searchQuery: string,
): Promise<SearchCopperKnobResult> => {
  const res = await fetch(
    `${COPPER_KNOB_BASE_URL}/search?Search=${encodeURI(searchQuery)}`,
    {
      headers: { 'User-Agent': 'StompScraper/1.0 (nina.horne@hey.com)' },
    },
  )

  if (!res.ok) {
    throw new Error('Error scraping CopperKnob')
  }

  const html = await res.text()
  const $ = cheerio.load(html)

  const dances = $('.listTitle')
    .toArray()
    .map((el) => {
      const row = $(el)
      const link = row.find('a').first()

      const credit = row.find('.listTitleColor2').text().trim()

      const match = credit.match(/^(.*?)\s*\((\w+)\)\s*-\s*(.+)$/)

      return {
        title: link.find('.listTitleColor1').text().replace(/\s+/g, ' ').trim(),
        url: new URL(link.attr('href') ?? '', COPPER_KNOB_BASE_URL).href,
        choreographer: match?.[1] ?? credit,
        country: match?.[2] ?? null,
        date: match?.[3] ?? null,
      }
    })

  return dances
}

export { searchCopperKnob }
