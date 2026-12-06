import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '../lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'light' | 'light-outline'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: ReactNode
  to?: string
  href?: string
  onClick?: () => void
  className?: string
  variant?: ButtonVariant
  size?: ButtonSize
  arrow?: boolean
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  ariaLabel?: string
  external?: boolean
}

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-white hover:bg-[#2c2c2e] active:bg-black',
  secondary: 'border border-ink/15 bg-transparent text-ink hover:border-ink/25 hover:bg-ink/[0.04]',
  accent: 'bg-accent text-white hover:bg-[#0077ed] active:bg-[#0068d1]',
  ghost: 'bg-transparent text-ink hover:bg-ink/[0.05]',
  light: 'bg-white text-ink hover:bg-white/90',
  'light-outline': 'border border-white/25 bg-transparent text-white hover:bg-white/[0.08]',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 gap-1.5 px-4 text-[12px]',
  md: 'h-12 gap-2 px-6 text-[14px]',
  lg: 'h-14 gap-2.5 px-7 text-[14px] sm:px-8 sm:text-[15px]',
}

export function Button({
  children,
  to,
  href,
  onClick,
  className,
  variant = 'primary',
  size = 'md',
  arrow = false,
  type = 'button',
  disabled = false,
  ariaLabel,
  external = false,
}: ButtonProps) {
  const classes = cn(
    'group/button inline-flex select-none items-center justify-center whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,border-color,color,transform,opacity] duration-300 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className,
  )

  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden="true"
          size={size === 'sm' ? 14 : 16}
          strokeWidth={1.8}
          className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        aria-label={ariaLabel}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  )
}
