import { Bookmark, BookmarkCheck, FileText, ListChecks, Table2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { CommunityResource, Resource, ResourceType } from '../../types'
import { categoryById } from '../../data/categories'
import { formatDate } from '../../lib/utils'
import { Badge } from '../ui/Badge'

const typeIcons: Record<ResourceType, LucideIcon> = {
  Guide: FileText,
  Checklist: ListChecks,
  Worksheet: Table2,
  Template: FileText,
}

type ResourceLike = Resource | CommunityResource

export function ResourceCard({
  resource,
  saved,
  onRead,
  onSave,
  contributed = false,
}: {
  resource: ResourceLike
  saved: boolean
  onRead: (resource: ResourceLike) => void
  onSave: (resource: ResourceLike) => void
  contributed?: boolean
}) {
  const category = categoryById[resource.categoryId]
  const Icon = typeIcons[resource.type]

  return (
    <article className="flex h-full flex-col rounded-md border border-line bg-paper p-5 transition-colors duration-300 hover:border-forest-300">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.1em] text-forest-700">
          <Icon className="h-3 w-3" aria-hidden="true" />
          {resource.type}
        </span>
        <button
          type="button"
          onClick={() => onSave(resource)}
          className="rounded p-1.5 text-muted transition-colors hover:bg-forest-50 hover:text-forest-800"
          aria-label={saved ? `Remove ${resource.title} from saved resources` : `Save ${resource.title}`}
          aria-pressed={saved}
        >
          {saved ? (
            <BookmarkCheck className="h-[18px] w-[18px] text-forest-700" aria-hidden="true" />
          ) : (
            <Bookmark className="h-[18px] w-[18px]" aria-hidden="true" />
          )}
        </button>
      </div>

      <h3 className="mt-3 font-display text-[15px] font-semibold leading-snug tracking-[-0.01em] text-ink">
        {resource.title}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-muted">
        {resource.summary}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Badge tone="neutral">{category.name}</Badge>
        {'readingTime' in resource ? (
          <span className="text-[11px] text-muted">{resource.readingTime}</span>
        ) : null}
        {contributed ? <Badge tone="accent">Your contribution</Badge> : null}
      </div>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
          <span className="truncate text-[10.5px] text-muted">
            {'createdAt' in resource
              ? `Shared ${formatDate(resource.createdAt)}`
              : resource.author}
          </span>
          <button
            type="button"
            onClick={() => onRead(resource)}
            className="shrink-0 text-[12px] font-semibold text-forest-900 underline decoration-forest-300 decoration-1 underline-offset-4 transition-colors hover:text-forest-950 hover:decoration-forest-700"
          >
            Read
          </button>
        </div>
      </div>
    </article>
  )
}
