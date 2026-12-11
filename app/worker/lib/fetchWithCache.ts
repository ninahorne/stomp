import { HTTPException } from 'hono/http-exception'

const ABORT_SIGNAL_MS = 5000
const CACHE_TTL_SECONDS = 60 * 60 * 24

export const fetchTextWithCache = async (
  requestUrl: string,
  kv: KVNamespace,
  cacheKey: string,
): Promise<string> => {
  const cached = await kv.get(cacheKey, 'text')
  if (cached !== null) return cached

  let res: Response
  try {
    res = await fetch(requestUrl, {
      headers: { 'User-Agent': 'StompScraper/1.0 (nina.horne@hey.com)' },
      signal: AbortSignal.timeout(ABORT_SIGNAL_MS),
    })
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

  const body = await res.text()
  await kv.put(cacheKey, body, { expirationTtl: CACHE_TTL_SECONDS })
  return body
}

export const fetchJsonWithCache = async <T>(
  requestUrl: string,
  kv: KVNamespace,
  cacheKey: string,
): Promise<T> => {
  const text = await fetchTextWithCache(requestUrl, kv, cacheKey)
  try {
    return JSON.parse(text) as T
  } catch (err) {
    throw new HTTPException(502, {
      message: 'Upstream returned invalid JSON',
      cause: err,
    })
  }
}
