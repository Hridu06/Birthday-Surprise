import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { readStorage, writeStorage } from '../utils/storage'
import { JourneyContext, type JourneyValue } from './JourneyContext'

const STORAGE_KEY = 'birthday-journey'
/** Ignore repeat navigation while a chapter transition is still playing. */
const TRANSITION_LOCK_MS = 900

interface Progress {
  current: number
  unlocked: number
}

function loadProgress(total: number): Progress {
  const saved = readStorage<Partial<Progress>>(STORAGE_KEY)
  const toIndex = (value: unknown, max: number) =>
    Number.isInteger(value) ? Math.min(Math.max(value as number, 0), max) : 0
  const unlocked = toIndex(saved?.unlocked, total - 1)
  return { unlocked, current: toIndex(saved?.current, unlocked) }
}

export function JourneyProvider({ total, children }: { total: number; children: ReactNode }) {
  const [progress, setProgress] = useState(() => loadProgress(total))
  const lastMove = useRef(-Infinity)
  const { current, unlocked } = progress

  useEffect(() => writeStorage(STORAGE_KEY, progress), [progress])

  const move = useCallback((update: (previous: Progress) => Progress) => {
    const now = performance.now()
    if (now - lastMove.current < TRANSITION_LOCK_MS) return
    lastMove.current = now
    setProgress(update)
  }, [])

  const complete = useCallback(
    () =>
      setProgress((p) => ({
        ...p,
        unlocked: Math.max(p.unlocked, Math.min(p.current + 1, total - 1)),
      })),
    [total],
  )

  const goNext = useCallback(
    () =>
      move((p) => {
        const next = Math.min(p.current + 1, total - 1)
        return { current: next, unlocked: Math.max(p.unlocked, next) }
      }),
    [move, total],
  )

  const goTo = useCallback(
    (index: number) => move((p) => (index <= p.unlocked ? { ...p, current: index } : p)),
    [move],
  )

  const restart = useCallback(() => move(() => ({ current: 0, unlocked: 0 })), [move])

  const value = useMemo<JourneyValue>(
    () => ({
      current,
      unlocked,
      total,
      isComplete: unlocked > current,
      complete,
      goNext,
      goTo,
      restart,
    }),
    [current, unlocked, total, complete, goNext, goTo, restart],
  )

  return <JourneyContext value={value}>{children}</JourneyContext>
}
