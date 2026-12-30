import { use } from 'react'
import { JourneyContext } from '../context/JourneyContext'

export function useJourney() {
  const journey = use(JourneyContext)
  if (!journey) throw new Error('useJourney must be used inside JourneyProvider')
  return journey
}
