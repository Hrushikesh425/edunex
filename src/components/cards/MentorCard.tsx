import { CalendarClock, MapPin, Video } from 'lucide-react'
import type { Mentor } from '../../types'
import { categoryById } from '../../data/categories'
import { Avatar } from '../ui/Avatar'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'

export function MentorCard({
  mentor,
  requestSent,
  onRequest,
}: {
  mentor: Mentor
  requestSent: boolean
  onRequest: (mentor: Mentor) => void
}) {
  const category = categoryById[mentor.categoryId]

  return (
    <article className="flex h-full flex-col rounded-md border border-line bg-paper p-5 transition-colors duration-300 hover:border-forest-300">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar name={mentor.name} tone={mentor.tone} className="h-11 w-11 text-sm" />
          <div>
            <h3 className="font-display text-[15px] font-semibold leading-tight tracking-[-0.01em] text-ink">
              {mentor.name}
              <span className="ml-1.5 font-sans text-[12px] font-normal text-muted">
                {mentor.age}
              </span>
            </h3>
            <p className="mt-0.5 text-[12px] text-muted">{mentor.role}</p>
          </div>
        </div>
        <Badge tone="neutral" className="shrink-0">
          Sample
        </Badge>
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-[11.5px] text-muted">
        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
        {mentor.city}
        <span className="mx-1 h-1 w-1 rounded-full bg-line" aria-hidden="true" />
        {category.name}
      </p>

      <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-muted">{mentor.bio}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {mentor.skills.map((skill) => (
          <Badge key={skill} tone="forest" className="font-normal">
            {skill}
          </Badge>
        ))}
      </div>

      <dl className="mt-4 space-y-2 border-t border-line pt-3.5 text-[11.5px] text-muted">
        <div className="flex items-center gap-2">
          <CalendarClock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <dt className="sr-only">Availability</dt>
          <dd>{mentor.availability}</dd>
        </div>
        <div className="flex items-center gap-2">
          <Video className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <dt className="sr-only">Session mode</dt>
          <dd>{mentor.modes.join(' · ')}</dd>
        </div>
      </dl>

      <div className="mt-auto pt-4">
        <Button
          variant={requestSent ? 'secondary' : 'primary'}
          size="sm"
          className="w-full"
          onClick={() => onRequest(mentor)}
          disabled={requestSent}
        >
          {requestSent ? 'Request sent' : 'Request a learning session'}
        </Button>
      </div>
    </article>
  )
}
