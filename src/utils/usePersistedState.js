import { useEffect, useState } from 'react'

const PREFIX = 'kalkulator-prskanja:'

function load(key, initial) {
  try {
    const stored = localStorage.getItem(PREFIX + key)
    if (stored === null) return initial
    const value = JSON.parse(stored)
    // Odbacuje sačuvanu vrednost pogrešnog tipa (npr. iz starije verzije stranice).
    const sameType = Array.isArray(initial) ? Array.isArray(value) : typeof value === typeof initial
    return sameType ? value : initial
  } catch {
    return initial
  }
}

// useState koji pamti vrednost u pregledaču, da unos preživi osvežavanje stranice.
export function usePersistedState(key, initial) {
  const [value, setValue] = useState(() => load(key, initial))
  useEffect(() => {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value))
    } catch {
      // Privatni režim ili pun prostor: kalkulator radi i bez pamćenja.
    }
  }, [key, value])
  return [value, setValue]
}
