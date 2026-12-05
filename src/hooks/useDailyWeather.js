import { useEffect, useState } from 'react'
import { FORECAST_DAYS, PAST_DAYS } from '../utils/weather.js'

const toIso = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

function addDays(isoDate, n) {
  const d = new Date(isoDate + 'T00:00:00')
  d.setDate(d.getDate() + n)
  return toIso(d)
}

// One request for the whole window Open-Meteo offers (92 days back, 16 ahead),
// so every day card can look up its own date.
// Returns { byDate: { 'YYYY-MM-DD': { code, max, min, rain } }, firstDate, lastDate, error }
export default function useDailyWeather(location) {
  const [state, setState] = useState({ byDate: {}, error: false, loaded: false })

  useEffect(() => {
    if (!location) return
    let cancelled = false
    const url =
      'https://api.open-meteo.com/v1/forecast' +
      `?latitude=${location.lat}&longitude=${location.lng}` +
      '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
      `&timezone=auto&past_days=${PAST_DAYS}&forecast_days=${FORECAST_DAYS}`

    fetch(url)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((json) => {
        if (cancelled) return
        const d = json.daily
        const byDate = {}
        d.time.forEach((date, i) => {
          byDate[date] = {
            code: d.weather_code[i],
            max: d.temperature_2m_max[i],
            min: d.temperature_2m_min[i],
            rain: d.precipitation_probability_max[i],
          }
        })
        setState({ byDate, error: false, loaded: true })
      })
      .catch(() => !cancelled && setState({ byDate: {}, error: true, loaded: true }))

    return () => {
      cancelled = true
    }
  }, [location?.lat, location?.lng])

  const today = toIso(new Date())
  return {
    ...state,
    firstDate: addDays(today, -PAST_DAYS),
    lastDate: addDays(today, FORECAST_DAYS - 1),
    addDays,
  }
}
