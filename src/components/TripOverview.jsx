import { formatDate } from '../utils/formatDate.js'

export default function TripOverview({ trip }) {
  const first = trip.days[0]?.date
  const last = trip.days[trip.days.length - 1]?.date

  return (
    <section className="overview">
      <h2>{trip.title}</h2>
      <p className="muted">
        {trip.destination} · {formatDate(first)} – {formatDate(last)} · {trip.days.length} days
      </p>
    </section>
  )
}
