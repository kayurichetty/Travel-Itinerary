import { parseGoogleMapsLink } from '../utils/mapLink.js'

// Small message under a Google Maps link field saying whether we could read a pin from it.
export default function MapLinkHint({ link }) {
  if (!link?.trim()) return null
  const parsed = parseGoogleMapsLink(link)

  let text
  let ok = false
  if (!parsed) text = 'That doesn’t look like a Google Maps link.'
  else if (parsed.short)
    text =
      'Short share link saved. It can’t be read for an exact pin, so the map will use the place name. For an exact pin, open the link and copy the full address from the browser.'
  else if (parsed.lat != null) {
    text = `✓ Pin found (${parsed.lat.toFixed(4)}, ${parsed.lng.toFixed(4)})`
    ok = true
  } else text = 'No exact pin in this link, so the map will use the place name.'

  return <span className={ok ? 'link-hint link-hint-ok' : 'link-hint'}>{text}</span>
}
