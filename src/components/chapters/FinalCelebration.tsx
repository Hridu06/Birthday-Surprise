import { motion } from 'motion/react'
import { useEffect } from 'react'
import { useAudio } from '../../hooks/useAudio'
import { useJourney } from '../../hooks/useJourney'
import { useLanguage } from '../../hooks/useLanguage'
import { useSchedule } from '../../hooks/useSchedule'
import { cannons } from '../../utils/confetti'
import { Fireworks } from '../animations/Fireworks'
import { TagButton } from '../common/TagButton'

/** Two brothers on a hill, watching the sky. */
function BrothersOnTheHill() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[30dvh]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute bottom-0 h-3/5 w-full">
        <path d="M0 100V62Q50 -34 100 62V100Z" fill="#070B16" />
      </svg>
      <svg viewBox="150 40 104 112" className="absolute bottom-[46%] left-1/2 h-[54%] -translate-x-1/2 fill-[#070B16]">
        <circle cx="178" cy="78" r="15" />
        <path d="M156 152C154 118 162 98 178 96C194 98 202 118 200 152Z" />
        <circle cx="222" cy="95" r="12.5" />
        <path d="M205 152C203 126 210 111 222 109C234 111 241 126 239 152Z" />
        <path d="M184 106Q212 108 234 124" stroke="#070B16" strokeWidth="9" strokeLinecap="round" fill="none" />
        <path d="M222 62L231 86Q222 82 213 86Z" fill="#FBBF24" />
        <circle cx="222" cy="61" r="3" fill="#F8FAFC" />
      </svg>
    </div>
  )
}

export function FinalCelebration() {
  const { restart } = useJourney()
  const { play } = useAudio()
  const { content, text } = useLanguage()
  const { quote, wish } = content.finale
  const words = quote.split(' ')
  const schedule = useSchedule()
  const wishDelay = 1 + words.length * 0.22

  useEffect(() => schedule(() => cannons(100), 1000 * wishDelay), [schedule, wishDelay])

  return (
    <div className="stage overflow-clip pb-[32dvh]! text-center">
      <Fireworks onBoom={() => play('firework')} />
      <BrothersOnTheHill />
      <div className="pointer-events-none relative">
        <h1 className="mx-auto max-w-5xl font-display text-[clamp(2rem,min(6.4vw,9dvh),5rem)] leading-[1.1] [text-shadow:0_2px_24px_#070b18]">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 + i * 0.22, duration: 0.8 }}
            >
              {word}{' '}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="mt-5 font-hand text-[clamp(2.2rem,6vw,4rem)] leading-none font-bold text-gold"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 130, damping: 11, delay: wishDelay }}
        >
          {wish}
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: wishDelay + 1 }}>
          <TagButton onClick={restart} className="pointer-events-auto mt-7">
            {text.finale.replay}
          </TagButton>
        </motion.div>
      </div>
    </div>
  )
}
