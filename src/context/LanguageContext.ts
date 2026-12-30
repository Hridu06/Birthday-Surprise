import { createContext } from 'react'
import type { InterfaceText } from '../data/interfaceText'
import type { BirthdayContent, Language } from '../types'

export interface LanguageValue {
  language: Language
  setLanguage: (language: Language) => void
  /** Everything from birthdayData.ts, in the chosen language. */
  content: BirthdayContent
  /** Headings, hints and button labels, in the chosen language. */
  text: InterfaceText
}

export const LanguageContext = createContext<LanguageValue | null>(null)
