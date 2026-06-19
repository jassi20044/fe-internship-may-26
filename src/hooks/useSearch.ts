import { useState, useEffect, useRef } from 'react'
import type { Item } from '../types'

// Uncomment this import when you are ready to wire up the search logic:
import { searchItems } from '../services/mockApi'

export interface UseSearchReturn {
  query: string
  setQuery: (q: string) => void
  results: Item[]
  isLoading: boolean
  error: string | null
}

export function useSearch(): UseSearchReturn {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Item[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

const timeoutRef = useRef<number | null>(null)
const requestIdRef = useRef(0)

useEffect(() => {
  if (timeoutRef.current) {
    clearTimeout(timeoutRef.current)
  }

  // show all items when empty
  if (!query.trim()) {
    setResults([])
    setIsLoading(false)
    return
  }

  timeoutRef.current = window.setTimeout(async () => {
    const currentRequest = ++requestIdRef.current

    try {
      setIsLoading(true)
      setError(null)

      const data = await searchItems(query)

      if (currentRequest !== requestIdRef.current) {
        return
      }

      setResults(data)
    } catch {
      setError('Search failed')
    } finally {
      if (currentRequest === requestIdRef.current) {
        setIsLoading(false)
      }
    }
  }, 300)

  return () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
  }
}, [query])

  return { query, setQuery, results, isLoading, error }
}
