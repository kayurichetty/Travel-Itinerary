import { useState } from 'react'
import useSharedState from '../hooks/useSharedState.js'

const TOPICS = [
  { key: 'food', label: 'Food', placeholder: 'Restaurants, street food, dishes to try…' },
  { key: 'markets', label: 'Markets', placeholder: 'Markets, shops, souvenirs…' },
  { key: 'activities', label: 'Activities', placeholder: 'Tours, beaches, hikes, day trips…' },
  { key: 'general', label: 'General', placeholder: 'Anything else: packing, reminders, ideas…' },
]

const EMPTY = { food: '', markets: '', activities: '', general: '' }

// Older versions stored the notes as one plain string — keep that under General.
function normalize(value) {
  if (typeof value === 'string') return { ...EMPTY, general: value }
  return { ...EMPTY, ...(value || {}) }
}

// Shared scratchpad with a tab per topic. Everyone edits the same notes;
// changes are only sent when Save is clicked.
export default function Notes() {
  const [stored, setStored, status] = useSharedState('notes', EMPTY)
  const notes = normalize(stored)

  const [tab, setTab] = useState('food')
  // Unsaved edits, per topic: { food: 'text…' }
  const [drafts, setDrafts] = useState({})
  // The shared text of each topic when you started editing it
  const [bases, setBases] = useState({})
  const [savedAt, setSavedAt] = useState(null)

  const isDirty = (key) => key in drafts && drafts[key] !== notes[key]
  const anyDirty = TOPICS.some((t) => isDirty(t.key))
  const topic = TOPICS.find((t) => t.key === tab)
  const text = drafts[tab] ?? notes[tab]
  const otherChanged = tab in drafts && notes[tab] !== bases[tab]

  function edit(value) {
    if (!(tab in bases)) setBases({ ...bases, [tab]: notes[tab] })
    setDrafts({ ...drafts, [tab]: value })
  }

  // Saves every topic with unsaved changes, on top of the latest shared notes,
  // so other people's edits to the other topics are kept.
  function save() {
    if (!anyDirty) return
    setStored({ ...notes, ...drafts })
    setDrafts({})
    setBases({})
    setSavedAt(new Date())
  }

  function discard() {
    const { [tab]: _d, ...restDrafts } = drafts
    const { [tab]: _b, ...restBases } = bases
    setDrafts(restDrafts)
    setBases(restBases)
  }

  return (
    <section className="notes-card">
      <header className="panel-card-header">
        <h3>Notes</h3>
        <span className="muted notes-status">
          {status === 'error' ? (
            <span className="notes-error">Couldn’t save. Check the Firestore rules.</span>
          ) : status === 'loading'
            ? 'Loading…'
            : anyDirty
              ? 'Unsaved changes'
              : savedAt
                ? `Saved ${savedAt.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}`
                : ''}
        </span>
      </header>

      <div className="notes-tabs" role="tablist" aria-label="Note topics">
        {TOPICS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            className={tab === t.key ? 'notes-tab notes-tab-active' : 'notes-tab'}
            onClick={() => setTab(t.key)}
          >
            {t.label}
            {isDirty(t.key) && <span className="notes-dot" title="Unsaved changes" />}
          </button>
        ))}
      </div>

      <textarea
        className="notes-text"
        role="tabpanel"
        aria-label={`${topic.label} notes`}
        value={text}
        onChange={(e) => edit(e.target.value)}
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault()
            save()
          }
        }}
        placeholder={topic.placeholder}
        rows={8}
      />
      {otherChanged && (
        <p className="muted notes-warning">
          Someone else changed the {topic.label} notes while you were typing. Saving will replace
          their version.
        </p>
      )}
      <div className="panel-form-actions">
        <button type="button" className="btn btn-primary" onClick={save} disabled={!anyDirty}>
          Save notes
        </button>
        {isDirty(tab) && (
          <button type="button" className="btn" onClick={discard}>
            Discard {topic.label} changes
          </button>
        )}
      </div>
    </section>
  )
}
