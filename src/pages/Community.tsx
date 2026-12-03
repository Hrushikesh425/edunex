import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  CalendarX,
  Check,
  Clock,
  Info,
  MapPin,
  Plus,
  Search,
  SearchX,
  Share2,
  ShieldCheck,
  Users,
  Video,
} from 'lucide-react'
import { categories, categoryById } from '../data/categories'
import { events } from '../data/events'
import { resources } from '../data/resources'
import type {
  CategoryId,
  CommunityResource,
  EventItem,
  EventMode,
  EventRegistration,
  ResourceType,
  SavedResource,
} from '../types'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { usePageTitle } from '../hooks/usePageTitle'
import {
  getContributions,
  getEventRegistrations,
  getSavedResources,
  makeId,
  saveContributions,
  saveEventRegistrations,
  saveSavedResources,
} from '../lib/storage'
import { cn, formatDate, formatDateParts, formatTime, isFuture, sortByDate } from '../lib/utils'
import { EventCard } from '../components/cards/EventCard'
import { ResourceCard } from '../components/cards/ResourceCard'
import { Badge } from '../components/ui/Badge'
import { Button, buttonStyles } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { Input, Select, Textarea } from '../components/ui/Field'
import { Modal } from '../components/ui/Modal'
import { PageHeader } from '../components/ui/PageHeader'

type ResourceLike = (typeof resources)[number] | CommunityResource
type ModeFilter = 'All' | EventMode
type TypeFilter = 'All' | ResourceType

const resourceTypes: TypeFilter[] = ['All', 'Guide', 'Checklist', 'Worksheet', 'Template']

const typeTone: Record<ResourceType, string> = {
  Guide: 'forest',
  Checklist: 'gold',
  Worksheet: 'neutral',
  Template: 'accent',
}

interface ResourceFormState {
  title: string
  type: ResourceType
  categoryId: CategoryId
  summary: string
  content: string
}

const emptyResourceForm: ResourceFormState = {
  title: '',
  type: 'Guide',
  categoryId: 'digital-literacy',
  summary: '',
  content: '',
}

export function Community() {
  usePageTitle('Community learning')
  const { user } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const [modeFilter, setModeFilter] = useState<ModeFilter>('All')
  const [eventQuery, setEventQuery] = useState('')
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null)
  const [registrations, setRegistrations] = useState<EventRegistration[]>([])

  const [resourceQuery, setResourceQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('All')
  const [saved, setSaved] = useState<SavedResource[]>([])
  const [contributions, setContributions] = useState<CommunityResource[]>([])
  const [reading, setReading] = useState<ResourceLike | null>(null)
  const [shareOpen, setShareOpen] = useState(false)

  useEffect(() => {
    setRegistrations(user ? getEventRegistrations(user.id) : [])
    setSaved(user ? getSavedResources(user.id) : [])
    setContributions(user ? getContributions(user.id) : [])
  }, [user])

  const requireSignIn = (message: string) => {
    addToast('Sign in to continue', message)
    navigate('/login?next=%2Fcommunity')
  }

  const openShare = () => {
    if (!user) {
      requireSignIn('Sign in to share a resource with the community.')
      return
    }
    setShareOpen(true)
  }

  const registeredIds = useMemo(
    () => new Set(registrations.map((registration) => registration.eventId)),
    [registrations],
  )
  const savedIds = useMemo(() => new Set(saved.map((item) => item.resourceId)), [saved])
  const contributionIds = useMemo(
    () => new Set(contributions.map((item) => item.id)),
    [contributions],
  )

  const upcoming = useMemo(() => {
    const search = eventQuery.trim().toLowerCase()
    return sortByDate(events).filter((event) => {
      const matchesUpcoming = isFuture(event.date)
      const matchesMode = modeFilter === 'All' || event.mode === modeFilter
      const matchesSearch =
        !search ||
        event.title.toLowerCase().includes(search) ||
        event.description.toLowerCase().includes(search) ||
        event.location.toLowerCase().includes(search) ||
        event.host.toLowerCase().includes(search) ||
        categoryById[event.categoryId].name.toLowerCase().includes(search)
      return matchesUpcoming && matchesMode && matchesSearch
    })
  }, [modeFilter, eventQuery])

  const allResources = useMemo<ResourceLike[]>(() => {
    const search = resourceQuery.trim().toLowerCase()
    return [...contributions, ...resources].filter((resource) => {
      const matchesType = typeFilter === 'All' || resource.type === typeFilter
      const matchesSearch =
        !search ||
        resource.title.toLowerCase().includes(search) ||
        resource.summary.toLowerCase().includes(search) ||
        categoryById[resource.categoryId].name.toLowerCase().includes(search) ||
        ('authorName' in resource
          ? resource.authorName.toLowerCase().includes(search)
          : resource.author.toLowerCase().includes(search))
      return matchesType && matchesSearch
    })
  }, [contributions, resourceQuery, typeFilter])

  const toggleRegistration = (event: EventItem) => {
    if (!user) {
      requireSignIn('Create a local account to keep a list of community events.')
      return
    }
    const existing = registrations.find((item) => item.eventId === event.id)
    if (existing) {
      const next = registrations.filter((item) => item.eventId !== event.id)
      saveEventRegistrations(user.id, next)
      setRegistrations(next)
      addToast('Registration removed', `“${event.title}” was taken off your list.`)
    } else {
      const next = [
        ...registrations,
        { eventId: event.id, createdAt: new Date().toISOString() },
      ]
      saveEventRegistrations(user.id, next)
      setRegistrations(next)
      addToast(
        'Event saved to your list',
        'This is a prototype registration; no real seat is reserved and no reminder will be sent.',
        'success',
      )
    }
  }

  const handleSaveResource = (resource: ResourceLike) => {
    if (!user) {
      requireSignIn('Sign in to save resources for later.')
      return
    }
    const existing = saved.find((item) => item.resourceId === resource.id)
    if (existing) {
      const next = saved.filter((item) => item.resourceId !== resource.id)
      saveSavedResources(user.id, next)
      setSaved(next)
      addToast('Removed from saved resources', `“${resource.title}” was removed.`)
    } else {
      const next = [
        ...saved,
        { resourceId: resource.id, savedAt: new Date().toISOString() },
      ]
      saveSavedResources(user.id, next)
      setSaved(next)
      addToast('Resource saved', 'You can find it on your dashboard.', 'success')
    }
  }

  const submitResource = (form: ResourceFormState) => {
    if (!user) return
    const contribution: CommunityResource = {
      id: makeId('resource'),
      title: form.title.trim(),
      type: form.type,
      categoryId: form.categoryId,
      summary: form.summary.trim(),
      body: form.content
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean),
      authorName: user.name,
      createdAt: new Date().toISOString(),
    }
    const next = [contribution, ...contributions]
    saveContributions(user.id, next)
    setContributions(next)
    setShareOpen(false)
    addToast(
      'Resource shared locally',
      'It appears first in the resource list and on your dashboard. Other visitors cannot see it in this prototype.',
      'success',
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Community learning"
        title="Learning is a neighbourhood habit."
        description="Discover workshops, join a knowledge-sharing activity or leave a useful resource for the next person. Every listing here is sample content for the prototype."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#events" className={buttonStyles('primary', 'sm')}>
            Upcoming events
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <Button variant="secondary" size="sm" onClick={openShare}>
            Share a resource
            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </PageHeader>

      <section id="events" className="scroll-mt-24 border-b border-line bg-cream">
        <div className="shell py-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="eyebrow">Upcoming events</p>
                  <h2 className="mt-3 text-2xl tracking-[-0.025em] sm:text-[1.9rem]">
                    Workshops and learning circles.
                  </h2>
                </div>
                <p className="text-[11.5px] text-muted">
                  {upcoming.length} of {events.length} sample events
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <label htmlFor="event-search" className="sr-only">
                    Search events
                  </label>
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="event-search"
                    type="search"
                    value={eventQuery}
                    onChange={(event) => setEventQuery(event.target.value)}
                    placeholder="Search events, places or hosts…"
                    className="field h-11 w-full pl-10 text-[13px]"
                  />
                </div>
                <div className="flex gap-2" role="group" aria-label="Filter events by mode">
                  {(['All', 'In person', 'Online'] as ModeFilter[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setModeFilter(mode)}
                      aria-pressed={modeFilter === mode}
                      className={cn(
                        'rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors',
                        modeFilter === mode
                          ? 'border-forest-900 bg-forest-900 text-cream'
                          : 'border-line bg-paper text-forest-800 hover:border-forest-400',
                      )}
                    >
                      {mode === 'All' ? 'All' : mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {upcoming.length > 0 ? (
                  upcoming.map((event) => {
                    const isRegistered = registeredIds.has(event.id)
                    return (
                      <EventCard
                        key={event.id}
                        event={event}
                        action={
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setSelectedEvent(event)}
                              className="text-[12px] font-semibold text-forest-900 underline decoration-forest-300 underline-offset-4 hover:decoration-forest-700"
                            >
                              Details
                            </button>
                            {isRegistered ? (
                              <Badge tone="forest" className="gap-1">
                                <Check className="h-3 w-3" aria-hidden="true" />
                                On your list
                              </Badge>
                            ) : (
                              <Button size="sm" onClick={() => toggleRegistration(event)}>
                                Register
                              </Button>
                            )}
                          </div>
                        }
                      />
                    )
                  })
                ) : (
                  <EmptyState
                    icon={CalendarX}
                    title="No events match that search"
                    description="Try another phrase or switch the mode filter. New sample events would appear here in a live deployment."
                    action={
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setEventQuery('')
                          setModeFilter('All')
                        }}
                      >
                        Reset filters
                      </Button>
                    }
                  />
                )}
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="space-y-4 lg:sticky lg:top-[96px]">
                <div className="rounded-md border border-line bg-paper p-5">
                  <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-accent">
                    <Info className="h-3.5 w-3.5" aria-hidden="true" />
                    Sample listings
                  </p>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">
                    Events, hosts and locations are illustrative. Registering saves the event to your
                    browser; no booking, payment or reminder occurs.
                  </p>
                </div>

                <div className="rounded-md border border-line bg-paper p-5">
                  <h3 className="font-display text-[15px] font-semibold text-ink">
                    What to expect
                  </h3>
                  <ul className="mt-3 space-y-3">
                    {[
                      {
                        icon: Users,
                        title: 'Mixed ages, one table',
                        body: 'Sessions are designed for different starting points.',
                      },
                      {
                        icon: Clock,
                        title: 'Short and practical',
                        body: 'Most run for two hours with a break and open questions.',
                      },
                      {
                        icon: ShieldCheck,
                        title: 'A respectful space',
                        body: 'No question is too basic. Privacy and consent matter.',
                      },
                    ].map((item) => (
                      <li key={item.title} className="flex items-start gap-2.5">
                        <item.icon
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-600"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[12px] font-medium text-ink">{item.title}</p>
                          <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">
                            {item.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-md border border-forest-200 bg-forest-50/70 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-forest-700">
                    On your list
                  </p>
                  {user && registrations.length > 0 ? (
                    <ul className="mt-2.5 space-y-2">
                      {registrations.map((registration) => {
                        const event = events.find((item) => item.id === registration.eventId)
                        if (!event) return null
                        return (
                          <li key={registration.eventId} className="text-[12px] text-forest-900">
                            <button
                              type="button"
                              onClick={() => setSelectedEvent(event)}
                              className="text-left underline decoration-forest-300 underline-offset-4 hover:decoration-forest-700"
                            >
                              {event.title}
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  ) : (
                    <p className="mt-2 text-[12px] leading-relaxed text-forest-800/80">
                      {user
                        ? 'You have not added any sample events yet.'
                        : 'Sign in to keep a list of events. Nothing is booked in this prototype.'}
                    </p>
                  )}
                  <Link
                    to="/dashboard"
                    className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-medium text-forest-900 hover:text-forest-950"
                  >
                    Open dashboard
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="resources" className="scroll-mt-24 border-b border-line bg-paper">
        <div className="shell py-12 sm:py-16">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">Shared resources</p>
              <h2 className="mt-3 text-2xl tracking-[-0.025em] sm:text-[1.9rem]">
                Useful notes, checklists and templates.
              </h2>
              <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted">
                Short resources written for everyday use. Save one for later or contribute your own
                note — contributions stay on this device.
              </p>
            </div>
            <Button variant="secondary" size="md" onClick={openShare}>
              Share a resource
              <Plus className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <label htmlFor="resource-search" className="sr-only">
                Search resources
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="resource-search"
                type="search"
                value={resourceQuery}
                onChange={(event) => setResourceQuery(event.target.value)}
                placeholder="Search resources…"
                className="field h-11 w-full pl-10 text-[13px]"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none" role="group" aria-label="Filter resources by type">
              {resourceTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTypeFilter(type)}
                  aria-pressed={typeFilter === type}
                  className={cn(
                    'shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors',
                    typeFilter === type
                      ? 'border-forest-900 bg-forest-900 text-cream'
                      : 'border-line bg-paper text-forest-800 hover:border-forest-400',
                  )}
                >
                  {type === 'All' ? 'All types' : type}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-4 text-[11.5px] text-muted" role="status" aria-live="polite">
            Showing {allResources.length} resource{allResources.length === 1 ? '' : 's'}
            {contributions.length > 0 ? ' including your contributions' : ''}.
          </p>

          <div className="mt-5">
            {allResources.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {allResources.map((resource) => (
                  <ResourceCard
                    key={resource.id}
                    resource={resource}
                    saved={savedIds.has(resource.id)}
                    contributed={contributionIds.has(resource.id)}
                    onRead={setReading}
                    onSave={handleSaveResource}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={SearchX}
                title="No resources match that search"
                description="Try another keyword or a different resource type. You can also share a note of your own."
                action={
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setResourceQuery('')
                      setTypeFilter('All')
                    }}
                  >
                    Reset filters
                  </Button>
                }
              />
            )}
          </div>

          <p className="mt-8 text-[11.5px] leading-relaxed text-muted">
            All resources are sample content created for this prototype unless marked as your own
            contribution. Educational notes only — not professional legal, medical or financial
            advice.
          </p>
        </div>
      </section>

      <section className="bg-forest-950 text-cream">
        <div className="shell py-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow-light">Shared responsibility</p>
              <h2 className="mt-3 text-2xl tracking-[-0.025em] sm:text-[1.8rem]">
                A learning community needs clear agreements.
              </h2>
              <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-forest-300">
                Knowledge sharing works when people feel safe asking basic questions. EduNex keeps
                the interface calm, avoids point-scoring and asks contributors to credit what they
                borrow.
              </p>
            </div>
            <div className="lg:col-span-5">
              <ul className="grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Users, label: 'Respect every starting point' },
                  { icon: ShieldCheck, label: 'Protect personal information' },
                  { icon: Share2, label: 'Credit the source of a resource' },
                  { icon: CalendarDays, label: 'Only list events you can host' },
                ].map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start gap-2.5 border-t border-forest-800 pt-3 text-[12px] leading-relaxed text-forest-200"
                  >
                    <item.icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-soft" aria-hidden="true" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <EventDetailModal
        event={selectedEvent}
        registered={selectedEvent ? registeredIds.has(selectedEvent.id) : false}
        onClose={() => setSelectedEvent(null)}
        onToggle={toggleRegistration}
      />

      <ReadResourceModal
        resource={reading}
        saved={reading ? savedIds.has(reading.id) : false}
        onClose={() => setReading(null)}
        onSave={handleSaveResource}
      />

      <ShareResourceModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        onSubmit={submitResource}
      />
    </>
  )
}

function EventDetailModal({
  event,
  registered,
  onClose,
  onToggle,
}: {
  event: EventItem | null
  registered: boolean
  onClose: () => void
  onToggle: (event: EventItem) => void
}) {
  if (!event) return null
  const date = formatDateParts(event.date)
  const category = categoryById[event.categoryId]

  return (
    <Modal
      open={Boolean(event)}
      onClose={onClose}
      title={event.title}
      description={`${category.name} · Sample community event`}
      width="lg"
    >
      <div className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded border border-line bg-cream/60 px-3.5 py-3">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.13em] text-muted">Date</p>
            <p className="mt-1 text-[13px] text-ink">
              {date.weekday}, {formatDate(event.date)}
            </p>
            <p className="text-[12px] text-muted">
              {formatTime(event.date)} – {event.endTime}
            </p>
          </div>
          <div className="rounded border border-line bg-cream/60 px-3.5 py-3">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.13em] text-muted">
              {event.mode === 'Online' ? 'Joining' : 'Venue'}
            </p>
            <p className="mt-1 flex items-start gap-1.5 text-[13px] text-ink">
              {event.mode === 'Online' ? (
                <Video className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              {event.location}
            </p>
            <p className="text-[12px] text-muted">{event.mode}</p>
          </div>
        </div>

        <div>
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink">
            About this session
          </h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{event.description}</p>
        </div>

        <div>
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink">Agenda</h3>
          <ul className="mt-2 space-y-1.5">
            {event.agenda.map((item) => (
              <li key={item} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-muted">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-forest-500" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-3 border-t border-line pt-4 sm:grid-cols-2">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.13em] text-muted">
              Who it is for
            </p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{event.audience}</p>
          </div>
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.13em] text-muted">
              Hosted by
            </p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{event.host}</p>
          </div>
        </div>

        <p className="rounded border border-line bg-cream/60 px-3.5 py-3 text-[11.5px] leading-relaxed text-muted">
          This is a sample event. Registering saves it to your browser only; no seat is reserved and
          no online link is sent.
        </p>

        <div className="flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button
            variant={registered ? 'secondary' : 'primary'}
            onClick={() => onToggle(event)}
          >
            {registered ? (
              <>
                Remove from my list
                <CalendarX className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                Register interest
                <Check className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </Button>
        </div>
      </div>
    </Modal>
  )
}

function ReadResourceModal({
  resource,
  saved,
  onClose,
  onSave,
}: {
  resource: ResourceLike | null
  saved: boolean
  onClose: () => void
  onSave: (resource: ResourceLike) => void
}) {
  if (!resource) return null
  const category = categoryById[resource.categoryId]
  const tone = typeTone[resource.type] as 'forest' | 'gold' | 'neutral' | 'accent'

  return (
    <Modal
      open={Boolean(resource)}
      onClose={onClose}
      title={resource.title}
      description={`${resource.type} · ${category.name} · Sample resource`}
      width="lg"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={tone}>{resource.type}</Badge>
          {'readingTime' in resource ? (
            <span className="text-[11.5px] text-muted">{resource.readingTime}</span>
          ) : (
            <span className="text-[11.5px] text-muted">Shared {formatDate(resource.createdAt)}</span>
          )}
          <span className="text-[11.5px] text-muted">
            · {'createdAt' in resource ? resource.authorName : resource.author}
          </span>
        </div>
        <p className="text-[13.5px] font-medium leading-relaxed text-ink">{resource.summary}</p>
        <div className="space-y-3 border-t border-line pt-4">
          {resource.body.map((paragraph, index) => (
            <p key={index} className="text-[13.5px] leading-[1.75] text-muted">
              {paragraph}
            </p>
          ))}
        </div>
        <p className="rounded border border-line bg-cream/60 px-3.5 py-3 text-[11.5px] leading-relaxed text-muted">
          Educational note only. This prototype does not verify contributors or provide professional
          advice.
        </p>
        <div className="flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button variant={saved ? 'secondary' : 'primary'} onClick={() => onSave(resource)}>
            {saved ? 'Remove from saved' : 'Save for later'}
            {saved ? null : <Plus className="h-4 w-4" aria-hidden="true" />}
          </Button>
        </div>
      </div>
    </Modal>
  )
}

function ShareResourceModal({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean
  onClose: () => void
  onSubmit: (form: ResourceFormState) => void
}) {
  const [form, setForm] = useState<ResourceFormState>(emptyResourceForm)
  const [errors, setErrors] = useState<Partial<Record<keyof ResourceFormState, string>>>({})

  useEffect(() => {
    if (open) {
      setForm(emptyResourceForm)
      setErrors({})
    }
  }, [open])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Partial<Record<keyof ResourceFormState, string>> = {}
    if (form.title.trim().length < 6) nextErrors.title = 'Use at least 6 characters for the title.'
    if (form.summary.trim().length < 20) {
      nextErrors.summary = 'Write a one-line summary of at least 20 characters.'
    }
    if (form.content.trim().length < 80) {
      nextErrors.content = 'Add at least 80 characters of useful content.'
    }
    if (form.content.length > 3000) nextErrors.content = 'Keep the resource under 3000 characters.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    onSubmit(form)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Share a learning resource"
      description="Add a short, original note that could help another learner. Contributions are stored locally in this prototype."
      width="lg"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          label="Title"
          value={form.title}
          onChange={(event) => setForm({ ...form, title: event.target.value })}
          error={errors.title}
          maxLength={120}
          placeholder="e.g. A simple checklist for a first video call"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Resource type"
            value={form.type}
            onChange={(event) => setForm({ ...form, type: event.target.value as ResourceType })}
          >
            {(['Guide', 'Checklist', 'Worksheet', 'Template'] as ResourceType[]).map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
          <Select
            label="Category"
            value={form.categoryId}
            onChange={(event) =>
              setForm({ ...form, categoryId: event.target.value as CategoryId })
            }
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
        </div>

        <Textarea
          label="One-line summary"
          value={form.summary}
          onChange={(event) => setForm({ ...form, summary: event.target.value })}
          error={errors.summary}
          maxLength={200}
          placeholder="What will someone get from this resource?"
          className="[&_textarea]:min-h-[72px]"
        />

        <Textarea
          label="Resource content"
          value={form.content}
          onChange={(event) => setForm({ ...form, content: event.target.value })}
          error={errors.content}
          maxLength={3000}
          placeholder="Write short paragraphs separated by a blank line. Be practical and original."
          hint={`${form.content.length}/3000 characters. Do not paste copyrighted material or personal contact details.`}
          className="[&_textarea]:min-h-[180px]"
        />

        <p className="rounded border border-line bg-cream/60 px-3.5 py-3 text-[11.5px] leading-relaxed text-muted">
          Your contribution is visible only on this device. It is not moderated or published to other
          visitors.
        </p>

        <div className="flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            Share resource
            <Share2 className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </form>
    </Modal>
  )
}
