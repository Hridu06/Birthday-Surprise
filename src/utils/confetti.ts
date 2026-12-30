import confetti, { type Options } from 'canvas-confetti'

const base: Options = {
  colors: ['#7C3AED', '#38BDF8', '#FBBF24', '#F8FAFC'],
  disableForReducedMotion: true,
}

/** A round burst. x and y run from 0 to 1 across the screen. */
export function burst(x = 0.5, y = 0.5, particleCount = 90) {
  void confetti({ ...base, particleCount, spread: 100, startVelocity: 36, origin: { x, y } })
}

/** Two cannons firing inward from the lower corners. */
export function cannons(particleCount = 70) {
  const shared = { ...base, particleCount, spread: 62, startVelocity: 58 }
  void confetti({ ...shared, angle: 60, origin: { x: 0, y: 0.85 } })
  void confetti({ ...shared, angle: 120, origin: { x: 1, y: 0.85 } })
}

/** Gold stars, saved for the moments that matter most. */
export function starBurst(x = 0.5, y = 0.5) {
  void confetti({
    ...base,
    colors: ['#FBBF24', '#FDE68A', '#F8FAFC'],
    shapes: ['star'],
    particleCount: 46,
    spread: 360,
    startVelocity: 26,
    gravity: 0.5,
    scalar: 1.1,
    origin: { x, y },
  })
}
