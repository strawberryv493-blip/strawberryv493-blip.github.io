import { useEffect, useRef, useState } from 'react'
import { Link2, Pause, Play, RotateCcw } from 'lucide-react'
import { useLowPerformanceDevice, usePrefersReducedMotion } from '../../hooks/useMedia'
import { cn } from '../../lib/cn'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

interface Point {
  x: number
  y: number
  active: boolean
}

const DEFAULT_DENSITY = 64

export function ParticleLab() {
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const pointerRef = useRef<Point>({ x: 0, y: 0, active: false })
  const dimensionsRef = useRef({ width: 0, height: 0 })
  const resetRef = useRef<() => void>(() => undefined)
  const [density, setDensity] = useState(DEFAULT_DENSITY)
  const [connections, setConnections] = useState(true)
  const [paused, setPaused] = useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const lowPerformance = useLowPerformanceDevice()

  useEffect(() => {
    if (reduceMotion) setPaused(true)
  }, [reduceMotion])

  useEffect(() => {
    const stage = stageRef.current
    const canvas = canvasRef.current
    if (!stage || !canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    let width = 0
    let height = 0
    let dpr = 1
    let raf = 0
    let running = false
    let lastTime = performance.now()

    const createParticles = () => {
      const performanceFactor = lowPerformance ? 0.65 : 1
      const count = Math.max(
        16,
        Math.min(100, Math.round(density * (width < 520 ? 0.62 : 1) * performanceFactor)),
      )
      particlesRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        radius: 0.8 + Math.random() * 1.5,
      }))
    }

    const draw = (advance: boolean, delta: number) => {
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      const background = context.createLinearGradient(0, 0, width, height)
      background.addColorStop(0, '#0b0d12')
      background.addColorStop(1, '#10141c')
      context.fillStyle = background
      context.fillRect(0, 0, width, height)

      const ambient = context.createRadialGradient(
        width * 0.72,
        height * 0.25,
        0,
        width * 0.72,
        height * 0.25,
        width * 0.55,
      )
      ambient.addColorStop(0, 'rgba(0,113,227,0.10)')
      ambient.addColorStop(1, 'rgba(0,0,0,0)')
      context.fillStyle = ambient
      context.fillRect(0, 0, width, height)

      context.strokeStyle = 'rgba(255,255,255,0.028)'
      context.lineWidth = 1
      for (let x = 0; x < width; x += 56) {
        context.beginPath()
        context.moveTo(x + 0.5, 0)
        context.lineTo(x + 0.5, height)
        context.stroke()
      }
      for (let y = 0; y < height; y += 56) {
        context.beginPath()
        context.moveTo(0, y + 0.5)
        context.lineTo(width, y + 0.5)
        context.stroke()
      }

      const particles = particlesRef.current
      const pointer = pointerRef.current

      if (advance) {
        const step = Math.min(delta, 32) / 16.67
        particles.forEach((particle) => {
          particle.x += particle.vx * step
          particle.y += particle.vy * step

          if (particle.x < -12) particle.x = width + 12
          if (particle.x > width + 12) particle.x = -12
          if (particle.y < -12) particle.y = height + 12
          if (particle.y > height + 12) particle.y = -12

          if (pointer.active) {
            const dx = particle.x - pointer.x
            const dy = particle.y - pointer.y
            const distance = Math.sqrt(dx * dx + dy * dy)
            if (distance < 150 && distance > 0.1) {
              const force = (1 - distance / 150) * 0.12
              particle.vx += (dx / distance) * force
              particle.vy += (dy / distance) * force
            }
          }

          particle.vx *= 0.992
          particle.vy *= 0.992

          const speed = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy)
          const maxSpeed = 1.1
          if (speed > maxSpeed) {
            particle.vx = (particle.vx / speed) * maxSpeed
            particle.vy = (particle.vy / speed) * maxSpeed
          }
        })
      }

      if (connections) {
        for (let index = 0; index < particles.length; index += 1) {
          const first = particles[index]
          for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
            const second = particles[otherIndex]
            const dx = first.x - second.x
            const dy = first.y - second.y
            const distanceSquared = dx * dx + dy * dy
            if (distanceSquared < 112 * 112) {
              const distance = Math.sqrt(distanceSquared)
              context.strokeStyle = `rgba(147, 195, 242, ${(1 - distance / 112) * 0.17})`
              context.lineWidth = 0.7
              context.beginPath()
              context.moveTo(first.x, first.y)
              context.lineTo(second.x, second.y)
              context.stroke()
            }
          }
        }
      }

      particles.forEach((particle) => {
        context.beginPath()
        context.fillStyle = 'rgba(220, 237, 255, 0.8)'
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fill()
      })

      if (pointer.active) {
        const pointerGlow = context.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          120,
        )
        pointerGlow.addColorStop(0, 'rgba(84, 162, 255, 0.16)')
        pointerGlow.addColorStop(1, 'rgba(0,0,0,0)')
        context.fillStyle = pointerGlow
        context.beginPath()
        context.arc(pointer.x, pointer.y, 120, 0, Math.PI * 2)
        context.fill()
      }
    }

    const tick = (time: number) => {
      if (!running) return
      const delta = time - lastTime
      lastTime = time
      draw(true, delta)
      raf = window.requestAnimationFrame(tick)
    }

    const start = () => {
      if (running || paused) return
      running = true
      lastTime = performance.now()
      raf = window.requestAnimationFrame(tick)
    }

    const stop = () => {
      running = false
      window.cancelAnimationFrame(raf)
    }

    const resize = () => {
      const rect = stage.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      dimensionsRef.current = { width, height }
      createParticles()
      pointerRef.current = { x: width / 2, y: height / 2, active: false }
      draw(false, 0)
    }

    resetRef.current = () => {
      createParticles()
      draw(false, 0)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(stage)
    resize()

    const intersection = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start()
        else stop()
      },
      { threshold: 0.05 },
    )
    intersection.observe(stage)

    if (!paused) start()

    return () => {
      stop()
      resizeObserver.disconnect()
      intersection.disconnect()
    }
  }, [density, connections, paused, lowPerformance])

  const updatePointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    pointerRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    }
  }

  const createBurst = (event: React.PointerEvent<HTMLDivElement>) => {
    updatePointer(event)
    const { width, height } = dimensionsRef.current
    if (!width || !height) return
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    particlesRef.current.forEach((particle) => {
      const dx = particle.x - x
      const dy = particle.y - y
      const distance = Math.max(Math.hypot(dx, dy), 1)
      const force = Math.max(0, 1 - distance / 220) * 2.4
      particle.vx += (dx / distance) * force
      particle.vy += (dy / distance) * force
    })
  }

  const handleReset = () => {
    setDensity(DEFAULT_DENSITY)
    setConnections(true)
    resetRef.current()
  }

  return (
    <div>
      <div
        ref={stageRef}
        onPointerMove={updatePointer}
        onPointerDown={createBurst}
        onPointerLeave={() => {
          pointerRef.current.active = false
        }}
        className="relative h-[360px] overflow-hidden rounded-[1.35rem] bg-[#0b0d12] sm:h-[440px]"
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-5">
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
            Field / Connections
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">
            <span
              className={cn(
                'h-1.5 w-1.5 rounded-full',
                paused ? 'bg-white/30' : 'bg-[#7cc0ff]',
              )}
            />
            {paused ? 'Paused' : 'Live'}
          </span>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-4 sm:p-5">
          <span className="text-[10px] text-white/30">Move to disturb / tap for impact</span>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/25">
            exp_02
          </span>
        </div>
      </div>

      <div className="mt-3 rounded-[1.25rem] border border-hairline bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div className="grid flex-1 gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
            <label className="block">
              <span className="flex items-center justify-between text-[11px] font-medium">
                Density
                <span className="font-mono text-[10px] text-muted">{density}</span>
              </span>
              <input
                type="range"
                min={26}
                max={100}
                step={2}
                value={density}
                onChange={(event) => setDensity(Number(event.target.value))}
                className="range mt-1"
                aria-label="Particle density"
              />
            </label>

            <button
              type="button"
              onClick={() => setConnections((value) => !value)}
              aria-pressed={connections}
              className={cn(
                'inline-flex h-9 items-center justify-center gap-1.5 rounded-full border px-4 text-[11px] font-medium transition-colors',
                connections
                  ? 'border-ink/20 bg-ink text-white'
                  : 'border-hairline text-muted hover:border-ink/20 hover:text-ink',
              )}
            >
              <Link2 size={12} strokeWidth={1.8} aria-hidden="true" />
              Connections
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-pressed={paused}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-hairline px-4 text-[11px] font-medium text-muted transition-colors hover:border-ink/20 hover:text-ink"
            >
              {paused ? (
                <Play size={12} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Pause size={12} strokeWidth={1.8} aria-hidden="true" />
              )}
              {paused ? 'Play' : 'Pause'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-hairline px-4 text-[11px] font-medium text-muted transition-colors hover:border-ink/20 hover:text-ink"
            >
              <RotateCcw size={12} strokeWidth={1.8} aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {reduceMotion && paused && (
          <p className="mt-4 border-t border-hairline pt-3 text-[11px] leading-[1.6] text-muted">
            Motion is paused to respect your reduced-motion preference. Press play if you want to
            explore the simulation.
          </p>
        )}
      </div>
    </div>
  )
}
