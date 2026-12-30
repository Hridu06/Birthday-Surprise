import { motion } from 'motion/react'
import { useId } from 'react'
import { candles } from '../../data/candles'

/*
 * The cake is a cylinder: centre (220, 200), radii 150 x 48, height 112.
 * The slice is the wedge facing the viewer.
 */
const WEDGE = 'M220 200L156.6 243.5V380H283.4V243.5Z'

const candleColors = ['#38BDF8', '#FBBF24', '#F8FAFC', '#FBBF24', '#38BDF8']

function CakeBody() {
  return (
    <g>
      <path d="M70 200V312A150 48 0 0 0 370 312V200Z" fill="#7C3AED" />
      <path d="M370 200V312A150 48 0 0 1 270 357V200Z" fill="#4C1D95" opacity=".4" />
      <path d="M70 262A150 48 0 0 0 370 262" fill="none" stroke="#FBBF24" strokeWidth="5" />
      <path
        d="M70 200V226Q82 246 94 230Q106 262 122 246Q138 284 156 256Q174 276 192 262Q206 298 226 264Q244 278 260 260Q276 288 294 254Q310 268 322 244Q338 256 348 232Q362 240 370 222V200Z"
        fill="#F8FAFC"
      />
      <ellipse cx="220" cy="200" rx="150" ry="48" fill="#F8FAFC" />
      <ellipse cx="220" cy="199" rx="134" ry="40" fill="#E9E2FB" />
      {[[186, 221, 20], [222, 228, -35], [250, 218, 60], [204, 214, 80], [232, 213, 10], [262, 231, -15], [178, 232, -50]].map(
        ([x, y, r], i) => (
          <rect
            key={i} x={x} y={y} width="11" height="4" rx="2"
            transform={`rotate(${r} ${x} ${y})`} fill={['#7C3AED', '#38BDF8', '#FBBF24'][i % 3]}
          />
        ),
      )}
      {Array.from({ length: 15 }, (_, i) => {
        const angle = Math.PI * (1 - (i + 0.5) / 15)
        return (
          <circle
            key={i} cx={220 + Math.cos(angle) * 150} cy={309 + Math.sin(angle) * 48}
            r="9" fill={i % 2 ? '#F8FAFC' : '#FDE68A'}
          />
        )
      })}
    </g>
  )
}

/** One cut face, with its layers of sponge and cream. `toX` is where it meets the rim. */
function CutFace({ toX, shade }: { toX: number; shade: number }) {
  const band = (from: number, to: number, fill: string) => (
    <path d={`M220 ${200 + from}L${toX} ${243.5 + from}V${243.5 + to}L220 ${200 + to}Z`} fill={fill} />
  )
  return (
    <g>
      {band(0, 112, '#FCE3A6')}
      {band(0, 13, '#F8FAFC')}
      {band(38, 48, '#A78BFA')}
      {band(74, 84, '#F8FAFC')}
      <path d={`M220 200L${toX} 243.5V355.5L220 312Z`} fill="#4C1D95" opacity={shade} />
    </g>
  )
}

interface CakeProps {
  label: string
  lit: boolean[]
  cut: boolean
  onCandle: (index: number) => void
  className?: string
}

export function Cake({ label, lit, cut, onCandle, className = '' }: CakeProps) {
  const wedge = useId()
  const flame = useId()
  const halo = useId()

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 60 560 370"
      className={`overflow-visible ${className}`}
    >
      <defs>
        <clipPath id={wedge}>
          <path d={WEDGE} />
        </clipPath>
        <radialGradient id={halo}>
          <stop offset="0" stopColor="#FBBF24" stopOpacity=".6" />
          <stop offset="1" stopColor="#FBBF24" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={flame} cx=".5" cy=".75" r=".7">
          <stop offset="0" stopColor="#FFFBEB" />
          <stop offset=".45" stopColor="#FDE047" />
          <stop offset="1" stopColor="#F59E0B" />
        </radialGradient>
      </defs>

      {/* Cake stand */}
      <ellipse cx="220" cy="336" rx="196" ry="56" fill="#0a0f20" opacity=".55" />
      <ellipse cx="220" cy="324" rx="190" ry="56" fill="#94A3C4" />
      <ellipse cx="220" cy="318" rx="190" ry="56" fill="#E2E8F5" />

      <CakeBody />

      {cut && (
        <g>
          <path d={`M220 312L156.6 355.5A150 48 0 0 0 283.4 355.5Z`} fill="#CBD3E6" />
          <CutFace toX={156.6} shade={0.05} />
          <CutFace toX={283.4} shade={0.2} />
        </g>
      )}

      {candles.map(({ x, y }, i) => (
        <g key={i} className="cursor-pointer" onClick={() => onCandle(i)}>
          <rect x={x - 24} y={y - 92} width="48" height="98" fill="transparent" />
          <rect x={x - 6} y={y - 52} width="12" height="56" rx="3" fill={candleColors[i]} />
          <path
            d={`M${x - 6} ${y - 36}l12 -8v7l-12 8ZM${x - 6} ${y - 18}l12 -8v7l-12 8Z`}
            fill="#7C3AED" opacity=".55"
          />
          <path d={`M${x} ${y - 52}v-8`} stroke="#1E1B4B" strokeWidth="2.5" />
          {lit[i] ? (
            <g>
              <circle cx={x} cy={y - 72} r="46" fill={`url(#${halo})`} pointerEvents="none" />
              <g className="svg-origin-bottom animate-flicker" style={{ animationDelay: `${-i * 0.37}s` }}>
                <path
                  d={`M${x} ${y - 94}C${x + 5} ${y - 82} ${x + 10} ${y - 76} ${x + 10} ${y - 67}A10 10 0 0 1 ${x - 10} ${y - 67}C${x - 10} ${y - 76} ${x - 4} ${y - 82} ${x} ${y - 94}Z`}
                  fill={`url(#${flame})`}
                />
              </g>
            </g>
          ) : (
            <motion.path
              d={`M${x} ${y - 62}q-10 -14 0 -28t0 -30`}
              fill="none" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round"
              initial={{ opacity: 0.8, y: 0 }}
              animate={{ opacity: 0, y: -46 }}
              transition={{ duration: 2.4, ease: 'easeOut' }}
            />
          )}
        </g>
      ))}

      {cut && (
        <g>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <ellipse cx="456" cy="398" rx="98" ry="27" fill="#94A3C4" />
            <ellipse cx="456" cy="394" rx="98" ry="27" fill="#E2E8F5" />
          </motion.g>
          <motion.g
            initial={{ x: 0, y: 0 }}
            animate={{ x: [0, 0, 236], y: [0, 36, 30] }}
            transition={{ duration: 1.5, times: [0, 0.4, 1], ease: 'easeInOut' }}
          >
            <g clipPath={`url(#${wedge})`}>
              <CakeBody />
            </g>
          </motion.g>
        </g>
      )}
    </svg>
  )
}
