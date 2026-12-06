import { useState } from 'react'
import { motion, useReducedMotion, type TargetAndTransition } from 'framer-motion'
import { Play, RotateCcw } from 'lucide-react'
import { cn } from '../../lib/cn'

type MotionMode = 'lift' | 'drift' | 'rotate' | 'pulse'
type MotionSpeed = 'calm' | 'natural' | 'quick'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

const modes: Array<{
  id: MotionMode
  label: string
  note: string
  animate: TargetAndTransition
}> = [
  {
    id: 'lift',
    label: 'Lift',
    note: 'A weighted rise, then a soft return.',
    animate: { y: [0, -44, 0], scale: [1, 1.035, 1] },
  },
  {
    id: 'drift',
    label: 'Drift',
    note: 'A lateral move with a little attitude.',
    animate: { x: [0, 64, 0], y: [0, -8, 0], rotate: [0, 4, 0] },
  },
  {
    id: 'rotate',
    label: 'Rotate',
    note: 'A full turn, slowed at the edges.',
    animate: { rotate: [0, 180, 360], scale: [1, 1.05, 1] },
  },
  {
    id: 'pulse',
    label: 'Pulse',
    note: 'A single breath, in and out.',
    animate: { scale: [1, 1.16, 0.96, 1], borderRadius: ['24%', '34%', '24%'] },
  },
]

const durations: Record<MotionSpeed, number> = {
  calm: 1.5,
  natural: 1,
  quick: 0.58,
}

export function MotionLab() {
  const [activeMode, setActiveMode] = useState<MotionMode>('lift')
  const [speed, setSpeed] = useState<MotionSpeed>('natural')
  const [replayKey, setReplayKey] = useState(0)
  const reduceMotion = useReducedMotion()
  const active = modes.find((mode) => mode.id === activeMode) ?? modes[0]

  const trigger = (mode: MotionMode) => {
    setActiveMode(mode)
    setReplayKey((value) => value + 1)
  }

  const reset = () => {
    setActiveMode('lift')
    setSpeed('natural')
    setReplayKey((value) => value + 1)
  }

  return (
    <div>
      <div className="overflow-hidden rounded-[1.35rem] border border-hairline bg-[#ececea]">
        <div className="flex items-center justify-between border-b border-black/[0.07] px-4 py-3 sm:px-5">
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/40">
            Motion / Playground
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">
            {active.label} — {speed}
          </span>
        </div>

        <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden p-8 sm:min-h-[430px]">
          <div
            className="fine-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_5%,transparent_74%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[18rem] w-[18rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.06] sm:h-[23rem] sm:w-[23rem]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[12rem] w-[12rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink/[0.08] sm:h-[16rem] sm:w-[16rem]"
            aria-hidden="true"
          />

          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[11rem] w-[11rem] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border border-ink/10 sm:h-[14rem] sm:w-[14rem]"
            />
            <motion.div
              key={`${activeMode}-${replayKey}`}
              initial={{ x: 0, y: 0, rotate: 0, scale: 1, borderRadius: '24%' }}
              animate={active.animate}
              transition={{
                duration: durations[speed],
                ease: EASE,
              }}
              style={{ transformOrigin: '50% 50%' }}
              className="relative flex h-40 w-28 flex-col justify-between bg-ink p-4 text-white shadow-[0_30px_70px_-24px_rgba(15,15,20,0.55)] sm:h-48 sm:w-36"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/45">
                  05
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              </div>
              <div className="flex flex-1 items-center justify-center">
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/15 sm:h-16 sm:w-16">
                  <span className="h-7 w-7 rounded-full bg-[#3b8ee8] sm:h-8 sm:w-8" />
                </span>
              </div>
              <div className="flex items-end justify-between">
                <span className="text-[12px] font-medium tracking-[-0.03em]">VOID.</span>
                <span className="font-serif text-[14px] italic text-white/55">move</span>
              </div>
            </motion.div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-4 sm:p-5">
            <span className="max-w-[32ch] text-[10px] leading-[1.5] text-ink/40">{active.note}</span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/25">
              exp_05
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-[1.25rem] border border-hairline bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          {modes.map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => trigger(mode.id)}
              aria-pressed={activeMode === mode.id}
              className={cn(
                'inline-flex h-9 items-center rounded-full border px-4 text-[11px] font-medium transition-colors',
                activeMode === mode.id
                  ? 'border-ink bg-ink text-white'
                  : 'border-hairline text-muted hover:border-ink/20 hover:text-ink',
              )}
            >
              {mode.label}
            </button>
          ))}

          <span className="mx-1 hidden h-5 w-px bg-hairline sm:block" aria-hidden="true" />

          <div
            className="inline-flex rounded-full border border-hairline bg-canvas p-0.5"
            role="group"
            aria-label="Animation speed"
          >
            {(
              [
                { id: 'calm', label: 'Calm' },
                { id: 'natural', label: 'Natural' },
                { id: 'quick', label: 'Quick' },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  setSpeed(option.id)
                  setReplayKey((value) => value + 1)
                }}
                aria-pressed={speed === option.id}
                className={cn(
                  'h-8 rounded-full px-3 text-[10px] font-medium transition-colors',
                  speed === option.id ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink',
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted/70">
            cubic-bezier(0.16, 1, 0.3, 1)
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setReplayKey((value) => value + 1)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-hairline px-4 text-[11px] font-medium text-muted transition-colors hover:border-ink/20 hover:text-ink"
            >
              <Play size={12} strokeWidth={1.8} aria-hidden="true" />
              Replay
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-hairline px-4 text-[11px] font-medium text-muted transition-colors hover:border-ink/20 hover:text-ink"
            >
              <RotateCcw size={12} strokeWidth={1.8} aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {reduceMotion && (
          <p className="mt-3 border-t border-hairline pt-3 text-[11px] leading-[1.6] text-muted">
            Your system is set to reduce motion. These previews are triggered explicitly, so you can
            still explore them one at a time.
          </p>
        )}
      </div>
    </div>
  )
}
