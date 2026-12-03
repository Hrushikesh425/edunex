import { Link } from 'react-router-dom'
import { cn } from '../../lib/utils'

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link
      to="/"
      className={cn('group inline-flex items-center gap-2.5', className)}
      aria-label="EduNex home"
    >
      <span
        className={cn(
          'grid h-9 w-9 place-items-center rounded-[9px] transition-colors',
          light ? 'bg-cream text-forest-950' : 'bg-forest-900 text-cream',
        )}
      >
        <svg viewBox="0 0 64 64" className="h-[26px] w-[26px]" aria-hidden="true">
          <path
            d="M16 39c6-1 11.5-3.8 16-8.5V22c-4.8 4.6-10.4 7-16 7.5V39Z"
            fill="currentColor"
          />
          <path
            d="M48 39c-6-1-11.5-3.8-16-8.5V22c4.8 4.6 10.4 7 16 7.5V39Z"
            fill="currentColor"
          />
          <path d="M32 30.5V47" stroke="#BC5F2A" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="16" r="3.5" fill="#B9922F" />
        </svg>
      </span>
      <span
        className={cn(
          'font-display text-[1.32rem] font-extrabold tracking-[-0.035em]',
          light ? 'text-cream' : 'text-forest-950',
        )}
      >
        EduNex
      </span>
    </Link>
  )
}
