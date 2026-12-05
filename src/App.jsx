import { useState } from 'react'
import Header from './components/Header.jsx'
import TripOverview from './components/TripOverview.jsx'
import AddActivityForm from './components/AddActivityForm.jsx'
import DayCard from './components/DayCard.jsx'
import FlightDates from './components/FlightDates.jsx'
import HotelCard, { EMPTY_HOTEL } from './components/HotelCard.jsx'
import TripMap from './components/TripMap.jsx'
import Weather from './components/Weather.jsx'
import Notes from './components/Notes.jsx'
import useSharedState from './hooks/useSharedState.js'
import useDailyWeather from './hooks/useDailyWeather.js'
import { DEFAULT_LOCATION } from './utils/weather.js'
import sampleTrip from './data/sampleTrip.js'

const byTime = (a, b) => (a.time || '').localeCompare(b.time || '')

export default function App() {
  const [trip, setTrip, status] = useSharedState('trip', sampleTrip)
  // One weather place for both the Weather widget and the day-card badges
  const [weatherLocation, setWeatherLocation] = useSharedState('weatherLocation', DEFAULT_LOCATION)
  const dailyWeather = useDailyWeather(weatherLocation)
  const [hotel, setHotel, hotelStatus] = useSharedState('hotel', EMPTY_HOTEL)
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState(false)

  // Everyone named on any activity, offered as quick picks in "Who's going"
  const people = [
    ...new Set(trip.days.flatMap((day) => day.activities.flatMap((a) => a.people || []))),
  ]

  function addActivity(dayIndex, activity) {
    setTrip({
      ...trip,
      days: trip.days.map((day, i) =>
        i === dayIndex
          ? { ...day, activities: [...day.activities, activity].sort(byTime) }
          : day
      ),
    })
    setAdding(false)
  }

  function updateDay(dayIndex, changes) {
    setTrip({
      ...trip,
      days: trip.days.map((day, i) => (i === dayIndex ? { ...day, ...changes } : day)),
    })
  }

  function toggleEdit() {
    if (editing) {
      // Re-sort activities by time once editing is finished
      setTrip({
        ...trip,
        days: trip.days.map((day) => ({ ...day, activities: [...day.activities].sort(byTime) })),
      })
    }
    setAdding(false)
    setEditing(!editing)
  }

  return (
    <>
      <Header />
      <div className="layout">
        <aside className="side-panel">
          <FlightDates />
          <HotelCard hotel={hotel} setHotel={setHotel} status={hotelStatus} />
        </aside>
        <main className="main-content">
          <TripOverview trip={trip}>
            {!editing && (
              <button type="button" className="btn" onClick={() => setAdding(!adding)}>
                + Add
              </button>
            )}
            <button
              type="button"
              className={editing ? 'btn btn-primary' : 'btn'}
              onClick={toggleEdit}
            >
              {editing ? 'Done' : 'Edit'}
            </button>
          </TripOverview>

          {status === 'loading' && <p className="sync-note muted">Loading the shared trip…</p>}
          {status === 'error' && (
            <p className="sync-note sync-error">
              Can’t reach the shared trip right now. Changes might not be saved — check your
              connection and the Firestore rules.
            </p>
          )}
          {status === 'local' && (
            <p className="sync-note muted">
              Saving in this browser only. Fill in src/firebaseConfig.js to share with family.
            </p>
          )}

          {adding && (
            <AddActivityForm
              days={trip.days}
              people={people}
              onAdd={addActivity}
              onCancel={() => setAdding(false)}
            />
          )}

          <section className="days">
            {trip.days.map((day, i) => (
              <DayCard
                key={i}
                day={day}
                dayNumber={i + 1}
                people={people}
                weather={dailyWeather}
                weatherPlace={weatherLocation.name}
                editing={editing}
                onChange={(changes) => updateDay(i, changes)}
              />
            ))}
          </section>

          <Notes />
        </main>
        <aside className="side-panel side-panel-right">
          <TripMap trip={trip} hotel={hotel} />
          <Weather location={weatherLocation} setLocation={setWeatherLocation} />
        </aside>
      </div>
    </>
  )
}
