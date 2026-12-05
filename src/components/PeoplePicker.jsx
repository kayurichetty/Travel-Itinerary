import { useState } from 'react'

// Pick who's going: tap a known name to toggle it, or type a new one.
// `suggestions` are names already used elsewhere in the trip.
export default function PeoplePicker({ value = [], onChange, suggestions = [] }) {
  const [name, setName] = useState('')
  const options = [...new Set([...suggestions, ...value])].sort((a, b) => a.localeCompare(b))

  function toggle(person) {
    onChange(value.includes(person) ? value.filter((p) => p !== person) : [...value, person])
  }

  function addNew() {
    const person = name.trim()
    if (!person) return
    const existing = options.find((p) => p.toLowerCase() === person.toLowerCase())
    const chosen = existing || person
    if (!value.includes(chosen)) onChange([...value, chosen])
    setName('')
  }

  return (
    <div className="people-picker">
      {options.length > 0 && (
        <div className="people-chips">
          {options.map((person) => (
            <button
              key={person}
              type="button"
              className={value.includes(person) ? 'chip chip-on' : 'chip'}
              onClick={() => toggle(person)}
              aria-pressed={value.includes(person)}
            >
              {value.includes(person) ? '✓ ' : ''}
              {person}
            </button>
          ))}
        </div>
      )}
      <div className="people-add">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              addNew()
            }
          }}
          placeholder="Add a person"
          aria-label="Add a person"
        />
        <button type="button" className="btn btn-small" onClick={addNew}>
          Add
        </button>
      </div>
    </div>
  )
}
