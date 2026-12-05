import PeoplePicker from './PeoplePicker.jsx'
import MapLinkHint from './MapLinkHint.jsx'
import { mapLinkFields } from '../utils/mapLink.js'

export default function ActivityItem({ activity, people, editing, onChange, onRemove }) {
  const going = activity.people || []

  if (editing) {
    return (
      <li className="activity activity-edit panel-form">
        <input
          type="time"
          value={activity.time}
          onChange={(e) => onChange({ time: e.target.value })}
          aria-label="Time"
        />
        <div className="activity-edit-fields">
          <input
            type="text"
            value={activity.name}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder="Activity"
            aria-label="Activity"
          />
          <input
            type="text"
            value={activity.location || ''}
            onChange={(e) => onChange({ location: e.target.value })}
            placeholder="Place"
            aria-label="Place"
          />
          <input
            type="url"
            value={activity.mapLink || ''}
            onChange={(e) => onChange(mapLinkFields(e.target.value))}
            placeholder="Google Maps link (optional)"
            aria-label="Google Maps link"
          />
          <MapLinkHint link={activity.mapLink} />
          <PeoplePicker
            value={going}
            onChange={(next) => onChange({ people: next })}
            suggestions={people}
          />
        </div>
        <button
          type="button"
          className="btn btn-small btn-remove"
          onClick={onRemove}
          aria-label={`Remove ${activity.name || 'activity'}`}
          title="Remove activity"
        >
          ✕
        </button>
      </li>
    )
  }

  return (
    <li className="activity">
      <span className="time">{activity.time}</span>
      <div>
        <strong>{activity.name}</strong>
        {(activity.location || activity.mapLink) && (
          <p className="muted">
            {activity.mapLink ? (
              <a
                href={activity.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="place-link"
                title="Open in Google Maps"
              >
                📍 {activity.location || 'Open in Google Maps'} ↗
              </a>
            ) : (
              activity.location
            )}
          </p>
        )}
        {going.length > 0 && (
          <div className="people-chips people-going" aria-label="Who's going">
            {going.map((person) => (
              <span key={person} className="chip chip-static">
                {person}
              </span>
            ))}
          </div>
        )}
      </div>
    </li>
  )
}
