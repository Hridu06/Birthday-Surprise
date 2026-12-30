import type { Language } from '../types'

/** Formats YYYY-MM-DD as "14 March 2012" or "১৪ মার্চ, ২০১২". Returns null if it is not a valid date. */
export function formatBirthDate(value: string | null, language: Language) {
  if (!value) return null
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleDateString(language === 'bn' ? 'bn-BD' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
