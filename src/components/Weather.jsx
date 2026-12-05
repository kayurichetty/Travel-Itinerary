import { useCallback, useEffect, useState } from 'react'
import { describe } from '../utils/weather.js'

const forecastUrl = (loc) =>
  'https://api.open-meteo.com/v1/forecast' +
  `?latitude=${loc.lat}&longitude=${loc.lng}` +
  '&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m' +
  '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
  '&timezone=auto&forecast_days=5'

const searchUrl = (query) =>
  'https://geocoding-api.open-meteo.com/v1/search?count=5&language=en&format=json&name=' +
  encodeURIComponent(query)

const weekday = (isoDate) =>
  new Date(isoDate + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'short' })

const placeLabel = (r) => [r.name, r.admin1, r.country].filter(Boolean).join(', ')

// location / setLocation come from App so the day cards use the same place.
export default function Weather({ location, setLocation }) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [updatedAt, setUpdatedAt] = useState(null)

  // Location editing
  const [editing, setEditing] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState(null)
  const [searching, setSearching] = useState(false)

  const load = useCallback(() => {
    setLoading(true)
    setError(false)
    fetch(forecastUrl(location))
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((json) => {
        setData(json)
        setUpdatedAt(new Date())
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [location])

  useEffect(() => {
    load()
  }, [load])

  function startEdit() {
    setQuery('')
    setResults(null)
    setEditing(true)
  }

  function cancelEdit() {
    setEditing(false)
    setResults(null)
  }

  function search(e) {
    e.preventDefault()
    if (!query.trim()) return
    setSearching(true)
    fetch(searchUrl(query.trim()))
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((json) => setResults(json.results || []))
      .catch(() => setResults([]))
      .finally(() => setSearching(false))
  }

  function choose(r) {
    setLocation({ name: placeLabel(r), lat: r.latitude, lng: r.longitude })
    cancelEdit()
  }

  return (
    <section className="panel-card widget-card">
      <header className="panel-card-header">
        <h3>Weather</h3>
        <button
          type="button"
          className="btn btn-small btn-ghost"
          onClick={load}
          disabled={loading}
          title="Refresh weather"
        >
          {loading ? 'Refreshing…' : '↻ Refresh'}
        </button>
      </header>

      {editing ? (
        <div className="weather-location-edit">
          <form className="panel-form" onSubmit={search}>
            <label>
              Location
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Grand Baie"
                autoFocus
              />
            </label>
            <div className="panel-form-actions">
              <button type="submit" className="btn btn-primary" disabled={searching}>
                {searching ? 'Searching…' : 'Search'}
              </button>
              <button type="button" className="btn" onClick={cancelEdit}>
                Cancel
              </button>
            </div>
          </form>
          {results && results.length === 0 && (
            <p className="muted">No places found. Try a different spelling or a nearby town.</p>
          )}
          {results && results.length > 0 && (
            <ul className="location-results">
              {results.map((r) => (
                <li key={r.id}>
                  <button type="button" onClick={() => choose(r)}>
                    {placeLabel(r)}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="weather-location">
          <span>📍 {location.name}</span>
          <button type="button" className="btn btn-small btn-ghost" onClick={startEdit}>
            Change
          </button>
        </div>
      )}

      {error && <p className="muted">Weather is unavailable right now.</p>}
      {!data && !error && <p className="muted">Loading…</p>}

      {data && (
        <>
          <div className="weather-now">
            <span className="weather-icon">{describe(data.current.weather_code)[0]}</span>
            <div>
              <div className="weather-temp">{Math.round(data.current.temperature_2m)}°C</div>
              <div className="muted">
                {describe(data.current.weather_code)[1]} · Wind{' '}
                {Math.round(data.current.wind_speed_10m)} km/h · Humidity{' '}
                {data.current.relative_humidity_2m}%
              </div>
            </div>
          </div>
          <ul className="weather-days">
            {data.daily.time.map((day, i) => (
              <li key={day}>
                <span>{weekday(day)}</span>
                <span>{describe(data.daily.weather_code[i])[0]}</span>
                <span>
                  {Math.round(data.daily.temperature_2m_max[i])}°
                  <span className="muted"> / {Math.round(data.daily.temperature_2m_min[i])}°</span>
                </span>
                <span className="muted">💧{data.daily.precipitation_probability_max[i] ?? 0}%</span>
              </li>
            ))}
          </ul>
        </>
      )}

      <p className="muted widget-note">
        Weather data by{' '}
        <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">
          Open-Meteo.com
        </a>
        {updatedAt &&
          ` · Updated ${updatedAt.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}`}
      </p>
    </section>
  )
}
