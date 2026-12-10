import * as cheerio from 'cheerio'
import { HTTPException } from 'hono/http-exception'
import * as z from 'zod'

const COPPER_KNOB_BASE_URL = 'https://www.copperknob.co.uk'

const CopperKnobDance = z.object({
  title: z.string(),
  url: z.url(),
  choreographer: z.string(),
  country: z.string().nullable(),
  level: z.string().nullable(),
  song: z.string().nullable(),
  artist: z.string().nullable(),
  date: z.string().nullable(),
})

type CopperKnobDance = z.infer<typeof CopperKnobDance>

const MIN_LENGTH = 3
const MAX_LENGTH = 500
const ABORT_SIGNAL_MS = 5000
const CACHE_TTL_SECONDS = 60 * 60 * 24 // 1 day

const SearchCopperKnobSearchTerm = z
  .string()
  .trim()
  .min(MIN_LENGTH)
  .max(MAX_LENGTH)

const copperKnob = async (
  searchTerm: string,
  kv: KVNamespace,
): Promise<CopperKnobDance[]> => {
  const parsed = SearchCopperKnobSearchTerm.safeParse(searchTerm)
  if (!parsed.success) {
    throw new HTTPException(400, { message: 'Invalid search term' })
  }

  const term = parsed.data
  const cacheKey = `copperknob:search:${term.toLowerCase()}`

  const cached = await kv.get<CopperKnobDance[]>(cacheKey, 'json')
  if (cached) return cached

  let res: Response
  try {
    res = await fetch(
      `${COPPER_KNOB_BASE_URL}/search?Search=${encodeURIComponent(term)}`,
      {
        headers: { 'User-Agent': 'StompScraper/1.0 (nina.horne@hey.com)' },
        signal: AbortSignal.timeout(ABORT_SIGNAL_MS),
      },
    )
  } catch (err) {
    if (err instanceof DOMException && err.name === 'TimeoutError') {
      throw new HTTPException(504, { message: 'Upstream timed out' })
    }
    throw new HTTPException(502, {
      message: 'Upstream fetch failed',
      cause: err,
    })
  }

  if (!res.ok) {
    throw new HTTPException(502, { message: `Upstream returned ${res.status}` })
  }

  const dances = parseDances(await res.text())

  await kv.put(cacheKey, JSON.stringify(dances), {
    expirationTtl: CACHE_TTL_SECONDS,
  })

  return dances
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
      const musicMatch = music?.match(/^(.*)\s+-\s+(.*)$/)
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
