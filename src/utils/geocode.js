// Looks up map coordinates for place names using OpenStreetMap's free
// Nominatim service. Results (including "not found") are cached in
// localStorage so each place is only looked up once per browser.
// Nominatim allows at most 1 request per second, so lookups run one at a time.

const CACHE_KEY = 'geocodeCache'
const DELAY_MS = 1100

function readCache() {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY)) || {}
  } catch {
    return {}
  }
}

function writeCache(cache) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache))
  } catch {
    // storage unavailable — results just won't be remembered
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

let queue = Promise.resolve()

// Returns { lat, lng } or null if the place couldn't be found in Mauritius.
export function geocode(place) {
  const key = place.trim().toLowerCase()
  const cache = readCache()
  if (key in cache) return Promise.resolve(cache[key])

  const lookup = queue.then(async () => {
    const fresh = readCache()
    if (key in fresh) return fresh[key]

    const url =
      'https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=mu&q=' +
      encodeURIComponent(place)
    let result = null
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } })
      if (res.ok) {
        const [hit] = await res.json()
        if (hit) result = { lat: Number(hit.lat), lng: Number(hit.lon) }
        writeCache({ ...readCache(), [key]: result })
      }
    } catch {
      // network error — don't cache, try again next visit
    }
    await sleep(DELAY_MS)
    return result
  })

  queue = lookup.catch(() => {})
  return lookup
}
