import { ChevronLeft, ChevronRight, Play, Square } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useState, type KeyboardEvent } from 'react'
import { useAudio } from '../../hooks/useAudio'
import { useJourney } from '../../hooks/useJourney'
import { useLanguage } from '../../hooks/useLanguage'
import { seeded } from '../../utils/random'
import { QuietButton } from '../common/QuietButton'
import { TagButton } from '../common/TagButton'

const bulbs = Array.from({ length: 15 }, (_, i) => {
  const t = (i + 0.5) / 15
  return { x: t * 100, y: 4 * t * (1 - t) * 100, color: ['#FBBF24', '#38BDF8', '#F8FAFC'][i % 3] }
})

export function MemoryLane() {
  const { isComplete, complete, goNext } = useJourney()
  const { play, pauseMusic, startMusic } = useAudio()
  const { content, text } = useLanguage()
  const { memories } = content
  const last = memories.length - 1
  const [index, setIndex] = useState(0)
  const [furthest, setFurthest] = useState(0)
  const [playing, setPlaying] = useState(false)

  // The music steps aside while a video plays, and returns however the video ends.
  useEffect(() => {
    if (!playing) return
    pauseMusic()
    return startMusic
  }, [playing, pauseMusic, startMusic])

  const canContinue = isComplete || last === 0
  // Small phones have no room for both, and photos can still be swiped or tapped.
  const arrows = canContinue ? 'max-sm:hidden' : ''

  const show = (next: number) => {
    if (next < 0 || next > last || next === index) return
    play('tap')
    setPlaying(false)
    setIndex(next)
    setFurthest(Math.max(furthest, next))
    if (next === last) complete()
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') show(index + 1)
    if (event.key === 'ArrowLeft') show(index - 1)
  }

  return (
    <div className="stage justify-between overflow-clip" onKeyDown={onKeyDown}>
      {/* Fairy lights, sagging between two unseen trees */}
      <div aria-hidden className="absolute inset-x-0 top-14 h-16 md:h-24">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute size-full overflow-visible">
          <path d="M0 0Q50 200 100 0" fill="none" stroke="#F8FAFC" strokeOpacity=".35" vectorEffect="non-scaling-stroke" />
        </svg>
        {bulbs.map((bulb, i) => (
          <span
            key={i}
            className="absolute h-3.5 w-2.5 -translate-x-1/2 rounded-[50%_50%_50%_50%/35%_35%_65%_65%]"
            style={{ left: `${bulb.x}%`, top: `${bulb.y}%`, background: bulb.color, boxShadow: `0 4px 18px 3px ${bulb.color}99` }}
          />
        ))}
      </div>

      <h1 className="relative mt-20 text-center font-display text-[clamp(1.8rem,min(5vw,6dvh),3.25rem)] leading-tight md:mt-26">
        {text.memories.title}
      </h1>

      <div
        role="group"
        aria-roledescription="carousel"
        aria-label={text.memories.photos}
        className="relative my-4 grid w-full flex-1 place-items-center"
      >
        {memories.map((memory, i) => {
          const offset = i - index
          const active = offset === 0
          return (
            <motion.figure
              key={memory.src + i}
              aria-hidden={!active}
              className={`col-start-1 row-start-1 w-[min(68vw,36dvh,22rem)] origin-top rounded-sm bg-snow p-3 pb-0 md:p-4 md:pb-0 text-navy shadow-[0_24px_60px_#050816a6] select-none ${active ? 'cursor-grab touch-pan-y active:cursor-grabbing' : 'cursor-pointer'}`}
              initial={false}
              animate={{
                x: `${offset * 104}%`,
                y: active ? 0 : 26,
                scale: active ? 1 : 0.8,
                rotate: active ? (seeded(i) - 0.5) * 5 : offset * 5,
                opacity: Math.abs(offset) > 2 ? 0 : active ? 1 : 0.55,
                zIndex: active ? 2 : 1,
              }}
              transition={{ type: 'spring', stiffness: 150, damping: 19 }}
              drag={active ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.35}
              onDragEnd={(_, { offset: moved }) => {
                if (moved.x < -50) show(index + 1)
                if (moved.x > 50) show(index - 1)
              }}
              onClick={() => {
                if (!active) show(i)
              }}
            >
              <div className="relative aspect-square overflow-hidden bg-[#1a1730]">
                {/* Each photo develops the first time he reaches it, like a real Polaroid */}
                <motion.img
                  src={memory.src}
                  alt={memory.alt}
                  draggable={false}
                  style={{ objectPosition: memory.position }}
                  className="size-full object-cover"
                  initial={{ opacity: 0, filter: 'sepia(1) blur(10px)' }}
                  animate={
                    i <= furthest
                      ? { opacity: 1, filter: 'sepia(0) blur(0px)' }
                      : { opacity: 0.12, filter: 'sepia(1) blur(10px)' }
                  }
                  transition={{ duration: 1.8, delay: 0.25 }}
                />
                {active && memory.video && (
                  <>
                    {playing && (
                      <video
                        src={memory.video}
                        aria-label={memory.alt}
                        autoPlay
                        playsInline
                        onEnded={() => setPlaying(false)}
                        onError={() => setPlaying(false)}
                        style={{ objectPosition: memory.position }}
                        className="absolute inset-0 size-full object-cover"
                      />
                    )}
                    <button
                      type="button"
                      aria-label={playing ? text.memories.stopVideo : text.memories.playVideo}
                      onClick={() => setPlaying(!playing)}
                      className={`absolute grid place-items-center rounded-full transition active:scale-90 ${
                        playing
                          ? 'bottom-2 left-2 size-11 bg-navy/60 text-snow'
                          : 'inset-0 m-auto size-18 bg-gold text-navy shadow-[0_6px_28px_#050816b3] hover:scale-105'
                      }`}
                    >
                      {playing ? (
                        <Square aria-hidden size={16} className="fill-current" />
                      ) : (
                        <Play aria-hidden size={30} className="translate-x-0.5 fill-current" />
                      )}
                    </button>
                  </>
                )}
              </div>
              <figcaption className="grid min-h-16 place-items-center py-2 text-center font-hand text-[clamp(1.35rem,3.2dvh,1.85rem)] leading-none">
                {memory.caption}
              </figcaption>
            </motion.figure>
          )
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {text.memories.announce(index + 1, memories.length, memories[index].caption)}
      </p>
      <div className="relative flex min-h-14 flex-wrap items-center justify-center gap-3">
        <QuietButton aria-label={text.memories.previous} className={`size-12 px-0! ${arrows}`} disabled={index === 0} onClick={() => show(index - 1)}>
          <ChevronLeft />
        </QuietButton>
        <span aria-hidden className={`w-14 text-center text-snow/80 tabular-nums ${arrows}`}>
          {text.memories.position(index + 1, memories.length)}
        </span>
        <QuietButton aria-label={text.memories.next} className={`size-12 px-0! ${arrows}`} disabled={index === last} onClick={() => show(index + 1)}>
          <ChevronRight />
        </QuietButton>
        {canContinue && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
            <TagButton onClick={goNext}>{text.memories.continue}</TagButton>
          </motion.div>
        )}
      </div>
    </div>
  )
}
