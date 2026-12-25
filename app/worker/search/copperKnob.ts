import * as cheerio from 'cheerio'
import { HTTPException } from 'hono/http-exception'
import { CopperKnobDance } from '#shared/copperKnob.ts'
import { fetchTextWithCache } from '../lib/fetchWithCache'

const COPPER_KNOB_BASE_URL = 'https://www.copperknob.co.uk'

const copperKnob = async (
  term: string,
  kv: KVNamespace,
): Promise<CopperKnobDance[]> => {
  const cacheKey = `copperknob:search:${term.toLowerCase()}`
  const requestUrl = `${COPPER_KNOB_BASE_URL}/search?Search=${encodeURIComponent(term)}`

  const resText = await fetchTextWithCache(requestUrl, kv, cacheKey)

  const parsedDances = CopperKnobDance.array().safeParse(parseDances(resText))

  if (!parsedDances.success) {
    throw new HTTPException(502, {
      message: 'Unexpected upstream response',
      cause: parsedDances.error,
    })
  }
  return parsedDances.data
}

const parseDances = (html: string): CopperKnobDance[] => {
  const $ = cheerio.load(html)

  return $('.listTitle')
    .toArray()
    .map((el) => {
      const row = $(el)
      const link = row.find('a').first()
      const credit = row.find('.listTitleColor2').text().trim()
      const match = credit.match(/^(.*?)\s*\((\w+)\)\s*-\s*(.+)$/)

      const title = link
        .find('.listTitleColor1')
        .text()
        .replace(/\s+/g, ' ')
        .trim()

      let icons = row.nextAll('p.listIcons').first()
      if (!icons.length) icons = row.parent().find('p.listIcons').first()
      const text = icons.text().replace(/\s+/g, ' ').trim()

      const level = text.match(/Wall\s+(.+?)\s+Music:/)?.[1]
      const music = text.match(/Music:\s*(.+)$/)?.[1]
      const musicMatch = music?.match(/^(.*)\s+[-–—]\s+(.*)$/)
      const song = musicMatch?.[1] ?? music ?? null
      const artist = musicMatch?.[2] ?? null
      const href = link.attr('href')
      if (!href || !title) return null

      return {
        title,
        url: new URL(href, COPPER_KNOB_BASE_URL).href,
        choreographer: match?.[1] ?? credit,
        country: match?.[2] ?? null,
        date: match?.[3] ?? null,
        level: level ?? null,
        song: song ?? null,
        artist: artist ?? null,
      }
    })
    .filter((dance): dance is CopperKnobDance => dance !== null)
}

export default copperKnob
