import { motion } from 'motion/react'
import { useId } from 'react'

const themes = {
  purple: { left: '#7C3AED', right: '#5B21B6', lid: '#9361F2', rimLeft: '#8449EE', rimRight: '#6627C8', ribbon: '#FBBF24', ribbonDark: '#D99A0B' },
  gold: { left: '#FBBF24', right: '#D48F0C', lid: '#FDD663', rimLeft: '#FCC943', rimRight: '#E09C14', ribbon: '#38BDF8', ribbonDark: '#1789C4' },
}

interface GiftBoxProps {
  open: boolean
  theme?: keyof typeof themes
  className?: string
}

/** A wrapped box whose lid flies off to let the light out. */
export function GiftBox({ open, theme = 'purple', className = '' }: GiftBoxProps) {
  const beam = useId()
  const c = themes[theme]
  return (
    <svg aria-hidden viewBox="20 20 360 320" className={`overflow-visible ${className}`}>
      <defs>
        <linearGradient id={beam} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FFF3C4" stopOpacity=".8" />
          <stop offset="1" stopColor="#FBBF24" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="318" rx="170" ry="26" fill="#050816" opacity=".45" />

      {/* Inside of the box, seen once the lid is gone */}
      <path d="M60 150L200 115L340 150L200 185Z" fill="#FFF3C4" />
      <motion.path
        d="M66 150L-60 -260H460L334 150L200 184Z"
        fill={`url(#${beam})`}
        initial={false}
        animate={{ opacity: open ? 1 : 0, scaleY: open ? 1 : 0.2 }}
        style={{ originY: 1 }}
        transition={{ duration: 0.8, delay: open ? 0.15 : 0 }}
      />

      <path d="M60 150L200 185V330L60 285Z" fill={c.left} />
      <path d="M340 150L200 185V330L340 285Z" fill={c.right} />
      <path d="M108 162L138 169.5V310L108 300.4Z" fill={c.ribbon} />
      <path d="M292 162L262 169.5V310L292 300.4Z" fill={c.ribbonDark} />

      <motion.g
        initial={false}
        animate={open ? { y: -230, x: 90, rotate: 38, opacity: 0 } : { y: 0, x: 0, rotate: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.3, 1], opacity: { delay: open ? 0.4 : 0, duration: 0.5 } }}
      >
        <path d="M46 128L200 92L354 128L200 168Z" fill={c.lid} />
        <path d="M108 144.1L138 151.9L292 113.5L262 106.5Z" fill={c.ribbon} />
        <path d="M292 144.1L262 151.9L108 113.5L138 106.5Z" fill={c.ribbon} />
        <path d="M46 128L200 168V204L46 160Z" fill={c.rimLeft} />
        <path d="M354 128L200 168V204L354 160Z" fill={c.rimRight} />
        <path d="M108 144.1L138 151.9V186.3L108 177.7Z" fill={c.ribbon} />
        <path d="M292 144.1L262 151.9V186.3L292 177.7Z" fill={c.ribbonDark} />
        <path d="M200 128C176 134 160 146 150 166L166 162L172 176C178 156 190 142 204 132Z" fill={c.ribbonDark} />
        <path d="M200 128C224 134 240 146 250 166L234 162L228 176C222 156 210 142 196 132Z" fill={c.ribbonDark} />
        <path d="M200 126C170 128 118 112 122 78C126 48 182 66 200 126Z" fill={c.ribbon} />
        <path d="M200 126C230 128 282 112 278 78C274 48 218 66 200 126Z" fill={c.ribbon} />
        <path d="M192 118C172 112 140 104 142 86C146 72 178 88 192 118Z" fill={c.ribbonDark} />
        <path d="M208 118C228 112 260 104 258 86C254 72 222 88 208 118Z" fill={c.ribbonDark} />
        <ellipse cx="200" cy="124" rx="17" ry="14" fill={c.ribbon} />
        <ellipse cx="195" cy="120" rx="6" ry="4" fill="#F8FAFC" opacity=".45" />
      </motion.g>
    </svg>
  )
}
