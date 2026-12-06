import { Link } from 'react-router-dom'
import { cn } from '../lib/cn'

interface BrandMarkProps {
  className?: string
  onClick?: () => void
  inverted?: boolean
}

export function BrandMark({ className, onClick, inverted = false }: BrandMarkProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="VOID. — return to home"
      className={cn(
        'inline-flex items-baseline text-[17px] font-semibold leading-none tracking-[-0.055em] transition-opacity duration-300 hover:opacity-65',
        inverted ? 'text-white' : 'text-ink',
        className,
      )}
    >
      VOID<span className="text-accent">.</span>
    </Link>
  )
}
