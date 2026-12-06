import { useEffect, useState } from 'react'
import { Check, Copy, RotateCcw } from 'lucide-react'
import { cn } from '../../lib/cn'

interface Palette {
  background: string
  foreground: string
  accent: string
}

const DEFAULT_PALETTE: Palette = {
  background: '#F1EFE9',
  foreground: '#1D1D1F',
  accent: '#0071E3',
}

const presets: Array<{ name: string; palette: Palette }> = [
  { name: 'Bone', palette: DEFAULT_PALETTE },
  { name: 'Ink', palette: { background: '#0E0E12', foreground: '#F5F5F7', accent: '#7CB7FF' } },
  { name: 'Cobalt', palette: { background: '#0057C8', foreground: '#F8FBFF', accent: '#FFC857' } },
  { name: 'Clay', palette: { background: '#C76D49', foreground: '#20110C', accent: '#F4E7D3' } },
  { name: 'Moss', palette: { background: '#45513F', foreground: '#EFF1E8', accent: '#D8C9A3' } },
]

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ]
}

function relativeLuminance(hex: string): number {
  return hexToRgb(hex)
    .map((channel) => {
      const value = channel / 255
      return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
    })
    .reduce((total, channel, index) => total + channel * [0.2126, 0.7152, 0.0722][index], 0)
}

function contrastRatio(first: string, second: string): number {
  const firstLuminance = relativeLuminance(first)
  const secondLuminance = relativeLuminance(second)
  const lighter = Math.max(firstLuminance, secondLuminance)
  const darker = Math.min(firstLuminance, secondLuminance)
  return (lighter + 0.05) / (darker + 0.05)
}

export function ColorStudioLab() {
  const [palette, setPalette] = useState<Palette>(DEFAULT_PALETTE)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')
  const ratio = contrastRatio(palette.background, palette.foreground)

  useEffect(() => {
    if (copyState === 'idle') return
    const timeout = window.setTimeout(() => setCopyState('idle'), 2400)
    return () => window.clearTimeout(timeout)
  }, [copyState])

  const updateColor = (key: keyof Palette, value: string) => {
    setPalette((current) => ({ ...current, [key]: value }))
    setCopyState('idle')
  }

  const applyPreset = (preset: Palette) => {
    setPalette(preset)
    setCopyState('idle')
  }

  const reset = () => {
    setPalette(DEFAULT_PALETTE)
    setCopyState('idle')
  }

  const copyPalette = async () => {
    const value = `${palette.background}, ${palette.foreground}, ${palette.accent}`
    try {
      await navigator.clipboard.writeText(value)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
  }

  const contrastLabel = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'Low'

  return (
    <div>
      <div className="overflow-hidden rounded-[1.35rem] border border-hairline">
        <div
          className="relative flex min-h-[360px] flex-col justify-between p-5 transition-colors duration-500 sm:min-h-[430px] sm:p-8"
          style={{ backgroundColor: palette.background, color: palette.foreground }}
          aria-label="Colour palette live preview"
        >
          <div className="flex items-start justify-between gap-4">
            <span
              className="font-mono text-[9px] uppercase tracking-[0.18em]"
              style={{ color: `${palette.foreground}99` }}
            >
              Palette study / 04
            </span>
            <span
              className="flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[9px] uppercase tracking-[0.1em]"
              style={{ borderColor: `${palette.foreground}33`, color: `${palette.foreground}99` }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: palette.accent }}
              />
              Live
            </span>
          </div>

          <div className="my-10">
            <p
              className="max-w-[15ch] text-[clamp(2.5rem,6vw,5.3rem)] font-medium leading-[0.93] tracking-[-0.06em]"
              style={{ color: palette.foreground }}
            >
              A study in <span className="font-serif italic">colour.</span>
            </p>
            <p
              className="mt-5 max-w-[36ch] text-[12px] leading-[1.7] sm:text-[13px]"
              style={{ color: `${palette.foreground}a6` }}
            >
              A palette is not a collection of colours. It is a set of relationships, shaped by
              contrast, temperature and restraint.
            </p>
          </div>

          <div
            className="flex flex-wrap items-end justify-between gap-5 border-t pt-5"
            style={{ borderColor: `${palette.foreground}26` }}
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-full text-[17px] font-medium"
                style={{ backgroundColor: palette.accent, color: palette.background }}
              >
                Aa
              </span>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.1em]">Accent / 01</p>
                <p className="mt-1 font-mono text-[10px]" style={{ color: `${palette.foreground}80` }}>
                  {palette.accent.toUpperCase()}
                </p>
              </div>
            </div>

            <div className="flex gap-2" aria-hidden="true">
              {[palette.accent, palette.foreground].map((color, index) => (
                <span
                  key={`${color}-${index}`}
                  className="block rounded-full border"
                  style={{
                    width: index === 0 ? 28 : 20,
                    height: index === 0 ? 28 : 20,
                    backgroundColor: color,
                    borderColor: `${palette.background}66`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-[1.25rem] border border-hairline bg-white p-4 sm:p-5">
        <div className="grid gap-4 sm:grid-cols-3">
          {(
            [
              { key: 'background', label: 'Background' },
              { key: 'foreground', label: 'Foreground' },
              { key: 'accent', label: 'Accent' },
            ] as const
          ).map((control) => (
            <label key={control.key} className="block">
              <span className="flex items-center justify-between text-[11px] font-medium">
                {control.label}
                <span className="font-mono text-[9px] font-normal uppercase text-muted">
                  {palette[control.key]}
                </span>
              </span>
              <input
                type="color"
                value={palette[control.key]}
                onChange={(event) => updateColor(control.key, event.target.value)}
                className="color-swatch mt-2"
                aria-label={`${control.label} colour`}
              />
            </label>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4">
          <div className="flex flex-wrap items-center gap-2" aria-label="Palette presets">
            {presets.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => applyPreset(preset.palette)}
                aria-pressed={palette.background === preset.palette.background}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10px] font-medium transition-colors',
                  palette.background === preset.palette.background
                    ? 'border-ink/20 bg-ink/[0.04] text-ink'
                    : 'border-hairline text-muted hover:border-ink/20 hover:text-ink',
                )}
              >
                <span className="flex -space-x-0.5" aria-hidden="true">
                  {[preset.palette.background, preset.palette.accent, preset.palette.foreground].map(
                    (color, index) => (
                      <span
                        key={`${preset.name}-${index}`}
                        className="h-2.5 w-2.5 rounded-full border border-white"
                        style={{ backgroundColor: color }}
                      />
                    ),
                  )}
                </span>
                {preset.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'inline-flex h-8 items-center gap-1.5 rounded-full border px-3 font-mono text-[9px] uppercase tracking-[0.08em]',
                ratio >= 4.5
                  ? 'border-[#3f7a53]/20 bg-[#edf4ee] text-[#3f7a53]'
                  : 'border-[#b44c3a]/20 bg-[#fbeeeb] text-[#a33e2d]',
              )}
              title="WCAG contrast between foreground and background"
            >
              {ratio.toFixed(1)}:1 — {contrastLabel}
            </span>

            <button
              type="button"
              onClick={copyPalette}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-hairline px-3.5 text-[11px] font-medium text-muted transition-colors hover:border-ink/20 hover:text-ink"
            >
              {copyState === 'copied' ? (
                <Check size={12} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Copy size={12} strokeWidth={1.8} aria-hidden="true" />
              )}
              {copyState === 'copied' ? 'Copied' : copyState === 'error' ? 'Copy failed' : 'Copy colours'}
            </button>

            <button
              type="button"
              onClick={reset}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-hairline px-3.5 text-[11px] font-medium text-muted transition-colors hover:border-ink/20 hover:text-ink"
            >
              <RotateCcw size={12} strokeWidth={1.8} aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {copyState === 'copied'
            ? 'Palette copied to clipboard.'
            : copyState === 'error'
              ? 'Could not copy the palette.'
              : ''}
        </p>
      </div>
    </div>
  )
}
