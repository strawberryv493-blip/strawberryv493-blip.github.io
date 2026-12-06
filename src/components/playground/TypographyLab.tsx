import { useState } from 'react'
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  RotateCcw,
  Type,
} from 'lucide-react'
import { cn } from '../../lib/cn'

type TextAlign = 'left' | 'center' | 'right'

const DEFAULTS = {
  text: 'Type is a voice.',
  size: 76,
  tracking: -0.035,
  weight: 520,
  align: 'left' as TextAlign,
  color: '#1D1D1F',
}

const textColors = ['#1D1D1F', '#0071E3', '#7B4A36', '#5B6555', '#D4462F']

export function TypographyLab() {
  const [text, setText] = useState(DEFAULTS.text)
  const [size, setSize] = useState(DEFAULTS.size)
  const [tracking, setTracking] = useState(DEFAULTS.tracking)
  const [weight, setWeight] = useState(DEFAULTS.weight)
  const [align, setAlign] = useState<TextAlign>(DEFAULTS.align)
  const [color, setColor] = useState(DEFAULTS.color)

  const reset = () => {
    setText(DEFAULTS.text)
    setSize(DEFAULTS.size)
    setTracking(DEFAULTS.tracking)
    setWeight(DEFAULTS.weight)
    setAlign(DEFAULTS.align)
    setColor(DEFAULTS.color)
  }

  return (
    <div>
      <div className="overflow-hidden rounded-[1.35rem] border border-hairline bg-white">
        <div className="flex items-center justify-between border-b border-hairline px-4 py-3 sm:px-5">
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            Typography / Live preview
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
            <Type size={11} strokeWidth={1.7} aria-hidden="true" />
            Variable
          </span>
        </div>

        <div className="flex min-h-[340px] items-center bg-[#f5f5f7] p-6 sm:min-h-[390px] sm:p-10">
          <p
            className="w-full whitespace-pre-wrap break-words leading-[0.95] tracking-[-0.02em]"
            style={{
              fontSize: `${size}px`,
              letterSpacing: `${tracking}em`,
              fontWeight: weight,
              textAlign: align,
              color: text.trim() ? color : '#a1a1a6',
              wordBreak: 'break-word',
            }}
          >
            {text.trim() ? text : 'Start typing…'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-4 py-3 text-[10px] text-muted sm:px-5">
          <span className="font-mono uppercase tracking-[0.12em]">Inter Variable</span>
          <span>
            {size}px / {weight} / {tracking.toFixed(3)}em
          </span>
        </div>
      </div>

      <div className="mt-3 rounded-[1.25rem] border border-hairline bg-white p-4 sm:p-5">
        <label className="block">
          <span className="field-label">
            Your text
            <span className="font-mono text-[10px] font-normal text-muted">{text.length} / 120</span>
          </span>
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={2}
            maxLength={120}
            placeholder="Type something…"
            className="field resize-none"
          />
        </label>

        <div className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2">
          <label className="block">
            <span className="flex items-center justify-between text-[11px] font-medium">
              Size
              <span className="font-mono text-[10px] font-normal text-muted">{size}px</span>
            </span>
            <input
              type="range"
              min={28}
              max={120}
              step={1}
              value={size}
              onChange={(event) => setSize(Number(event.target.value))}
              className="range mt-1"
              aria-label="Font size"
            />
          </label>

          <label className="block">
            <span className="flex items-center justify-between text-[11px] font-medium">
              Letter spacing
              <span className="font-mono text-[10px] font-normal text-muted">
                {tracking.toFixed(3)}em
              </span>
            </span>
            <input
              type="range"
              min={-0.06}
              max={0.2}
              step={0.005}
              value={tracking}
              onChange={(event) => setTracking(Number(event.target.value))}
              className="range mt-1"
              aria-label="Letter spacing"
            />
          </label>

          <label className="block">
            <span className="flex items-center justify-between text-[11px] font-medium">
              Weight
              <span className="font-mono text-[10px] font-normal text-muted">{weight}</span>
            </span>
            <input
              type="range"
              min={200}
              max={900}
              step={10}
              value={weight}
              onChange={(event) => setWeight(Number(event.target.value))}
              className="range mt-1"
              aria-label="Font weight"
            />
          </label>

          <div>
            <span className="text-[11px] font-medium">Alignment</span>
            <div
              className="mt-2 inline-flex rounded-full border border-hairline bg-canvas p-0.5"
              role="group"
              aria-label="Text alignment"
            >
              {(
                [
                  { value: 'left', label: 'Align left', Icon: AlignLeft },
                  { value: 'center', label: 'Align center', Icon: AlignCenter },
                  { value: 'right', label: 'Align right', Icon: AlignRight },
                ] as const
              ).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setAlign(option.value)}
                  aria-label={option.label}
                  aria-pressed={align === option.value}
                  className={cn(
                    'flex h-8 w-9 items-center justify-center rounded-full transition-colors',
                    align === option.value
                      ? 'bg-white text-ink shadow-sm'
                      : 'text-muted hover:text-ink',
                  )}
                >
                  <option.Icon size={14} strokeWidth={1.7} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4">
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2.5 text-[11px] font-medium">
              <input
                type="color"
                value={color}
                onChange={(event) => setColor(event.target.value)}
                className="h-8 w-8 cursor-pointer rounded-full border border-hairline bg-transparent p-0"
                aria-label="Text colour"
              />
              <span className="font-mono text-[10px] font-normal uppercase text-muted">{color}</span>
            </label>
            <div className="flex items-center gap-1.5" aria-label="Colour presets">
              {textColors.map((swatch) => (
                <button
                  key={swatch}
                  type="button"
                  onClick={() => setColor(swatch)}
                  aria-label={`Use colour ${swatch}`}
                  aria-pressed={color === swatch}
                  className={cn(
                    'h-4 w-4 rounded-full border transition-transform hover:scale-110',
                    color === swatch ? 'border-ink/40 ring-1 ring-ink/20' : 'border-black/10',
                  )}
                  style={{ backgroundColor: swatch }}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={reset}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-hairline px-4 text-[11px] font-medium text-muted transition-colors hover:border-ink/20 hover:text-ink"
          >
            <RotateCcw size={12} strokeWidth={1.8} aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}
