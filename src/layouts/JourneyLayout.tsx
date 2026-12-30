import { AnimatePresence, motion } from 'motion/react'
import type { MouseEvent } from 'react'
import { Starfield } from '../components/animations/Starfield'
import { JourneyControls } from '../components/common/JourneyControls'
import { ProgressConstellation } from '../components/common/ProgressConstellation'
import { chapters } from '../data/chapters'
import { useAudio } from '../hooks/useAudio'
import { useJourney } from '../hooks/useJourney'
import { useLanguage } from '../hooks/useLanguage'

const focusOnMount = (element: HTMLElement | null) => element?.focus({ preventScroll: true })

/** The night sky, the controls and the constellation stay put while chapters fly past. */
export function JourneyLayout() {
  const { current } = useJourney()
  const { startMusic } = useAudio()
  const { text } = useLanguage()
  const { Component, sky } = chapters[current]
  const title = text.chapterTitles[current]

  // Browsers only allow audio after an interaction, so any button in the story can begin it.
  const onClick = (event: MouseEvent) => {
    if ((event.target as Element).closest('button')) startMusic()
  }

  return (
    <div className="fixed inset-0 overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          aria-hidden
          className="absolute inset-0"
          style={{ background: sky }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4 }}
        />
      </AnimatePresence>
      <Starfield chapter={current} />

      <main onClick={onClick}>
        <AnimatePresence mode="wait">
          <motion.section
            key={current}
            ref={focusOnMount}
            data-chapter={current + 1}
            tabIndex={-1}
            aria-label={text.controls.chapterOf(current + 1, chapters.length, title)}
            className="absolute inset-0 overflow-x-hidden overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }}
            exit={{
              opacity: 0,
              scale: 1.25,
              pointerEvents: 'none',
              transition: { duration: 0.55, ease: [0.6, 0, 0.9, 0.4] },
            }}
          >
            <Component />
          </motion.section>
        </AnimatePresence>
      </main>

      <JourneyControls title={title} />
      <ProgressConstellation />
    </div>
  )
}
