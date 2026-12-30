import { motion } from 'motion/react'
import { chapters } from '../../data/chapters'
import { useJourney } from '../../hooks/useJourney'
import { useLanguage } from '../../hooks/useLanguage'

/** Height of each star, in percent. Together they draw the journey's own constellation. */
const heights = [62, 34, 55, 24, 48, 70, 40, 18]
const points = chapters.map((_, i) => ({
  x: ((i + 0.5) / chapters.length) * 100,
  y: heights[i % heights.length],
}))

export function ProgressConstellation() {
  const { current, unlocked, goTo } = useJourney()
  const { chapterTitles, controls } = useLanguage().text

  return (
    <nav
      aria-label={controls.chapters}
      className="absolute bottom-3 left-1/2 z-20 h-14 w-[min(94vw,27rem)] -translate-x-1/2"
    >
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        {points.slice(1).map((point, i) => (
          <g key={point.x} stroke="var(--color-snow)" strokeWidth="1.25">
            <line
              x1={points[i].x} y1={points[i].y} x2={point.x} y2={point.y}
              opacity=".16" vectorEffect="non-scaling-stroke"
            />
            <motion.line
              x1={points[i].x} y1={points[i].y}
              initial={false}
              animate={{
                x2: unlocked > i ? point.x : points[i].x,
                y2: unlocked > i ? point.y : points[i].y,
                opacity: unlocked > i ? 0.75 : 0,
              }}
              transition={{ duration: 1 }}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}
      </svg>
      <ol>
        {chapterTitles.map((title, i) => {
          const locked = i > unlocked
          const active = i === current
          return (
            <li key={i}>
              <button
                type="button"
                disabled={locked}
                aria-current={active ? 'step' : undefined}
                aria-label={`${controls.chapter(i + 1, title)}${locked ? ` ${controls.locked}` : ''}`}
                title={locked ? controls.notUnlocked : title}
                onClick={() => {
                  if (!active) goTo(i)
                }}
                className="group absolute grid h-11 w-[12.5%] -translate-1/2 place-items-center"
                style={{ left: `${points[i].x}%`, top: `${points[i].y}%` }}
              >
                <svg
                  aria-hidden
                  viewBox="-12 -12 24 24"
                  className={`transition-all duration-700 ${
                    active
                      ? 'size-7 fill-gold drop-shadow-[0_0_8px_var(--color-gold)]'
                      : locked
                        ? 'size-2.5 fill-[#64708a]'
                        : 'size-4 fill-snow group-hover:size-5'
                  }`}
                >
                  <path d="M0-12Q1.6-1.6 12 0 1.6 1.6 0 12-1.6 1.6-12 0-1.6-1.6 0-12Z" />
                </svg>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
