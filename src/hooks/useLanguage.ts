import { use } from 'react'
import { LanguageContext } from '../context/LanguageContext'

export function useLanguage() {
  const language = use(LanguageContext)
  if (!language) throw new Error('useLanguage must be used inside LanguageProvider')
  return language
}
