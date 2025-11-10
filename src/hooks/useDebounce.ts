import { useState, useEffect } from "react"

export function useDebounce<T>(value: T, delay = 300):T {

  const [deboucedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    /* Ставлю delay, через которое обновится value поиска */
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      /* Очищение timeout */
      clearTimeout(handler)
    }
  }, [value, delay]
)
  return deboucedValue
}
