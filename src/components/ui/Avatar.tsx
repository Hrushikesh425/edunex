import { cn, initials } from '../../lib/utils'

type Tone = 'forest' | 'accent' | 'gold' | 'slate' | 'rose' | 'teal'

const tones: Record<Tone, string> = {
  forest: 'border-forest-200 bg-forest-100 text-forest-800',
  accent: 'border-accent-light bg-accent-soft text-accent-dark',
  gold: 'border-gold-soft bg-gold-soft/50 text-[#6f571a]',
  slate: 'border-[#D2D8D4] bg-[#E6E9E7] text-[#44504A]',
  rose: 'border-[#E9C9CD] bg-[#F5E4E6] text-[#8A3A45]',
  teal: 'border-[#C4DED8] bg-[#DFEDEA] text-[#215F56]',
}

export function Avatar({
  name,
  tone = 'forest',
  className,
}: {
  name: string
  tone?: Tone
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full border font-display text-sm font-semibold tracking-wide',
        tones[tone],
        className,
      )}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  )
}
