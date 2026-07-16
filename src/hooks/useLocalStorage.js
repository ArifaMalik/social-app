import { useState, useEffect, useCallback } from 'react'

/**
 * Generic hook that keeps a piece of state in sync with a localStorage key.
 * Accepts a raw key (not one of the app's structured keys) — useful for
 * simple preferences like dark mode, or feature flags.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw !== null ? JSON.parse(raw) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (err) {
      console.error(`useLocalStorage: failed to persist "${key}"`, err)
    }
  }, [key, value])

  const remove = useCallback(() => {
    localStorage.removeItem(key)
    setValue(initialValue)
  }, [key, initialValue])

  return [value, setValue, remove]
}
