// Shared weather helpers for the Weather widget and the day-card badges.

// Default weather location: Mahébourg, South East Mauritius
export const DEFAULT_LOCATION = { name: 'Mahébourg, SE Mauritius', lat: -20.408, lng: 57.7 }

// WMO weather codes used by Open-Meteo → icon + label
export function describe(code) {
  if (code == null) return ['', '']
  if (code === 0) return ['☀️', 'Clear']
  if (code <= 2) return ['🌤️', 'Partly cloudy']
  if (code === 3) return ['☁️', 'Overcast']
  if (code <= 48) return ['🌫️', 'Fog']
  if (code <= 57) return ['🌦️', 'Drizzle']
  if (code <= 67) return ['🌧️', 'Rain']
  if (code <= 77) return ['🌨️', 'Snow']
  if (code <= 82) return ['🌦️', 'Showers']
  if (code <= 86) return ['🌨️', 'Snow showers']
  return ['⛈️', 'Thunderstorm']
}

// Open-Meteo's free forecast covers the past 92 days and the next 16 days (today included).
export const PAST_DAYS = 92
export const FORECAST_DAYS = 16
