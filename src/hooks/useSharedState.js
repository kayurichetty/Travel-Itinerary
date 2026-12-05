import { useCallback, useEffect, useRef, useState } from 'react'
import { doc, onSnapshot, setDoc } from 'firebase/firestore'
import { db, COLLECTION } from '../firebase.js'
import useLocalStorage from './useLocalStorage.js'

// Like useState, but the value is stored in Firestore and shared live with
// everyone who opens the site. Each key is one document: travel-itinerary/{key}
// with the data in its `value` field. The first time a key is used, the
// document is created from initialValue.
function useFirestoreState(key, initialValue) {
  const [value, setValue] = useState(initialValue)
  const [status, setStatus] = useState('loading') // loading | ready | error
  const valueRef = useRef(value)
  const initialRef = useRef(initialValue)

  useEffect(() => {
    const ref = doc(db, COLLECTION, key)
    return onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          valueRef.current = snap.data().value
          setValue(snap.data().value)
        } else {
          setDoc(ref, { value: initialRef.current }).catch(() => setStatus('error'))
        }
        setStatus('ready')
      },
      () => setStatus('error')
    )
  }, [key])

  const update = useCallback(
    (next) => {
      const resolved = typeof next === 'function' ? next(valueRef.current) : next
      valueRef.current = resolved
      setValue(resolved)
      setDoc(doc(db, COLLECTION, key), { value: resolved }).catch(() => setStatus('error'))
    },
    [key]
  )

  return [value, update, status]
}

function useLocalState(key, initialValue) {
  // Prefixed so it never picks up data saved by older versions of the site
  const [value, setValue] = useLocalStorage(`shared-${key}`, initialValue)
  return [value, setValue, 'local']
}

// Uses Firestore once firebaseConfig.js is filled in, otherwise this browser's localStorage.
const useSharedState = db ? useFirestoreState : useLocalState

export default useSharedState
