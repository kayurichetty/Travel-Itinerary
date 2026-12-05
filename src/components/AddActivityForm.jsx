import { useState } from 'react'
import { formatDate } from '../utils/formatDate.js'
import { mapLinkFields, parseGoogleMapsLink } from '../utils/mapLink.js'
import PeoplePicker from './PeoplePicker.jsx'
import MapLinkHint from './MapLinkHint.jsx'

export default function AddActivityForm({ days, people, onAdd, onCancel }) {
  const [dayIndex, setDayIndex] = useState(0)
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [mapLink, setMapLink] = useState('')
  const [going, setGoing] = useState([])

  function changeLink(text) {
    setMapLink(text)
    // Fill in the place name from the link if it's still empty
    const placeName = parseGoogleMapsLink(text)?.placeName
    if (placeName && !location.trim()) setLocation(placeName)
  }

  function submit(e) {
    e.preventDefault()
    if (!name.trim()) return
    onAdd(Number(dayIndex), {
      time,
      name: name.trim(),
      location: location.trim(),
      ...mapLinkFields(mapLink),
      people: going,
    })
  }

  return (
    <form className="add-activity panel-form" onSubmit={submit}>
      <div className="add-activity-grid">
        <label>
          Day
          <select value={dayIndex} onChange={(e) => setDayIndex(e.target.value)}>
            {days.map((day, i) => (
              <option key={i} value={i}>
                Day {i + 1} · {formatDate(day.date)}
                {day.title && ` · ${day.title}`}
              </option>
            ))}
          </select>
        </label>
        <label>
          Time
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </label>
        <label>
          Activity
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Snorkelling trip"
            required
            autoFocus
          />
        </label>
        <label>
          Place
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Blue Bay"
          />
        </label>
        <label className="span-all">
          Google Maps link (optional, pins the exact spot on the map)
          <input
            type="url"
            value={mapLink}
            onChange={(e) => changeLink(e.target.value)}
            placeholder="Paste a link from Google Maps → Share → Copy link"
          />
          <MapLinkHint link={mapLink} />
        </label>
        <div className="span-all field">
          <span className="field-label">Who’s going</span>
          <PeoplePicker value={going} onChange={setGoing} suggestions={people} />
        </div>
      </div>
      <div className="panel-form-actions">
        <button type="submit" className="btn btn-primary">Add activity</button>
        <button type="button" className="btn" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
