import { useEffect, useMemo, useState } from 'react'
import { toCharacters } from '../utils/characters'

export function useTypewriter(text: string, { instant = false, speed = 28 } = {}) {
  const characters = useMemo(() => toCharacters(text), [text])
  // Infinity marks a finished text, so it stays finished if the language changes.
  const [count, setCount] = useState(instant ? Infinity : 0)
  const length = characters.length
  const done = count === Infinity

  useEffect(() => {
    if (done) return
    const id = window.setInterval(() => setCount((c) => (c + 1 >= length ? Infinity : c + 1)), speed)
    return () => window.clearInterval(id)
  }, [done, length, speed])

  return {
    typed: characters.slice(0, count).join(''),
    remaining: characters.slice(count).join(''),
    done,
    finish: () => setCount(Infinity),
  }
}
