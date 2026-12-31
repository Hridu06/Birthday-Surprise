import { Heart } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../../hooks/useAudio'
import { useJourney } from '../../hooks/useJourney'
import { useLanguage } from '../../hooks/useLanguage'
import { useSchedule } from '../../hooks/useSchedule'
import { useTypewriter } from '../../hooks/useTypewriter'
import { QuietButton } from '../common/QuietButton'
import { TagButton } from '../common/TagButton'

function Envelope({ opening, onOpen }: { opening: boolean; onOpen: () => void }) {
  const { letter } = useLanguage().text
  return (
    <motion.div
      className="stage gap-[clamp(2rem,7dvh,4rem)] text-center"
      exit={{ opacity: 0, y: 120 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div animate={{ opacity: opening ? 0 : 1 }}>
        <h1 className="font-display text-[clamp(2rem,6vw,4rem)] leading-tight">{letter.title}</h1>
        <p className="mt-3 text-lg text-snow/80">{letter.hint}</p>
      </motion.div>

      <button
        type="button"
        aria-label={letter.open}
        onClick={onOpen}
        className={`relative aspect-3/2 w-[min(84vw,58dvh,30rem)] perspective-distant ${opening ? '' : 'animate-float'}`}
      >
        <span className="absolute inset-0 rounded-lg bg-[#a99bd6] shadow-[0_30px_80px_#050816b3]" />
        <motion.span
          className="absolute inset-x-[5%] top-[6%] bottom-[6%] rounded bg-snow"
          initial={false}
          animate={{ y: opening ? '-58%' : '0%' }}
          transition={{ duration: 0.8, delay: opening ? 0.6 : 0, ease: 'easeOut' }}
        />
        <svg viewBox="0 0 300 200" className="absolute inset-0 size-full">
          <path d="M0 8L128 108Q150 124 172 108L300 8V192Q300 200 292 200H8Q0 200 0 192Z" fill="#DDD4F5" />
          <path d="M3 197L124 104M297 197L176 104" stroke="#B9ACE0" strokeWidth="1.5" />
        </svg>
        <motion.span
          className="absolute inset-x-0 top-0 h-[64%] origin-top"
          initial={false}
          animate={{ rotateX: opening ? 180 : 0, zIndex: opening ? -1 : 1 }}
          transition={{ duration: 0.6, ease: 'easeInOut', zIndex: { delay: 0.3, duration: 0 } }}
        >
          <svg viewBox="0 0 300 128" preserveAspectRatio="none" className="size-full overflow-visible drop-shadow-[0_3px_4px_#4c1d9566]">
            <path d="M8 0H292Q300 0 297 7L166 118Q150 132 134 118L3 7Q0 0 8 0Z" fill="#EDE7FB" />
          </svg>
        </motion.span>
        <motion.span
          className="absolute top-[58%] left-1/2 z-2 grid aspect-square w-[19%] -translate-1/2 place-items-center"
          initial={false}
          animate={opening ? { scale: 1.7, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.35 }}
        >
          <span className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-gold" />
          <span className="absolute inset-0 rounded-[48%_52%_55%_45%/52%_46%_54%_48%] bg-gold shadow-[inset_0_0_0_5px_#d99a0b,0_4px_12px_#4c1d9580]" />
          <Heart className="relative size-2/5 fill-[#8a5a00] text-[#8a5a00]" />
        </motion.span>
      </button>
    </motion.div>
  )
}

function LetterPaper() {
  const { complete, goNext } = useJourney()
  const { content, text } = useLanguage()
  const { salutation, paragraphs, signOff, signature } = content.letter
  const fullText = [salutation, ...paragraphs, `${signOff}\n${signature}`].join('\n\n')
  const reduced = useReducedMotion()
  const { typed, remaining, done, finish } = useTypewriter(fullText, { instant: reduced ?? false })
  const paper = useRef<HTMLDivElement>(null)
  const caret = useRef<HTMLSpanElement>(null)

  // Keep the line being written in view.
  useEffect(() => {
    if (!paper.current || !caret.current || done) return
    const bottom = caret.current.offsetTop + 90 - paper.current.clientHeight
    if (bottom > paper.current.scrollTop) paper.current.scrollTop = bottom
  }, [typed, done])

  useEffect(() => {
    if (done) complete()
  }, [done, complete])

  return (
    <motion.div className="stage gap-6" initial={{ opacity: 0, y: 90 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
      <div
        ref={paper}
        role="region"
        aria-label={text.letter.label}
        tabIndex={0}
        className="relative max-h-[calc(100dvh-15.5rem)] min-h-48 w-full max-w-2xl -rotate-[0.6deg] overflow-y-auto rounded-sm bg-snow [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-[clamp(1.5rem,6vw,4rem)] py-[clamp(1.5rem,5vw,3rem)] text-[#1e2a4a] shadow-[0_30px_90px_#050816b3]"
      >
        <p className="sr-only">{fullText}</p>
        <p aria-hidden className="font-hand text-[clamp(1.5rem,4vw,1.9rem)] leading-[1.35] whitespace-pre-line">
          {typed}
          <span ref={caret} />
          <span className="opacity-0">{remaining}</span>
        </p>
      </div>
      {done ? (
        <TagButton onClick={goNext} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {text.letter.continue}
        </TagButton>
      ) : (
        <QuietButton onClick={finish} className="min-h-14">
          {text.letter.showAll}
        </QuietButton>
      )}
    </motion.div>
  )
}

export function PersonalLetter() {
  const { play } = useAudio()
  const schedule = useSchedule()
  const [phase, setPhase] = useState<'sealed' | 'opening' | 'reading'>('sealed')

  const open = () => {
    if (phase !== 'sealed') return
    setPhase('opening')
    play('open')
    schedule(() => setPhase('reading'), 1700)
  }

  return (
    <AnimatePresence mode="wait">
      {phase === 'reading' ? (
        <LetterPaper key="paper" />
      ) : (
        <Envelope key="envelope" opening={phase === 'opening'} onOpen={open} />
      )}
    </AnimatePresence>
  )
}
