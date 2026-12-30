import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { candles } from '../../data/candles'
import { useAudio } from '../../hooks/useAudio'
import { useJourney } from '../../hooks/useJourney'
import { useLanguage } from '../../hooks/useLanguage'
import { useSchedule } from '../../hooks/useSchedule'
import { burst, cannons } from '../../utils/confetti'
import { Cake } from '../animations/Cake'
import { TagButton } from '../common/TagButton'

type Phase = 'wish' | 'cut' | 'cutting' | 'done'

export function BirthdayCake() {
  const { complete, goNext } = useJourney()
  const { play } = useAudio()
  const schedule = useSchedule()
  const [lit, setLit] = useState<boolean[]>(() => Array(candles.length).fill(true))
  const [phase, setPhase] = useState<Phase>('wish')
  const { cake } = useLanguage().text
  const copy: Record<Phase, { title: string; hint: string }> = {
    wish: { title: cake.wishTitle, hint: cake.wishHint },
    cut: { title: cake.cutTitle, hint: cake.cutHint },
    cutting: { title: cake.cutTitle, hint: cake.cuttingHint },
    done: { title: cake.doneTitle, hint: cake.doneHint },
  }
  const litCount = lit.filter(Boolean).length
  const glow = litCount / candles.length

  const updateCandles = (next: boolean[]) => {
    setLit(next)
    if (!next.some(Boolean)) schedule(() => setPhase('cut'), 1300)
  }

  const blowOne = (index: number) => {
    if (!lit[index]) return
    play('blow')
    updateCandles(lit.map((on, i) => on && i !== index))
  }

  const blowAll = () => {
    if (!glow) return
    play('blow')
    updateCandles(lit.map(() => false))
  }

  const cut = () => {
    if (phase !== 'cut') return
    setPhase('cutting')
    schedule(() => {
      setPhase('done')
      complete()
      play('celebrate')
      cannons(100)
      schedule(() => burst(0.5, 0.4, 110), 600)
    }, 650)
  }

  return (
    <div className="stage gap-[clamp(1rem,3dvh,2rem)]">
      {/* Candlelight fills the room, and leaves with the flames */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(55%_50%_at_50%_48%,#fbbf2466,#f59e0b1f_55%,transparent_80%)]"
        initial={false}
        animate={{ opacity: glow }}
        transition={{ duration: 1.1 }}
      />

      <div className="relative min-h-28 text-center" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={copy[phase].title}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
          >
            <h1 className="mx-auto max-w-2xl font-display text-[clamp(1.9rem,min(5.5vw,7dvh),3.75rem)] leading-tight">
              {copy[phase].title}
            </h1>
            <p className="mt-2 text-snow/80 md:text-lg">{copy[phase].hint}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative w-[min(92vw,68dvh,40rem)]">
        {/* The cake sits left of centre in its drawing to leave room for the served slice */}
        <motion.div
          initial={false}
          animate={{ x: phase === 'done' ? '0%' : '10.7%' }}
          transition={{ duration: 0.8 }}
        >
          <Cake
            label={phase === 'done' ? cake.cutLabel : cake.candlesLabel(litCount)}
            lit={lit} cut={phase === 'done'} onCandle={blowOne} className="w-full" />
        </motion.div>

        <AnimatePresence>
          {(phase === 'cut' || phase === 'cutting') && (
            <motion.div
              aria-hidden
              className="absolute top-[-6%] left-[45%] w-[10%] cursor-grab touch-none active:cursor-grabbing"
              drag={phase === 'cut' ? 'y' : false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.7 }}
              onDragEnd={(_, { offset }) => {
                if (offset.y > 40) cut()
              }}
              onTap={cut}
              initial={{ opacity: 0, y: -60 }}
              animate={phase === 'cutting' ? { opacity: 1, y: '62%' } : { opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -60 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            >
              <svg viewBox="0 0 60 260" className="w-full overflow-visible drop-shadow-xl">
                <rect x="17" y="0" width="26" height="92" rx="12" fill="#7C3AED" />
                <circle cx="30" cy="22" r="4" fill="#FBBF24" />
                <circle cx="30" cy="68" r="4" fill="#FBBF24" />
                <rect x="13" y="88" width="34" height="10" rx="4" fill="#FBBF24" />
                <path d="M16 98H44V212Q44 240 20 254Q16 240 16 212Z" fill="#E2E8F0" />
                <path d="M16 98H26V246L20 254Q16 240 16 212Z" fill="#F8FAFC" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative h-14">
        {phase === 'wish' && (
          <TagButton onClick={blowAll} disabled={!glow}>
            {cake.blow}
          </TagButton>
        )}
        {(phase === 'cut' || phase === 'cutting') && (
          <TagButton onClick={cut} disabled={phase === 'cutting'}>
            {cake.cut}
          </TagButton>
        )}
        {phase === 'done' && <TagButton onClick={goNext}>{cake.next}</TagButton>}
      </div>
    </div>
  )
}
