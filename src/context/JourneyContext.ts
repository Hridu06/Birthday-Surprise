import { createContext } from 'react'

export interface JourneyValue {
  /** Index of the chapter on screen. */
  current: number
  /** Index of the furthest chapter that may be opened. */
  unlocked: number
  total: number
  /** True once the chapter on screen has been finished, now or on an earlier visit. */
  isComplete: boolean
  /** Unlocks the next chapter without leaving this one. */
  complete: () => void
  goNext: () => void
  goTo: (index: number) => void
  restart: () => void
}

export const JourneyContext = createContext<JourneyValue | null>(null)
