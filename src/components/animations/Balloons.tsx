import { useState } from 'react'
import { useAudio } from '../../hooks/useAudio'
import { burst } from '../../utils/confetti'
import { seeded } from '../../utils/random'

const COLORS = [
  ['#A78BFA', '#7C3AED'],
  ['#7DD3FC', '#0EA5E9'],
  ['#FDE68A', '#FBBF24'],
]

const balloons = Array.from({ length: 12 }, (_, i) => ({
  // Alternate sides and keep the middle clear for the greeting.
  left: i % 2 ? 85 + seeded(i) * 10 : seeded(i) * 11,
  top: 4 + seeded(i, 1) * 74,
  width: 46 + seeded(i, 2) * 40,
  duration: 13 + seeded(i, 3) * 9,
  delay: -seeded(i, 4) * 22,
  colors: COLORS[i % COLORS.length],
}))

/** Decorative, but every balloon pops when tapped. */
export function Balloons() {
  const { play } = useAudio()
  const [popped, setPopped] = useState<ReadonlySet<number>>(new Set())

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {balloons.map((balloon, i) => (
        <div
          key={i}
          className="absolute animate-rise"
          style={{
            left: `${balloon.left}%`,
            top: `${balloon.top}%`,
            width: `min(${balloon.width}px, ${balloon.width / 7}vw)`,
            animationDuration: `${balloon.duration}s`,
            animationDelay: `${balloon.delay}s`,
          }}
        >
          {!popped.has(i) && (
            <svg viewBox="0 0 100 230" className="overflow-visible">
              <path d="M50 124q-14 28 0 52t-4 54" stroke="#F8FAFC" strokeOpacity=".45" strokeWidth="2" fill="none" />
              <path d="M50 116l-9 13h18Z" fill={balloon.colors[1]} />
              <path
                className="pointer-events-auto cursor-pointer"
                d="M50 2C80 2 98 26 98 54C98 88 70 118 50 118S2 88 2 54C2 26 20 2 50 2Z"
                fill={balloon.colors[1]}
                onPointerDown={(event) => {
                  play('pop')
                  burst(event.clientX / window.innerWidth, event.clientY / window.innerHeight, 26)
                  setPopped((previous) => new Set(previous).add(i))
                }}
              />
              <path
                className="pointer-events-none"
                d="M44 8C70 6 86 28 84 52C82 78 62 100 46 104C22 92 10 72 12 50C14 26 26 10 44 8Z"
                fill={balloon.colors[0]}
                opacity=".55"
              />
              <ellipse cx="32" cy="34" rx="8" ry="15" transform="rotate(28 32 34)" fill="#F8FAFC" opacity=".7" />
            </svg>
          )}
        </div>
      ))}
    </div>
  )
}
