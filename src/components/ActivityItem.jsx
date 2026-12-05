export default function ActivityItem({ activity }) {
  return (
    <li className="activity">
      <span className="time">{activity.time}</span>
      <div>
        <strong>{activity.name}</strong>
        {activity.location && <p className="muted">{activity.location}</p>}
      </div>
    </li>
  )
}
