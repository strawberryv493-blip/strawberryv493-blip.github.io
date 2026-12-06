import { useEffect, useRef, useState } from 'react'
import { Move, RotateCcw } from 'lucide-react'
import { usePrefersReducedMotion } from '../../hooks/useMedia'

interface CursorState {
  x: number
  y: number
  targetX: number
  targetY: number
  active: boolean
  started: boolean
  trail: Array<{ x: number; y: number; age: number }>
  ripples: Array<{ x: number; y: number; radius: number; life: number }>
}

const DEFAULT_SIZE = 92
const DEFAULT_TRAIL = 64

export function InteractiveCursorLab() {
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const paramsRef = useRef({ size: DEFAULT_SIZE, trail: DEFAULT_TRAIL })
  const stateRef = useRef<CursorState | null>(null)
  const resetRef = useRef<() => void>(() => undefined)
  const drawRef = useRef<(delta: number) => void>(() => undefined)
  const [size, setSize] = useState(DEFAULT_SIZE)
  const [trailLength, setTrailLength] = useState(DEFAULT_TRAIL)
  const [hasInteracted, setHasInteracted] = useState(false)
  const reduceMotion = usePrefersReducedMotion()

  useEffect(() => {
    paramsRef.current = { size, trail: trailLength }
  }, [size, trailLength])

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

    stateRef.current = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      active: false,
      started: false,
      trail: [],
      ripples: [],
    }

    const resize = () => {
      const rect = stage.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)

      const state = stateRef.current
      if (state && !state.started) {
        state.x = width / 2
        state.y = height / 2
        state.targetX = width / 2
        state.targetY = height / 2
      }
      draw(0)
    }

    const draw = (delta: number) => {
      const state = stateRef.current
      if (!state) return
      const { size: auraSize, trail } = paramsRef.current

      context.clearRect(0, 0, width, height)
      context.fillStyle = '#0b0b0f'
      context.fillRect(0, 0, width, height)

      // A quiet technical grid anchors the light.
      context.strokeStyle = 'rgba(255,255,255,0.035)'
      context.lineWidth = 1
      const step = 48
      for (let x = step; x < width; x += step) {
        context.beginPath()
        context.moveTo(x + 0.5, 0)
        context.lineTo(x + 0.5, height)
        context.stroke()
      }
      for (let y = step; y < height; y += step) {
        context.beginPath()
        context.moveTo(0, y + 0.5)
        context.lineTo(width, y + 0.5)
        context.stroke()
      }

      if (!state.started) {
        const now = performance.now()
        state.x = width / 2 + Math.cos(now / 2100) * width * 0.11
        state.y = height / 2 + Math.sin(now / 1700) * height * 0.08
        state.targetX = state.x
        state.targetY = state.y
      } else {
        state.x += (state.targetX - state.x) * 0.18
        state.y += (state.targetY - state.y) * 0.18
      }

      if (state.started) {
        state.trail.forEach((point) => {
          point.age += Math.min(delta, 32) / 1000
        })
        state.trail = state.trail.filter((point) => point.age < 0.65)
        if (state.trail.length > trail) state.trail = state.trail.slice(-trail)
      }

      state.ripples.forEach((ripple) => {
        ripple.radius += Math.min(delta, 32) * 0.16
        ripple.life -= Math.min(delta, 32) / 1700
      })
      state.ripples = state.ripples.filter((ripple) => ripple.life > 0)

      context.globalCompositeOperation = 'lighter'

      state.trail.forEach((point, index) => {
        const progress = index / Math.max(state.trail.length - 1, 1)
        const alpha = Math.max(0, 1 - point.age / 0.65) * progress * 0.4
        context.beginPath()
        context.fillStyle = `rgba(124, 191, 255, ${alpha})`
        context.arc(point.x, point.y, 1.3 + progress * 2.2, 0, Math.PI * 2)
        context.fill()
      })

      if (state.started && state.active) {
        const aura = context.createRadialGradient(
          state.x,
          state.y,
          0,
          state.x,
          state.y,
          auraSize,
        )
        aura.addColorStop(0, 'rgba(210, 237, 255, 0.32)')
        aura.addColorStop(0.24, 'rgba(77, 160, 255, 0.2)')
        aura.addColorStop(0.6, 'rgba(0, 113, 227, 0.08)')
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)')
        context.fillStyle = aura
        context.beginPath()
        context.arc(state.x, state.y, auraSize, 0, Math.PI * 2)
        context.fill()

        context.strokeStyle = 'rgba(172, 218, 255, 0.3)'
        context.lineWidth = 1
        context.beginPath()
        context.arc(state.x, state.y, Math.max(18, auraSize * 0.38), 0, Math.PI * 2)
        context.stroke()

        context.fillStyle = 'rgba(236, 247, 255, 0.95)'
        context.beginPath()
        context.arc(state.x, state.y, 2.6, 0, Math.PI * 2)
        context.fill()
      } else if (!state.started) {
        const glow = context.createRadialGradient(
          state.x,
          state.y,
          0,
          state.x,
          state.y,
          auraSize * 0.9,
        )
        glow.addColorStop(0, 'rgba(104, 173, 245, 0.14)')
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)')
        context.fillStyle = glow
        context.beginPath()
        context.arc(state.x, state.y, auraSize * 0.9, 0, Math.PI * 2)
        context.fill()
      }

      state.ripples.forEach((ripple) => {
        context.strokeStyle = `rgba(167, 217, 255, ${Math.max(0, ripple.life) * 0.36})`
        context.lineWidth = 1
        context.beginPath()
        context.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2)
        context.stroke()
      })

      context.globalCompositeOperation = 'source-over'
    }

    drawRef.current = (delta: number) => draw(delta)

    const tick = (time: number) => {
      if (!running) return
      const delta = time - lastTime
      lastTime = time
      draw(delta)
      raf = window.requestAnimationFrame(tick)
    }

    const start = () => {
      if (running || reduceMotion) return
      running = true
      lastTime = performance.now()
      raf = window.requestAnimationFrame(tick)
    }

    const stop = () => {
      running = false
      window.cancelAnimationFrame(raf)
    }

    resetRef.current = () => {
      const state = stateRef.current
      if (!state) return
      state.trail = []
      state.ripples = []
      state.started = false
      state.active = false
      state.x = width / 2
      state.y = height / 2
      state.targetX = width / 2
      state.targetY = height / 2
      setHasInteracted(false)
      draw(0)
    }

    const observer = new ResizeObserver(() => {
      resize()
    })
    observer.observe(stage)
    resize()

    const intersection = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start()
        else stop()
      },
      { threshold: 0.05 },
    )
    intersection.observe(stage)

    if (reduceMotion) {
      draw(0)
    } else {
      start()
    }

    return () => {
      stop()
      observer.disconnect()
      intersection.disconnect()
    }
  }, [reduceMotion])

  const setPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current
    const state = stateRef.current
    if (!stage || !state) return
    const rect = stage.getBoundingClientRect()
    state.targetX = Math.min(Math.max(event.clientX - rect.left, 0), rect.width)
    state.targetY = Math.min(Math.max(event.clientY - rect.top, 0), rect.height)
    state.active = true
    state.started = true
    if (!hasInteracted) setHasInteracted(true)
    if (state.trail.length === 0) {
      state.x = state.targetX
      state.y = state.targetY
    }
    const last = state.trail[state.trail.length - 1]
    if (!last || Math.hypot(last.x - state.targetX, last.y - state.targetY) > 2.5) {
      state.trail.push({ x: state.targetX, y: state.targetY, age: 0 })
    }
    if (reduceMotion) drawRef.current(16)
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    setPointer(event)
    const state = stateRef.current
    if (!state) return
    state.ripples.push({ x: state.targetX, y: state.targetY, radius: 8, life: 1 })
    if (event.pointerType === 'touch') {
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    if (reduceMotion) drawRef.current(16)
  }

  const handleReset = () => {
    setSize(DEFAULT_SIZE)
    setTrailLength(DEFAULT_TRAIL)
    resetRef.current()
  }

  return (
    <div>
      <div
        ref={stageRef}
        onPointerMove={setPointer}
        onPointerDown={handlePointerDown}
        onPointerEnter={setPointer}
        onPointerLeave={() => {
          const state = stateRef.current
          if (state) state.active = false
        }}
        className="relative h-[360px] touch-none overflow-hidden rounded-[1.35rem] bg-[#0b0b0f] sm:h-[440px]"
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-5">
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
            Canvas / Aura
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-pulse rounded-full bg-[#7cc0ff]/60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#7cc0ff]" />
            </span>
            Live
          </span>
        </div>

        <div
          className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 transition-opacity duration-700 ${
            hasInteracted ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60">
            <Move size={16} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <p className="text-[12px] font-medium text-white/50">Move your cursor. Drag to paint light.</p>
        </div>

        <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 sm:bottom-5 sm:left-5 sm:right-5">
          <span className="text-[10px] text-white/30">Mouse / touch enabled</span>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/25">
            exp_01
          </span>
        </div>
      </div>

      <div className="mt-3 rounded-[1.25rem] border border-hairline bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="grid flex-1 gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="flex items-center justify-between text-[11px] font-medium">
                Aura size
                <span className="font-mono text-[10px] text-muted">{size}px</span>
              </span>
              <input
                type="range"
                min={52}
                max={160}
                step={4}
                value={size}
                onChange={(event) => setSize(Number(event.target.value))}
                className="range mt-1"
                aria-label="Aura size"
              />
            </label>
            <label className="block">
              <span className="flex items-center justify-between text-[11px] font-medium">
                Trail
                <span className="font-mono text-[10px] text-muted">{trailLength}</span>
              </span>
              <input
                type="range"
                min={0}
                max={96}
                step={4}
                value={trailLength}
                onChange={(event) => setTrailLength(Number(event.target.value))}
                className="range mt-1"
                aria-label="Trail length"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 self-start rounded-full border border-hairline px-4 text-[11px] font-medium text-muted transition-colors hover:border-ink/20 hover:text-ink sm:self-auto"
          >
            <RotateCcw size={12} strokeWidth={1.8} aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}
