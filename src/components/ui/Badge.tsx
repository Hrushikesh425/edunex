import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'
import type { Level } from '../../types'

type Tone = 'neutral' | 'forest' | 'gold' | 'accent' | 'outline'

const tones: Record<Tone, string> = {
  neutral: 'border-line bg-paper text-muted',
  forest: 'border-forest-200 bg-forest-50 text-forest-800',
  gold: 'border-gold-soft bg-gold-soft/35 text-[#6f571a]',
  accent: 'border-accent-light bg-accent-soft text-accent-dark',
  outline: 'border-forest-900/25 bg-transparent text-forest-900',
}

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode
  tone?: Tone
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium leading-none tracking-[0.02em]',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

export function LevelBadge({ level }: { level: Level }) {
  const tone: Tone = level === 'Beginner' ? 'forest' : level === 'Intermediate' ? 'gold' : 'accent'
  return <Badge tone={tone}>{level}</Badge>
}
