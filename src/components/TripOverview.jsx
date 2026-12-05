import { formatDate } from "../utils/formatDate.js";

export default function TripOverview({ trip, children }) {
  const first = trip.days[0]?.date;
  const last = trip.days[trip.days.length - 1]?.date;

  return (
    <section className="overview">
      <div>
        <h2>{trip.title}</h2>
        <p className="muted">
          {formatDate(first)} – {formatDate(last)} · {trip.days.length} days
        </p>
      </div>
      {children && <div className="overview-actions">{children}</div>}
    </section>
  );
}
