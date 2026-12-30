import type { ComponentType } from 'react'
import { BirthdayCake } from '../components/chapters/BirthdayCake'
import { BirthdayWish } from '../components/chapters/BirthdayWish'
import { BrotherQuiz } from '../components/chapters/BrotherQuiz'
import { FinalCelebration } from '../components/chapters/FinalCelebration'
import { MemoryLane } from '../components/chapters/MemoryLane'
import { PersonalLetter } from '../components/chapters/PersonalLetter'
import { SecretGift } from '../components/chapters/SecretGift'
import { WelcomeSurprise } from '../components/chapters/WelcomeSurprise'

export interface Chapter {
  Component: ComponentType
  /** The light in the sky behind this chapter, as a CSS background. */
  sky: string
}

/** In story order. Their titles are in interfaceText.ts. */
export const chapters: Chapter[] = [
  {
    Component: WelcomeSurprise,
    sky: 'radial-gradient(90% 60% at 50% 105%, #7C3AED99, transparent 70%), linear-gradient(#0F172A, #1a1645)',
  },
  {
    Component: BirthdayWish,
    sky: 'radial-gradient(80% 70% at 12% 0%, #38BDF866, transparent 70%), radial-gradient(80% 70% at 95% 100%, #7C3AED88, transparent 70%), #0F172A',
  },
  {
    Component: BirthdayCake,
    sky: 'radial-gradient(70% 40% at 50% 100%, #7C3AED40, transparent 75%), linear-gradient(#0b1020, #141331)',
  },
  {
    Component: MemoryLane,
    sky: 'radial-gradient(120% 50% at 50% 110%, #38BDF859, transparent 70%), linear-gradient(#12183a, #15294d)',
  },
  {
    Component: BrotherQuiz,
    sky: 'conic-gradient(from 160deg at 50% -12%, transparent 0deg, #7C3AED80 14deg, #38BDF833 22deg, transparent 40deg), linear-gradient(#140f33, #0F172A)',
  },
  {
    Component: PersonalLetter,
    sky: 'radial-gradient(60% 50% at 50% 50%, #FBBF2426, transparent 75%), linear-gradient(#0F172A, #1c1838)',
  },
  {
    Component: SecretGift,
    sky: 'radial-gradient(60% 55% at 50% 52%, #7C3AEDB3, transparent 75%), #0d1024',
  },
  {
    Component: FinalCelebration,
    sky: 'linear-gradient(#070b18 20%, #1b1548 72%, #4c2a9e)',
  },
]
