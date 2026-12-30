import { seeded } from '../../utils/random'

const COLORS = ['var(--color-gold)', 'var(--color-snow)', 'var(--color-sky)']

/** Four-pointed glints scattered in a ring around whatever they are placed behind. */
export function Sparkles({ count = 16, orbit = false }: { count?: number; orbit?: boolean }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${orbit ? 'animate-orbit' : ''}`}>
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + seeded(i) * 0.5
        const radius = 42 + seeded(i, 1) * 22
        const size = 8 + seeded(i, 2) * 16
        return (
          <svg
            key={i}
            viewBox="-12 -12 24 24"
            className="absolute animate-twinkle"
            style={{
              left: `${50 + Math.cos(angle) * radius}%`,
              top: `${50 + Math.sin(angle) * radius}%`,
              width: size,
              fill: COLORS[i % COLORS.length],
              animationDelay: `${-seeded(i, 3) * 3.2}s`,
            }}
          >
            <path d="M0-12Q1.6-1.6 12 0 1.6 1.6 0 12-1.6 1.6-12 0-1.6-1.6 0-12Z" />
          </svg>
        )
      })}
    </div>
  )
}
