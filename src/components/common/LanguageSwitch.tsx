import { useLanguage } from '../../hooks/useLanguage'
import type { Language } from '../../types'

const languages: { code: Language; label: string; name: string }[] = [
  { code: 'bn', label: 'BN', name: 'বাংলা' },
  { code: 'en', label: 'EN', name: 'English' },
]

export function LanguageSwitch() {
  const { language, setLanguage, text } = useLanguage()
  return (
    <div role="group" aria-label={text.controls.language} className="mr-1 flex items-center">
      {languages.map(({ code, label, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={name}
          aria-pressed={language === code}
          title={name}
          onClick={() => setLanguage(code)}
          className="group grid h-11 w-10 place-items-center"
        >
          <span
            className={`grid h-7 w-9 place-items-center rounded-full text-xs font-bold transition ${
              language === code ? 'bg-gold text-navy' : 'text-snow/75 group-hover:bg-snow/10 group-hover:text-snow'
            }`}
          >
            {label}
          </span>
        </button>
      ))}
    </div>
  )
}
