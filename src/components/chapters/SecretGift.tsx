import { AnimatePresence, motion, useAnimationControls } from 'motion/react'
import { useState } from 'react'
import { useAudio } from '../../hooks/useAudio'
import { useJourney } from '../../hooks/useJourney'
import { useLanguage } from '../../hooks/useLanguage'
import { useSchedule } from '../../hooks/useSchedule'
import { cannons, starBurst } from '../../utils/confetti'
import { GiftBox } from '../animations/GiftBox'
import { Sparkles } from '../animations/Sparkles'
import { TagButton } from '../common/TagButton'

const TAPS_NEEDED = 3

export function SecretGift() {
  const { complete, goNext } = useJourney()
  const { play, pauseMusic, startMusic } = useAudio()
  const { content, text } = useLanguage()
  const { title, message, media } = content.gift
  const schedule = useSchedule()
  const shake = useAnimationControls()
  const [taps, setTaps] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const open = taps >= TAPS_NEEDED

  const tap = () => {
    if (open) return
    const next = taps + 1
    setTaps(next)
    const force = next * 5
    void shake.start({
      rotate: [0, -force, force, -force, force, 0],
      scale: [1, 1.05 + next * 0.03, 1],
      transition: { duration: 0.5 },
    })
    if (next < TAPS_NEEDED) {
      play('tap')
      return
    }
    play('open')
    schedule(() => starBurst(0.5, 0.55), 350)
    schedule(() => {
      setRevealed(true)
      complete()
      play('celebrate')
      starBurst(0.5, 0.4)
      cannons()
    }, 1500)
  }

  return (
    <div className="stage overflow-clip text-center">
      {/* Slow rays of light, brighter with every tap */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 size-[170vmax] -translate-1/2 mask-[radial-gradient(closest-side,#000,transparent_70%)]"
        initial={false}
        animate={{ opacity: revealed ? 0.55 : taps * 0.14 }}
        transition={{ duration: 0.8 }}
      >
        <div className="size-full animate-orbit rounded-full bg-[repeating-conic-gradient(#fbbf2459_0deg_9deg,transparent_9deg_24deg)] [animation-duration:80s]" />
      </motion.div>

      <AnimatePresence mode="wait">
        {revealed ? (
          <motion.div
            key="gift"
            className="relative flex max-w-3xl flex-col items-center"
            initial={{ opacity: 0, scale: 0.5, y: 80 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 110, damping: 14 }}
          >
            <Sparkles count={22} />
            {media?.type === 'image' && (
              <img
                src={media.src}
                alt={media.alt}
                className="relative mb-5 max-h-[33dvh] md:mb-7 md:max-h-[42dvh] max-w-full rounded-2xl shadow-[0_24px_80px_#050816cc]"
              />
            )}
            {media?.type === 'video' && (
              <video
                src={media.src}
                poster={media.poster}
                aria-label={media.label}
                controls
                playsInline
                onPlay={pauseMusic}
                onPause={startMusic}
                className="relative mb-5 max-h-[33dvh] md:mb-7 md:max-h-[42dvh] max-w-full rounded-2xl shadow-[0_24px_80px_#050816cc]"
              />
            )}
            <h1 className={`relative font-display leading-[1.02] text-gold ${media ? 'text-[clamp(1.9rem,min(6vw,8dvh),4rem)]' : 'text-[clamp(2.4rem,min(8vw,12dvh),5.5rem)]'}`}>
              {title}
            </h1>
            <p className="relative mt-4 max-w-xl text-lg text-snow/90 md:text-xl">{message}</p>
            <TagButton onClick={goNext} className={media ? 'mt-6' : 'mt-9'}>
              {text.gift.continue}
            </TagButton>
          </motion.div>
        ) : (
          <motion.div
            key="box"
            className="relative flex flex-col items-center gap-[clamp(2rem,6dvh,4rem)]"
            exit={{ opacity: 0, scale: 1.6 }}
            transition={{ duration: 0.35 }}
          >
            <button
              type="button"
              aria-label={text.gift.label(taps, TAPS_NEEDED)}
              onClick={tap}
              className="relative w-[min(66vw,44dvh,26rem)]"
            >
              <Sparkles count={14 + taps * 5} orbit />
              <motion.span className="block" animate={shake}>
                <GiftBox open={open} theme="gold" className="w-full" />
              </motion.span>
            </button>
            <h1 aria-live="polite" className="font-display text-[clamp(1.8rem,5.5vw,3.5rem)] leading-tight">
              {text.gift.prompts[taps]}
            </h1>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
