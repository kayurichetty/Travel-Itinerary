import Header from './components/Header.jsx'
import TripOverview from './components/TripOverview.jsx'
import DayCard from './components/DayCard.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'
import sampleTrip from './data/sampleTrip.js'

export default function App() {
  const [trip] = useLocalStorage('trip', sampleTrip)

  return (
    <>
      <Header />
      <main className="container">
        <TripOverview trip={trip} />
        <section className="days">
          {trip.days.map((day, i) => (
            <DayCard key={day.date} day={day} dayNumber={i + 1} />
          ))}
        </section>
      </main>
    </>
  )
}
