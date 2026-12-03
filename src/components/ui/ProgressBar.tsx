import { cn } from '../../lib/utils'

export function ProgressBar({
  value,
  className,
  label,
}: {
  value: number
  className?: string
  label?: string
}) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)))
  return (
    <div
      className={cn('h-1.5 w-full overflow-hidden rounded-full bg-forest-100', className)}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? 'Course progress'}
    >
      <div
        className="h-full rounded-full bg-forest-700 transition-[width] duration-500 ease-editorial"
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
