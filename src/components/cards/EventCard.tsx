import type { ReactNode } from 'react'
import { Clock, MapPin, Users, Video } from 'lucide-react'
import type { EventItem } from '../../types'
import { categoryById } from '../../data/categories'
import { formatDateParts, formatTime } from '../../lib/utils'
import { Badge } from '../ui/Badge'

export function EventCard({ event, action }: { event: EventItem; action?: ReactNode }) {
  const date = formatDateParts(event.date)
  const category = categoryById[event.categoryId]

  return (
    <article className="flex flex-col gap-5 rounded-md border border-line bg-paper p-5 transition-colors duration-300 hover:border-forest-300 sm:flex-row">
      <div className="flex shrink-0 items-center gap-3 sm:w-[74px] sm:flex-col sm:items-start sm:gap-1 sm:border-r sm:border-line sm:pr-5">
        <p className="font-display text-[1.75rem] font-semibold leading-none tracking-[-0.03em] text-forest-900">
          {date.day}
        </p>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            {date.month}
          </p>
          <p className="text-[11px] text-muted">{date.weekday}</p>
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={event.mode === 'Online' ? 'forest' : 'gold'}>
            {event.mode === 'Online' ? (
              <Video className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Users className="h-3 w-3" aria-hidden="true" />
            )}
            {event.mode}
          </Badge>
          <span className="text-[11px] uppercase tracking-[0.12em] text-muted">
            {category.name}
          </span>
        </div>

        <h3 className="mt-2.5 font-display text-[1.12rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
          {event.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted">
          {event.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[11.5px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {formatTime(event.date)} – {event.endTime}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {event.location}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11.5px] text-muted">
            Hosted by <span className="text-ink">{event.host}</span>
          </p>
          {action}
        </div>
      </div>
    </article>
  )
}
