import { useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  z: number
  color: string
}

const COLORS = ['#F8FAFC', '#F8FAFC', '#F8FAFC', '#F8FAFC', '#38BDF8', '#FBBF24']
const STAR_COUNT = 170
const CRUISE = 0.00002
const WARP = 0.0011

const newStar = (z = Math.random()): Star => ({
  x: Math.random() * 2 - 1,
  y: Math.random() * 2 - 1,
  z: Math.max(z, 0.05),
  color: COLORS[Math.floor(Math.random() * COLORS.length)],
})

/**
 * A slow drift through the stars that jumps to speed whenever the chapter
 * changes, so moving on feels like travelling.
 */
export function Starfield({ chapter }: { chapter: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const warp = useRef(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    warp.current = 1
  }, [chapter])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const stars = Array.from({ length: STAR_COUNT }, () => newStar())
    let width = 0
    let height = 0
    let ratio = 1
    let frame = 0
    let last = performance.now()

    const draw = (elapsed: number) => {
      // The browser can reset a canvas (after sleep, for example), so set the scale every frame.
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.clearRect(0, 0, width, height)
      const speed = CRUISE + WARP * warp.current ** 2
      const reach = Math.max(width, height) * 0.5
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i]
        const previousZ = star.z
        star.z -= speed * elapsed
        const sx = width / 2 + (star.x / star.z) * reach * 0.6
        const sy = height / 2 + (star.y / star.z) * reach * 0.6
        if (star.z < 0.05 || sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) {
          stars[i] = newStar(elapsed ? 0.6 + Math.random() * 0.4 : undefined)
          continue
        }
        const nearness = 1 - star.z
        ctx.globalAlpha = 0.25 + nearness * 0.65
        if (warp.current > 0.08) {
          const tail = previousZ + speed * 45
          ctx.strokeStyle = star.color
          ctx.lineWidth = 0.6 + nearness * 1.6
          ctx.beginPath()
          ctx.moveTo(width / 2 + (star.x / tail) * reach * 0.6, height / 2 + (star.y / tail) * reach * 0.6)
          ctx.lineTo(sx, sy)
          ctx.stroke()
        } else {
          ctx.fillStyle = star.color
          ctx.beginPath()
          ctx.arc(sx, sy, 0.5 + nearness * 1.5, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      if (reduced) {
        warp.current = 0
        draw(0)
      }
    }

    const tick = (now: number) => {
      const elapsed = Math.min(now - last, 50)
      last = now
      warp.current = Math.max(0, warp.current - elapsed / 1500)
      draw(elapsed)
      frame = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    if (!reduced) frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
}
