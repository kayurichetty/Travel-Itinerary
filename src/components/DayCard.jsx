import ActivityItem from './ActivityItem.jsx'
import DayWeather from './DayWeather.jsx'
import { formatDate } from '../utils/formatDate.js'

export default function DayCard({ day, dayNumber, people, weather, weatherPlace, editing, onChange }) {
  function updateActivity(index, changes) {
    onChange({
      activities: day.activities.map((a, i) => (i === index ? { ...a, ...changes } : a)),
    })
  }

  function removeActivity(index) {
    onChange({ activities: day.activities.filter((_, i) => i !== index) })
  }

  return (
    <article className={editing ? 'day-card editing' : 'day-card'}>
      <header>
        {editing ? (
          <div className="day-edit-header panel-form">
            <label>
              Day {dayNumber} title
              <input
                type="text"
                value={day.title}
                onChange={(e) => onChange({ title: e.target.value })}
                placeholder="e.g. South coast"
              />
            </label>
            <label>
              Date
              <input
                type="date"
                value={day.date}
                onChange={(e) => onChange({ date: e.target.value })}
              />
            </label>
          </div>
        ) : (
          <>
            <h3>
              Day {dayNumber}
              {day.title && `: ${day.title}`}
            </h3>
            <div className="day-meta">
              <span className="muted">{formatDate(day.date)}</span>
              <DayWeather date={day.date} weather={weather} placeName={weatherPlace} />
            </div>
          </>
        )}
      </header>

      {day.activities.length === 0 ? (
        <p className="muted">No activities yet.</p>
      ) : (
        <ul className="activities">
          {day.activities.map((activity, i) => (
            <ActivityItem
              key={i}
              activity={activity}
              people={people}
              editing={editing}
              onChange={(changes) => updateActivity(i, changes)}
              onRemove={() => removeActivity(i)}
            />
          ))}
        </ul>
      )}
    </article>
  )
}
