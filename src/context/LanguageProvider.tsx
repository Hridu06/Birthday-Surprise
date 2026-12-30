import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { birthdayData } from '../data/birthdayData'
import { interfaceText } from '../data/interfaceText'
import type { BirthdayContent, Language } from '../types'
import { localize } from '../utils/localize'
import { readStorage, writeStorage } from '../utils/storage'
import { LanguageContext, type LanguageValue } from './LanguageContext'

const STORAGE_KEY = 'birthday-language'

const contents: Record<Language, BirthdayContent> = {
  en: localize<BirthdayContent>(birthdayData, 'en'),
  bn: localize<BirthdayContent>(birthdayData, 'bn'),
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() =>
    readStorage<string>(STORAGE_KEY) === 'bn' ? 'bn' : 'en',
  )

  useEffect(() => {
    writeStorage(STORAGE_KEY, language)
    // Screen readers and the Bangla type rules in index.css both follow this attribute.
    document.documentElement.lang = language
    document.title = interfaceText[language].pageTitle
  }, [language])

  const value = useMemo<LanguageValue>(
    () => ({ language, setLanguage, content: contents[language], text: interfaceText[language] }),
    [language],
  )

  return <LanguageContext value={value}>{children}</LanguageContext>
}
