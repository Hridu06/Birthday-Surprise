import { motion } from 'motion/react'
import { useState } from 'react'
import { useAudio } from '../../hooks/useAudio'
import { useJourney } from '../../hooks/useJourney'
import { useLanguage } from '../../hooks/useLanguage'
import { useSchedule } from '../../hooks/useSchedule'
import { burst, starBurst } from '../../utils/confetti'
import { GiftBox } from '../animations/GiftBox'
import { Sparkles } from '../animations/Sparkles'
import { TagButton } from '../common/TagButton'

export function WelcomeSurprise() {
  const { goNext } = useJourney()
  const { play } = useAudio()
  const { welcome } = useLanguage().text
  const schedule = useSchedule()
  const [opening, setOpening] = useState(false)

  const open = () => {
    if (opening) return
    setOpening(true)
    play('open')
    schedule(() => {
      starBurst(0.5, 0.5)
      burst(0.5, 0.5, 70)
    }, 450)
    schedule(goNext, 1900)
  }

  const fade = { opacity: opening ? 0 : 1, y: opening ? -16 : 0 }

  return (
    <div className="stage gap-[clamp(1.25rem,4dvh,2.75rem)] text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={fade} transition={{ duration: 0.7 }}>
        <h1 className="mx-auto max-w-3xl font-display text-[clamp(2.2rem,min(7vw,9dvh),4.75rem)] leading-[1.06]">
          {welcome.title}
        </h1>
        <p className="mt-4 text-lg text-snow/80 md:text-xl">{welcome.subtitle}</p>
      </motion.div>

      <motion.div
        className="relative w-[min(64vw,42dvh,24rem)]"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1, scale: opening ? 1.18 : 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 12, delay: opening ? 0 : 0.3 }}
      >
        <Sparkles />
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={open}
          className={`block w-full ${opening ? '' : 'animate-float'}`}
        >
          <motion.span
            className="block"
            animate={opening ? { rotate: 0 } : { rotate: [0, -3, 3, -2, 2, 0] }}
            transition={opening ? undefined : { duration: 0.7, repeat: Infinity, repeatDelay: 3 }}
          >
            <GiftBox open={opening} className="w-full" />
          </motion.span>
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: opening ? 0 : 1 }} transition={{ delay: opening ? 0 : 0.8 }}>
        <TagButton onClick={open}>{welcome.open}</TagButton>
      </motion.div>
    </div>
  )
}
