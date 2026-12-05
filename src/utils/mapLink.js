// Reads coordinates (and a place name, if present) out of a Google Maps link.
//
// Works with full links copied from the browser address bar, e.g.
//   https://www.google.com/maps/place/Blue+Bay/@-20.44,57.71,15z/data=...!3d-20.4423!4d57.7134
//   https://www.google.com/maps?q=-20.44,57.71
//   https://maps.google.com/?ll=-20.44,57.71
//
// Short share links (maps.app.goo.gl/…, goo.gl/maps/…) hide the coordinates
// behind a redirect that a browser page isn't allowed to follow, so for those
// we return { short: true } and the map falls back to looking up the place name.

const LAT_LNG = /(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/

function valid(lat, lng) {
  return Math.abs(lat) <= 90 && Math.abs(lng) <= 180
}

export function isGoogleMapsLink(text) {
  return /^https?:\/\/([a-z]+\.)?(google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(
    text.trim()
  )
}

export function parseGoogleMapsLink(text) {
  const link = text.trim()
  if (!isGoogleMapsLink(link)) return null

  if (/maps\.app\.goo\.gl|goo\.gl\/maps/i.test(link)) return { short: true }

  let url
  try {
    url = new URL(link)
  } catch {
    return null
  }

  let placeName = ''
  const place = url.pathname.match(/\/place\/([^/]+)/)
  if (place) placeName = decodeURIComponent(place[1].replace(/\+/g, ' '))

  // 1. The exact pin of a place: …!3d<lat>!4d<lng>
  const pin = link.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)
  if (pin) return { lat: Number(pin[1]), lng: Number(pin[2]), placeName }

  // 2. Coordinates in the query: ?q=lat,lng  ?query=lat,lng  ?ll=lat,lng  ?destination=lat,lng
  for (const key of ['q', 'query', 'll', 'destination', 'center']) {
    const m = (url.searchParams.get(key) || '').match(LAT_LNG)
    if (m && valid(+m[1], +m[2])) return { lat: Number(m[1]), lng: Number(m[2]), placeName }
  }

  // 3. The map's centre: /@lat,lng,zoom
  const at = url.pathname.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)
  if (at && valid(+at[1], +at[2])) return { lat: Number(at[1]), lng: Number(at[2]), placeName }

  // A link with only a search term, e.g. ?q=Blue+Bay
  const q = url.searchParams.get('q') || url.searchParams.get('query')
  return { placeName: placeName || q || '' }
}

// Turns a pasted link into the fields stored on an activity.
// lat/lng are null (not undefined) because Firestore rejects undefined.
export function mapLinkFields(text) {
  const link = text.trim()
  const parsed = link ? parseGoogleMapsLink(link) : null
  return {
    mapLink: link,
    lat: parsed?.lat ?? null,
    lng: parsed?.lng ?? null,
  }
}
