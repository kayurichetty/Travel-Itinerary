import ActivityItem from './ActivityItem.jsx'
import { formatDate } from '../utils/formatDate.js'

export default function DayCard({ day, dayNumber }) {
  return (
    <article className="day-card">
      <header>
        <h3>Day {dayNumber}: {day.title}</h3>
        <span className="muted">{formatDate(day.date)}</span>
      </header>
      <ul className="activities">
        {day.activities.map((activity, i) => (
          <ActivityItem key={i} activity={activity} />
        ))}
      </ul>
    </article>
  )
}
