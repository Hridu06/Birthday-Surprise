import { useReducedMotion } from 'motion/react'
import { useEffect, useEffectEvent, useRef } from 'react'

interface Rocket {
  x: number
  y: number
  vy: number
  targetY: number
  color: string
}

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  decay: number
  color: string
}

const COLORS = ['#FBBF24', '#38BDF8', '#A78BFA', '#F8FAFC', '#7C3AED']
const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)]

function explode(x: number, y: number, color: string, size: number): Spark[] {
  const count = Math.round(90 * size)
  const ring = Math.random() < 0.3
  const accent = pick()
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2
    const speed = (ring ? 5 : Math.sqrt(Math.random()) * 6.5) * size
    return {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.009 + Math.random() * 0.009,
      color: i % 4 === 0 ? accent : color,
    }
  })
}

/** Launches on its own, and wherever the sky is tapped. */
export function Fireworks({ onBoom }: { onBoom: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  const boom = useEffectEvent(onBoom)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let width = 0
    let height = 0
    let ratio = 1
    let frame = 0
    let last = performance.now()
    let nextLaunch = 0
    let rockets: Rocket[] = []
    let sparks: Spark[] = []

    const scale = () => Math.min(1.25, Math.max(0.7, width / 900))

    const paint = () => {
      // The browser can reset a canvas (after sleep, for example), so set the scale every frame.
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'lighter'
      ctx.lineCap = 'round'
      for (const rocket of rockets) {
        ctx.globalAlpha = 0.9
        ctx.strokeStyle = rocket.color
        ctx.lineWidth = 2.5
        ctx.beginPath()
        ctx.moveTo(rocket.x, rocket.y)
        ctx.lineTo(rocket.x, rocket.y - rocket.vy * 3)
        ctx.stroke()
      }
      for (const spark of sparks) {
        ctx.globalAlpha = spark.life
        ctx.strokeStyle = spark.color
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(spark.x, spark.y)
        ctx.lineTo(spark.x - spark.vx * 5, spark.y - spark.vy * 5)
        ctx.stroke()
      }
    }

    const launch = (x: number, targetY: number) => {
      const startY = height * 0.9
      rockets.push({
        x,
        y: startY,
        targetY,
        // Just enough speed to run out of climb at the target height.
        vy: -Math.sqrt(2 * 0.12 * Math.max(startY - targetY, 40)),
        color: pick(),
      })
    }

    const tick = (now: number) => {
      // Steps are measured in 60fps frames, so it runs at the same speed on every screen.
      const step = Math.min((now - last) / 16.67, 3)
      last = now
      if (now > nextLaunch) {
        launch(width * (0.1 + Math.random() * 0.8), height * (0.07 + Math.random() * 0.33))
        nextLaunch = now + 350 + Math.random() * 750
      }
      rockets = rockets.filter((rocket) => {
        rocket.y += rocket.vy * step
        rocket.vy += 0.12 * step
        if (rocket.y > rocket.targetY && rocket.vy < -0.8) return true
        sparks.push(...explode(rocket.x, rocket.y, rocket.color, scale()))
        boom()
        return false
      })
      const drag = 0.975 ** step
      sparks = sparks.filter((spark) => {
        spark.x += spark.vx * step
        spark.y += spark.vy * step
        spark.vx *= drag
        spark.vy = spark.vy * drag + 0.035 * step
        spark.life -= spark.decay * step
        return spark.life > 0
      })
      paint()
      frame = requestAnimationFrame(tick)
    }

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      if (reduced) {
        // A still photograph of the show.
        sparks = [[0.16, 0.16, '#FBBF24'], [0.84, 0.13, '#38BDF8'], [0.62, 0.07, '#A78BFA']].flatMap(
          ([x, y, color]) =>
            explode(width * Number(x), height * Number(y), String(color), 1).map((spark) => ({
              ...spark,
              x: spark.x + spark.vx * 9,
              y: spark.y + spark.vy * 9,
              life: 0.75,
            })),
        )
        paint()
      }
    }

    const onPointerDown = (event: PointerEvent) => launch(event.clientX, event.clientY)

    resize()
    window.addEventListener('resize', resize)
    if (!reduced) {
      canvas.addEventListener('pointerdown', onPointerDown)
      frame = requestAnimationFrame(tick)
    }
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointerdown', onPointerDown)
    }
  }, [reduced])

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
}
