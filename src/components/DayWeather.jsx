import { describe, FORECAST_DAYS } from '../utils/weather.js'
import { formatDate } from '../utils/formatDate.js'

// Small weather badge for one day card, using the place picked in the Weather widget.
export default function DayWeather({ date, weather, placeName }) {
  if (!date || !weather.loaded) return null

  const day = weather.byDate[date]

  if (!day || day.code == null) {
    let note = 'No forecast'
    if (weather.error) note = 'Weather unavailable'
    else if (date > weather.lastDate)
      note = `Forecast from ${formatDate(weather.addDays(date, -(FORECAST_DAYS - 1)))}`
    return (
      <span className="day-weather day-weather-empty" title={placeName}>
        {note}
      </span>
    )
  }

  const [icon, label] = describe(day.code)
  return (
    <span
      className="day-weather"
      title={`${label} in ${placeName}${day.rain != null ? ` · ${day.rain}% chance of rain` : ''}`}
    >
      <span aria-hidden="true">{icon}</span>
      <span>
        {Math.round(day.max)}°<span className="muted">/{Math.round(day.min)}°</span>
      </span>
      {day.rain != null && <span className="muted">💧{day.rain}%</span>}
    </span>
  )
}
