import { motion } from 'motion/react'
import { useEffect, useState, type CSSProperties } from 'react'
import { useAudio } from '../../hooks/useAudio'
import { useJourney } from '../../hooks/useJourney'
import { useLanguage } from '../../hooks/useLanguage'
import { useSchedule } from '../../hooks/useSchedule'
import { toCharacters } from '../../utils/characters'
import { burst, cannons } from '../../utils/confetti'
import { formatBirthDate } from '../../utils/date'
import { Balloons } from '../animations/Balloons'
import { TagButton } from '../common/TagButton'

/** Lets the name shrink so its longest word fits the column and long names stay on screen. */
function sizeFor(words: string[]) {
  const longest = Math.max(...words.map((word) => toCharacters(word).length))
  return { '--fit': `${100 / (longest * 0.76)}cqw`, '--words': words.length } as CSSProperties
}

const pop = { type: 'spring', stiffness: 170, damping: 13 } as const

export function BirthdayWish() {
  const { goNext } = useJourney()
  const { play } = useAudio()
  const schedule = useSchedule()
  const { language, content, text } = useLanguage()
  const { brotherName, birthDate, birthDateNote, greeting, profilePhoto } = content
  const formattedDate = formatBirthDate(birthDate, language)
  const nameWords = brotherName.split(' ')
  const [celebrating, setCelebrating] = useState(false)

  useEffect(() => schedule(() => cannons(), 700), [schedule])

  const celebrate = () => {
    if (celebrating) return
    setCelebrating(true)
    play('celebrate')
    cannons(110)
    schedule(() => burst(0.5, 0.35, 120), 350)
    schedule(goNext, 1300)
  }

  return (
    <div className="stage">
      <Balloons />
      <div className="pointer-events-none relative flex w-full max-w-6xl flex-col items-center gap-[clamp(1.25rem,3dvh,4rem)] lg:flex-row lg:justify-center lg:gap-16">
        <motion.div
          className="relative shrink-0"
          initial={{ opacity: 0, y: 60, rotate: -6 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ ...pop, delay: 0.25 }}
        >
          <div aria-hidden className="absolute inset-0 translate-x-3 -translate-y-3 rounded-t-full border-2 border-gold" />
          <img
            src={profilePhoto.src}
            alt={profilePhoto.alt}
            style={{ objectPosition: profilePhoto.position }}
            className={`relative aspect-4/5 rounded-t-full object-cover shadow-[0_20px_60px_#7c3aed80] lg:h-[min(60dvh,32rem)] ${formattedDate ? 'h-[min(23dvh,22rem)]' : 'h-[min(30dvh,22rem)]'}`}
          />
        </motion.div>

        <div className="@container w-full text-center lg:max-w-xl lg:flex-1 lg:text-left">
          <h1 className="font-display leading-[0.98]">
            <motion.span
              className="block text-[clamp(1.9rem,5vw,3.5rem)]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              {text.birthday.greeting}
            </motion.span>{' '}
            <span
              className="mt-1 block text-[length:min(13vw,var(--fit),17dvh/var(--words))] text-gold wrap-anywhere lg:text-[length:min(7.5rem,var(--fit),36dvh/var(--words))]"
              style={sizeFor(nameWords)}
            >
              {nameWords.map((word, i) => (
                <motion.span
                  key={i}
                  className="mr-[0.22em] inline-block last:mr-0"
                  initial={{ opacity: 0, scale: 0.4, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ ...pop, delay: 0.7 + i * 0.18 }}
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.8 }}>
            <p className="mx-auto mt-4 max-w-md text-base text-snow/85 md:text-lg lg:mx-0">{greeting}</p>
            {formattedDate && (
              <p className="mt-2 text-balance font-hand text-xl leading-tight text-sky md:text-2xl">
                {formattedDate}, {birthDateNote}
              </p>
            )}
            <TagButton onClick={celebrate} className="pointer-events-auto mt-4 md:mt-9">
              {text.birthday.celebrate}
            </TagButton>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
