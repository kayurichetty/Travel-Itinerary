import { useState } from 'react'
import { mapLinkFields, parseGoogleMapsLink } from '../utils/mapLink.js'
import MapLinkHint from './MapLinkHint.jsx'

export const EMPTY_HOTEL = { name: '', website: '', location: '', mapLink: '', lat: null, lng: null }

// Adds https:// when someone types "hotel.com"
function normaliseUrl(text) {
  const url = text.trim()
  if (!url) return ''
  return /^https?:\/\//i.test(url) ? url : `https://${url}`
}

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

// The hotel you're staying at, shown in the left panel under the flights.
export default function HotelCard({ hotel, setHotel, status }) {
  const current = { ...EMPTY_HOTEL, ...(hotel || {}) }
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(current)

  function startEdit() {
    setForm(current)
    setEditing(true)
  }

  function changeLink(text) {
    const placeName = parseGoogleMapsLink(text)?.placeName
    setForm((f) => ({
      ...f,
      mapLink: text,
      location: !f.location.trim() && placeName ? placeName : f.location,
    }))
  }

  function save(e) {
    e.preventDefault()
    setHotel({
      name: form.name.trim(),
      website: normaliseUrl(form.website),
      location: form.location.trim(),
      ...mapLinkFields(form.mapLink),
    })
    setEditing(false)
  }

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })
  const hasHotel = current.name || current.location || current.website

  return (
    <section className="panel-card">
      <header className="panel-card-header">
        <h3>Hotel</h3>
        {!editing && (
          <button type="button" className="btn btn-small" onClick={startEdit}>
            {hasHotel ? 'Edit' : '+ Add'}
          </button>
        )}
      </header>

      {status === 'error' && (
        <p className="notes-error hotel-error">Couldn’t save the hotel. Check the Firestore rules.</p>
      )}

      {editing ? (
        <form className="panel-form" onSubmit={save}>
          <label>
            Hotel name
            <input
              type="text"
              value={form.name}
              onChange={update('name')}
              placeholder="e.g. Shandrani Beachcomber"
              required
              autoFocus
            />
          </label>
          <label>
            Website
            <input
              type="text"
              inputMode="url"
              value={form.website}
              onChange={update('website')}
              placeholder="e.g. hotel-website.com"
            />
          </label>
          <label>
            Place
            <input
              type="text"
              value={form.location}
              onChange={update('location')}
              placeholder="e.g. Blue Bay"
            />
          </label>
          <label>
            Google Maps link (pins the exact spot)
            <input
              type="url"
              value={form.mapLink}
              onChange={(e) => changeLink(e.target.value)}
              placeholder="Paste a Google Maps link"
            />
            <MapLinkHint link={form.mapLink} />
          </label>
          <div className="panel-form-actions">
            <button type="submit" className="btn btn-primary">Save</button>
            <button type="button" className="btn" onClick={() => setEditing(false)}>
              Cancel
            </button>
          </div>
        </form>
      ) : hasHotel ? (
        <div className="hotel-details">
          {current.name && <div className="flight-title">🏨 {current.name}</div>}
          {current.website && (
            <a
              href={current.website}
              target="_blank"
              rel="noopener noreferrer"
              className="hotel-link"
            >
              {hostOf(current.website)} ↗
            </a>
          )}
          {(current.location || current.mapLink) &&
            (current.mapLink ? (
              <a
                href={current.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hotel-link"
              >
                📍 {current.location || 'Open in Google Maps'} ↗
              </a>
            ) : (
              <span className="muted">📍 {current.location}</span>
            ))}
        </div>
      ) : (
        <p className="muted">No hotel yet.</p>
      )}
    </section>
  )
}
