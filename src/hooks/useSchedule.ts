import { useCallback, useEffect, useRef } from 'react'

/** Returns a setTimeout that is cancelled automatically when the component unmounts. */
export function useSchedule() {
  const timers = useRef(new Set<number>())

  useEffect(() => {
    const pending = timers.current
    return () => {
      pending.forEach(clearTimeout)
      pending.clear()
    }
  }, [])

  return useCallback((callback: () => void, delay: number) => {
    const id = window.setTimeout(() => {
      timers.current.delete(id)
      callback()
    }, delay)
    timers.current.add(id)
  }, [])
}
