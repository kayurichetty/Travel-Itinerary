import { useEffect, useMemo, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { geocode } from '../utils/geocode.js'
import { formatDate } from '../utils/formatDate.js'

// South East Mauritius (around Mahébourg / Blue Bay)
const SE_MAURITIUS = [-20.4, 57.66]
const START_ZOOM = 10

export default function TripMap({ trip, hotel }) {
  // The hotel (if set) plus every activity that has a location.
  const stops = useMemo(() => {
    const activities = trip.days.flatMap((day, i) =>
      day.activities
        .filter((a) => a.location || (a.lat != null && a.lng != null))
        .map((a) => ({ ...a, dayNumber: i + 1, date: day.date }))
    )
    const hotelPlace = hotel?.location || hotel?.name
    if (!hotelPlace && hotel?.lat == null) return activities
    return [
      {
        isHotel: true,
        name: hotel.name || 'Hotel',
        location: hotelPlace,
        lat: hotel.lat,
        lng: hotel.lng,
        mapLink: hotel.mapLink,
        website: hotel.website,
      },
      ...activities,
    ]
  }, [trip, hotel])

  const [coords, setCoords] = useState({})

  useEffect(() => {
    let cancelled = false
    stops.forEach((stop) => {
      // A Google Maps link (or exact coordinates) gives the pin directly —
      // only look up the place name when there are no coordinates.
      if (stop.lat != null && stop.lng != null) return
      geocode(stop.location).then((point) => {
        if (!cancelled) setCoords((prev) => ({ ...prev, [stop.location]: point }))
      })
    })
    return () => {
      cancelled = true
    }
  }, [stops])

  const placed = stops
    .map((stop) => {
      const point =
        stop.lat != null && stop.lng != null
          ? { lat: stop.lat, lng: stop.lng }
          : coords[stop.location]
      return point ? { ...stop, point } : null
    })
    .filter(Boolean)

  const pending = stops.filter(
    (s) => s.lat == null && !(s.location in coords)
  ).length
  const missing = stops.length - placed.length - pending

  return (
    <section className="panel-card widget-card">
      <header className="panel-card-header">
        <h3>Map</h3>
      </header>
      <MapContainer
        center={SE_MAURITIUS}
        zoom={START_ZOOM}
        scrollWheelZoom={false}
        className="trip-map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {placed.map((stop, i) =>
          stop.isHotel ? (
            <CircleMarker
              key="hotel"
              center={[stop.point.lat, stop.point.lng]}
              radius={10}
              pathOptions={{ color: '#fff', weight: 3, fillColor: '#ea580c', fillOpacity: 1 }}
            >
              <Popup>
                <strong>🏨 {stop.name}</strong>
                {stop.location && stop.location !== stop.name && (
                  <>
                    <br />
                    {stop.location}
                  </>
                )}
                {stop.website && (
                  <>
                    <br />
                    <a href={stop.website} target="_blank" rel="noopener noreferrer">
                      Hotel website ↗
                    </a>
                  </>
                )}
                {stop.mapLink && (
                  <>
                    <br />
                    <a href={stop.mapLink} target="_blank" rel="noopener noreferrer">
                      Open in Google Maps ↗
                    </a>
                  </>
                )}
              </Popup>
            </CircleMarker>
          ) : (
          <CircleMarker
            key={i}
            center={[stop.point.lat, stop.point.lng]}
            radius={7}
            pathOptions={{ color: '#fff', weight: 2, fillColor: '#0f766e', fillOpacity: 1 }}
          >
            <Popup>
              <strong>{stop.name}</strong>
              {stop.location && (
                <>
                  <br />
                  {stop.location}
                </>
              )}
              <br />
              Day {stop.dayNumber} · {formatDate(stop.date)}
              {stop.time && ` · ${stop.time}`}
              {stop.people?.length > 0 && (
                <>
                  <br />
                  👥 {stop.people.join(', ')}
                </>
              )}
              {stop.mapLink && (
                <>
                  <br />
                  <a href={stop.mapLink} target="_blank" rel="noopener noreferrer">
                    Open in Google Maps ↗
                  </a>
                </>
              )}
            </Popup>
          </CircleMarker>
          )
        )}
      </MapContainer>
      <p className="muted widget-note">
        {pending > 0
          ? `Finding ${pending} location${pending === 1 ? '' : 's'}…`
          : `${placed.length} of ${stops.length} locations shown`}
        {pending === 0 && missing > 0 && ' (some couldn’t be found in Mauritius)'}
      </p>
    </section>
  )
}
