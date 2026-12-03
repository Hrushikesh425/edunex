import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface SectionHeadingProps {
  eyebrow: string
  index?: string
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  invert?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  action,
  invert = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10', className)}>
      <div className="lg:col-span-7">
        <p className={invert ? 'eyebrow-light' : 'eyebrow'}>
          {index ? (
            <span
              className={cn(
                'mr-3 inline-block border-r pr-3 tabular-nums',
                invert ? 'border-forest-700 text-gold-soft' : 'border-line text-accent',
              )}
            >
              {index}
            </span>
          ) : null}
          {eyebrow}
        </p>
        <h2
          className={cn(
            'mt-4 text-[1.85rem] leading-[1.1] tracking-[-0.03em] sm:text-[2.35rem] lg:text-[2.7rem]',
            invert ? 'text-cream' : 'text-ink',
          )}
        >
          {title}
        </h2>
      </div>
      {description || action ? (
        <div className="lg:col-span-5 lg:pb-1">
          {description ? (
            <div
              className={cn(
                'max-w-md text-[15px] leading-relaxed',
                invert ? 'text-forest-200' : 'text-muted',
              )}
            >
              {description}
            </div>
          ) : null}
          {action ? <div className="mt-5">{action}</div> : null}
        </div>
      ) : null}
    </div>
  )
}
