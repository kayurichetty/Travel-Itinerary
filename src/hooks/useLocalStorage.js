import { useEffect, useState } from 'react'

// Like useState, but persists the value in the browser's localStorage.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage unavailable (e.g. private mode) — ignore
    }
  }, [key, value])

  return [value, setValue]
}
