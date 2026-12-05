import { useState } from 'react'
import useSharedState from '../hooks/useSharedState.js'
import { formatDate } from '../utils/formatDate.js'

const emptyForm = { date: '', time: '', title: '' }

function sortByDateTime(list) {
  return [...list].sort((a, b) =>
    `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
  )
}

export default function FlightDates() {
  const [flights, setFlights] = useSharedState('flights', [])
  // null = form closed, 'new' = adding, otherwise the id being edited
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  function startAdd() {
    setForm(emptyForm)
    setEditingId('new')
  }

  function startEdit(flight) {
    setForm({ date: flight.date, time: flight.time, title: flight.title })
    setEditingId(flight.id)
  }

  function cancel() {
    setEditingId(null)
    setForm(emptyForm)
  }

  function save(e) {
    e.preventDefault()
    if (!form.date || !form.title.trim()) return
    const entry = { ...form, title: form.title.trim() }
    if (editingId === 'new') {
      setFlights(sortByDateTime([...flights, { ...entry, id: crypto.randomUUID() }]))
    } else {
      setFlights(
        sortByDateTime(flights.map((f) => (f.id === editingId ? { ...f, ...entry } : f)))
      )
    }
    cancel()
  }

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const formEl = (
    <form className="panel-form" onSubmit={save}>
      <label>
        Title
        <input
          type="text"
          value={form.title}
          onChange={update('title')}
          placeholder="e.g. JNB → MRU"
          required
          autoFocus
        />
      </label>
      <div className="panel-form-row">
        <label>
          Date
          <input type="date" value={form.date} onChange={update('date')} required />
        </label>
        <label>
          Time
          <input type="time" value={form.time} onChange={update('time')} />
        </label>
      </div>
      <div className="panel-form-actions">
        <button type="submit" className="btn btn-primary">Save</button>
        <button type="button" className="btn" onClick={cancel}>Cancel</button>
      </div>
    </form>
  )

  return (
    <section className="panel-card">
      <header className="panel-card-header">
        <h3>Flight dates</h3>
        {editingId === null && (
          <button type="button" className="btn btn-small" onClick={startAdd}>
            + Add
          </button>
        )}
      </header>

      {editingId === 'new' && formEl}

      {flights.length === 0 && editingId !== 'new' ? (
        <p className="muted">No flights yet.</p>
      ) : (
        <ul className="flight-list">
          {sortByDateTime(flights).map((flight) =>
            editingId === flight.id ? (
              <li key={flight.id}>{formEl}</li>
            ) : (
              <li key={flight.id} className="flight-item">
                <div>
                  <div className="flight-title">{flight.title}</div>
                  <div className="muted">
                    {formatDate(flight.date)}
                    {flight.time && ` · ${flight.time}`}
                  </div>
                </div>
                {editingId === null && (
                  <button
                    type="button"
                    className="btn btn-small btn-ghost"
                    onClick={() => startEdit(flight)}
                  >
                    Edit
                  </button>
                )}
              </li>
            )
          )}
        </ul>
      )}
    </section>
  )
}
