import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  CalendarDays,
  CheckCircle2,
  FileText,
  HandHeart,
  LogOut,
  MapPin,
  Pencil,
  Trash2,
  Video,
} from 'lucide-react'
import { categories, categoryById } from '../data/categories'
import { courses } from '../data/courses'
import { events } from '../data/events'
import { resources } from '../data/resources'
import type {
  CategoryId,
  CommunityResource,
  EventRegistration,
  OfferedSkill,
  ProgressMap,
  RecentCourse,
  SavedResource,
  SessionRequest,
  SkillRequest,
} from '../types'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { usePageTitle } from '../hooks/usePageTitle'
import {
  getContributions,
  getEventRegistrations,
  getOfferedSkills,
  getProgress,
  getRecentCourses,
  getSavedResources,
  getSessionRequests,
  getSkillRequests,
  saveContributions,
  saveEventRegistrations,
  saveOfferedSkills,
  saveSavedResources,
  saveSessionRequests,
  saveSkillRequests,
} from '../lib/storage'
import { cn, completedLessons, courseProgress, formatDate, firstName, formatTime } from '../lib/utils'
import { Avatar } from '../components/ui/Avatar'
import { Badge } from '../components/ui/Badge'
import { Button, buttonStyles } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { Input, Textarea } from '../components/ui/Field'
import { Modal } from '../components/ui/Modal'
import { ProgressBar } from '../components/ui/ProgressBar'

function DashboardHeading({
  title,
  count,
  action,
}: {
  title: string
  count?: number
  action?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
      <h2 className="flex items-baseline gap-2 text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">
        {title}
        {typeof count === 'number' ? (
          <span className="text-[11px] font-normal tabular-nums text-muted">({count})</span>
        ) : null}
      </h2>
      {action}
    </div>
  )
}

export function Dashboard() {
  usePageTitle('My dashboard')
  const { user, updateProfile, logout } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const [progress, setProgress] = useState<ProgressMap>({})
  const [recent, setRecent] = useState<RecentCourse[]>([])
  const [sessions, setSessions] = useState<SessionRequest[]>([])
  const [skillRequests, setSkillRequests] = useState<SkillRequest[]>([])
  const [offers, setOffers] = useState<OfferedSkill[]>([])
  const [registrations, setRegistrations] = useState<EventRegistration[]>([])
  const [saved, setSaved] = useState<SavedResource[]>([])
  const [contributions, setContributions] = useState<CommunityResource[]>([])
  const [profileOpen, setProfileOpen] = useState(false)

  useEffect(() => {
    if (!user) {
      setProgress({})
      setRecent([])
      setSessions([])
      setSkillRequests([])
      setOffers([])
      setRegistrations([])
      setSaved([])
      setContributions([])
      return
    }
    setProgress(getProgress(user.id))
    setRecent(getRecentCourses(user.id))
    setSessions(getSessionRequests(user.id))
    setSkillRequests(getSkillRequests(user.id))
    setOffers(getOfferedSkills(user.id))
    setRegistrations(getEventRegistrations(user.id))
    setSaved(getSavedResources(user.id))
    setContributions(getContributions(user.id))
  }, [user])

  if (!user) return <Navigate to="/login?next=%2Fdashboard" replace />

  const startedCourses = courses.filter((course) => progress[course.id] !== undefined)
  const lessonsCompleted = startedCourses.reduce(
    (total, course) => total + completedLessons(course, progress),
    0,
  )
  const lessonsTotal = startedCourses.reduce((total, course) => total + course.lessons.length, 0)
  const overallProgress = lessonsTotal > 0 ? Math.round((lessonsCompleted / lessonsTotal) * 100) : 0
  const recentCourses = recent
    .map((item) => courses.find((course) => course.id === item.courseId))
    .filter((course): course is (typeof courses)[number] => Boolean(course))
    .slice(0, 3)
  const today = new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date())

  const savedResources = saved.flatMap((entry) => {
    const found =
      resources.find((item) => item.id === entry.resourceId) ??
      contributions.find((item) => item.id === entry.resourceId)
    return found ? [found] : []
  })

  const removeSession = (id: string) => {
    const next = sessions.filter((item) => item.id !== id)
    saveSessionRequests(user.id, next)
    setSessions(next)
    addToast('Request withdrawn', 'The sample session request was removed from your dashboard.')
  }

  const removeOffer = (id: string) => {
    const next = offers.filter((item) => item.id !== id)
    saveOfferedSkills(user.id, next)
    setOffers(next)
    addToast('Skill offer removed', 'It is no longer listed on your dashboard.')
  }

  const removeSkillRequest = (id: string) => {
    const next = skillRequests.filter((item) => item.id !== id)
    saveSkillRequests(user.id, next)
    setSkillRequests(next)
    addToast('Skill request removed', 'It is no longer listed on your dashboard.')
  }

  const updateSessionStatus = (id: string, status: SessionRequest['status']) => {
    const next = sessions.map((item) => (item.id === id ? { ...item, status } : item))
    saveSessionRequests(user.id, next)
    setSessions(next)
    addToast('Session updated', `Marked as ${status.toLowerCase()}.`, 'success')
  }

  const cancelEvent = (eventId: string) => {
    const next = registrations.filter((item) => item.eventId !== eventId)
    saveEventRegistrations(user.id, next)
    setRegistrations(next)
    addToast('Event removed', 'It was taken off your list. No real booking was affected.')
  }

  const removeSaved = (resourceId: string) => {
    const next = saved.filter((item) => item.resourceId !== resourceId)
    saveSavedResources(user.id, next)
    setSaved(next)
    addToast('Saved resource removed', 'You can save it again from the Community page.')
  }

  const removeContribution = (id: string) => {
    const next = contributions.filter((item) => item.id !== id)
    saveContributions(user.id, next)
    setContributions(next)
    setSaved((current) => {
      const nextSaved = current.filter((item) => item.resourceId !== id)
      if (nextSaved.length !== current.length) saveSavedResources(user.id, nextSaved)
      return nextSaved
    })
    addToast('Contribution deleted', 'The resource was removed from this browser.')
  }

  const handleSignOut = () => {
    logout()
    addToast('Signed out', 'Your data remains in this browser.')
    navigate('/')
  }

  const activeEventRows = registrations
    .map((registration) => events.find((event) => event.id === registration.eventId))
    .filter((event): event is (typeof events)[number] => Boolean(event))
    .filter((event) => new Date(event.date).getTime() >= Date.now())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  return (
    <>
      <header className="border-b border-line bg-paper">
        <div className="shell py-10 sm:py-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow">My dashboard</p>
              <h1 className="mt-3 text-[2rem] leading-[1.08] tracking-[-0.035em] sm:text-[2.6rem]">
                Good to see you, {firstName(user.name)}.
              </h1>
              <p className="mt-3 text-[13.5px] text-muted">
                {today} · Your learning record is stored only in this browser.
              </p>
              {user.isDemo ? (
                <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded border border-gold-soft bg-gold-soft/30 px-3.5 py-2 text-[12px] text-[#5f4a15]">
                  <Badge tone="gold">Demo account</Badge>
                  Sample lessons, a saved resource and an event have been preloaded for exploration.
                </div>
              ) : null}
            </div>
            <div className="flex items-center gap-4 lg:col-span-4 lg:justify-end">
              <Avatar name={user.name} className="h-14 w-14 text-base" />
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold text-ink">{user.name}</p>
                <p className="truncate text-[12px] text-muted">{user.email}</p>
                <p className="mt-1 text-[11px] text-muted">
                  Joined {formatDate(user.joinedAt)}
                </p>
              </div>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-5">
            {[
              { label: 'Courses started', value: startedCourses.length },
              { label: 'Lessons completed', value: lessonsCompleted },
              { label: 'Overall progress', value: `${overallProgress}%` },
              { label: 'Session requests', value: sessions.length },
              { label: 'Events on your list', value: activeEventRows.length },
            ].map((stat) => (
              <div key={stat.label} className="bg-cream/60 px-4 py-4">
                <dd className="font-display text-[1.6rem] font-semibold leading-none tracking-[-0.03em] text-forest-900">
                  {stat.value}
                </dd>
                <dt className="mt-1.5 text-[10.5px] uppercase tracking-[0.13em] text-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section className="bg-cream">
        <div className="shell grid gap-10 py-10 sm:py-12 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-12 lg:col-span-8">
            <section aria-labelledby="continue-learning">
              <DashboardHeading
                title="Continue learning"
                count={startedCourses.length}
                action={
                  <Link
                    to="/explore"
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-forest-900 hover:text-forest-950"
                  >
                    Explore courses
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                }
              />
              <div id="continue-learning" className="mt-4">
                {recentCourses.length > 0 ? (
                  <div className="mb-4 flex flex-wrap gap-2">
                    {recentCourses.map((course) => (
                      <Link
                        key={course.id}
                        to={`/explore/${course.id}`}
                        className="rounded-full border border-line bg-paper px-3 py-1 text-[11px] text-forest-900 transition-colors hover:border-forest-300"
                      >
                        Recently accessed: {course.title}
                      </Link>
                    ))}
                  </div>
                ) : null}
                {startedCourses.length > 0 ? (
                  <ul className="divide-y divide-line border-y border-line">
                    {startedCourses.map((course) => {
                      const percent = courseProgress(course, progress)
                      const done = completedLessons(course, progress)
                      return (
                        <li
                          key={course.id}
                          className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center"
                        >
                          <div className="hidden h-16 w-24 shrink-0 overflow-hidden border border-line bg-forest-100 sm:block">
                            <img
                              src={course.image}
                              alt=""
                              className="image-warm h-full w-full object-cover"
                              loading="lazy"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[10.5px] uppercase tracking-[0.12em] text-muted">
                              {categoryById[course.categoryId].name}
                            </p>
                            <p className="mt-0.5 font-display text-[14px] font-semibold leading-snug text-ink">
                              {course.title}
                            </p>
                            <div className="mt-2 flex items-center gap-3">
                              <ProgressBar
                                value={percent}
                                className="max-w-[220px]"
                                label={`${course.title} progress`}
                              />
                              <span className="shrink-0 text-[10.5px] tabular-nums text-muted">
                                {done}/{course.lessons.length} lessons
                              </span>
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-3">
                            {percent === 100 ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-forest-700">
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Complete
                              </span>
                            ) : null}
                            <Link
                              to={`/explore/${course.id}`}
                              className={buttonStyles('secondary', 'sm')}
                            >
                              {percent === 100 ? 'Review' : 'Continue'}
                            </Link>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <EmptyState
                    icon={BookOpen}
                    title="You have not started a course yet"
                    description="Choose a practical course and mark your first lesson complete. Progress will appear here."
                    action={
                      <Link to="/explore" className={buttonStyles('primary', 'sm')}>
                        Browse courses
                      </Link>
                    }
                  />
                )}
              </div>
            </section>

            <section aria-labelledby="my-sessions">
              <DashboardHeading
                title="Learning session requests"
                count={sessions.length}
                action={
                  <Link
                    to="/skills"
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-forest-900 hover:text-forest-950"
                  >
                    Skill Exchange
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                }
              />
              <div id="my-sessions" className="mt-4">
                {sessions.length > 0 ? (
                  <ul className="divide-y divide-line border-y border-line">
                    {sessions.map((session) => (
                      <li
                        key={session.id}
                        className="flex flex-wrap items-start justify-between gap-3 py-4"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-[13.5px] font-semibold text-ink">{session.topic}</p>
                            <Badge tone={session.status === 'Accepted' || session.status === 'Completed' ? 'forest' : session.status === 'Declined' ? 'accent' : 'gold'}>
                              {session.status}
                            </Badge>
                          </div>
                          <p className="mt-1 text-[12px] text-muted">
                            With {session.mentorName} · {formatDate(session.preferredDate)} ·{' '}
                            {session.preferredTime} · {session.mode}
                          </p>
                          {session.message ? (
                            <p className="mt-1 max-w-xl text-[11.5px] leading-relaxed text-muted">
                              “{session.message}”
                            </p>
                          ) : null}
                          <p className="mt-1 text-[10.5px] text-muted">
                            Sample request · no real mentor has been contacted
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {session.status === 'Requested' ? (
                            <>
                              <button type="button" onClick={() => updateSessionStatus(session.id, 'Accepted')} className="rounded px-2 py-1 text-[11.5px] text-forest-800 hover:bg-forest-50">Accept</button>
                              <button type="button" onClick={() => updateSessionStatus(session.id, 'Declined')} className="rounded px-2 py-1 text-[11.5px] text-accent-dark hover:bg-accent-soft">Decline</button>
                            </>
                          ) : session.status === 'Accepted' ? (
                            <button type="button" onClick={() => updateSessionStatus(session.id, 'Completed')} className="rounded px-2 py-1 text-[11.5px] text-forest-800 hover:bg-forest-50">Mark complete</button>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => removeSession(session.id)}
                            className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11.5px] text-muted transition-colors hover:bg-accent-soft hover:text-accent-dark"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Remove
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <EmptyState
                    icon={HandHeart}
                    title="No session requests yet"
                    description="Browse sample mentors and request a learning session. Your requests are saved here."
                    action={
                      <Link to="/skills" className={buttonStyles('secondary', 'sm')}>
                        Find a mentor
                      </Link>
                    }
                  />
                )}
              </div>
            </section>

            <section aria-labelledby="my-events">
              <DashboardHeading
                title="Community events"
                count={activeEventRows.length}
                action={
                  <Link
                    to="/community#events"
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-forest-900 hover:text-forest-950"
                  >
                    Browse events
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                }
              />
              <div id="my-events" className="mt-4">
                {activeEventRows.length > 0 ? (
                  <ul className="divide-y divide-line border-y border-line">
                    {activeEventRows.map((event) => (
                      <li
                        key={event.id}
                        className="flex flex-wrap items-start justify-between gap-3 py-4"
                      >
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-semibold text-ink">{event.title}</p>
                          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-muted">
                            <span className="inline-flex items-center gap-1">
                              <CalendarDays className="h-3 w-3" aria-hidden="true" />
                              {formatDate(event.date)} · {formatTime(event.date)}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              {event.mode === 'Online' ? (
                                <Video className="h-3 w-3" aria-hidden="true" />
                              ) : (
                                <MapPin className="h-3 w-3" aria-hidden="true" />
                              )}
                              {event.location}
                            </span>
                          </p>
                          <p className="mt-1 text-[10.5px] text-muted">
                            Sample event · registration stored locally only
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => cancelEvent(event.id)}
                          className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11.5px] text-muted transition-colors hover:bg-accent-soft hover:text-accent-dark"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <EmptyState
                    icon={CalendarDays}
                    title="No events on your list"
                    description="Save a workshop or learning circle from the Community page to see it here."
                    action={
                      <Link to="/community#events" className={buttonStyles('secondary', 'sm')}>
                        View events
                      </Link>
                    }
                  />
                )}
              </div>
            </section>

            {user.isDemo ? (
              <div className="rounded-md border border-line bg-paper p-4">
                <p className="text-[12px] leading-relaxed text-muted">
                  <span className="font-semibold text-ink">Using the demo account.</span> The progress
                  shown here is sample data to demonstrate the interface. You can add or remove items
                  freely; it will not affect anyone else.
                </p>
              </div>
            ) : null}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-md border border-line bg-paper p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar name={user.name} className="h-11 w-11 text-sm" />
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-ink">{user.name}</p>
                    <p className="truncate text-[11.5px] text-muted">{user.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setProfileOpen(true)}
                  className="rounded p-1.5 text-muted transition-colors hover:bg-forest-50 hover:text-forest-900"
                  aria-label="Edit profile"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
                {user.bio || 'Add a short note about what you would like to learn or share.'}
              </p>
              {(user.city || user.role) ? (
                <p className="mt-2 text-[11.5px] text-muted">{[user.role, user.city].filter(Boolean).join(' · ')}</p>
              ) : null}
              {user.interests.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {user.interests.map((interest) => (
                    <Badge key={interest} tone="forest">{categoryById[interest].name}</Badge>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-[11.5px] text-muted">No interests selected yet.</p>
              )}
              {user.skills.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {user.skills.map((skill) => (
                    <Badge key={skill} tone="neutral">{skill}</Badge>
                  ))}
                </div>
              ) : null}
              <div className="mt-4 flex flex-col gap-2">
                <Button variant="secondary" size="sm" onClick={() => setProfileOpen(true)}>
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  Edit profile
                </Button>
                <Button variant="ghost" size="sm" onClick={handleSignOut}>
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign out
                </Button>
              </div>
              <p className="mt-3 border-t border-line pt-3 text-[10.5px] leading-relaxed text-muted">
                Account data is stored in this browser. Clearing site data will remove it
                permanently.
              </p>
            </div>

            <div className="rounded-md border border-line bg-paper p-5">
              <DashboardHeading
                title="Skills I offer"
                count={offers.length}
                action={<Link to="/skills" className="text-[11px] font-medium text-forest-900 hover:text-forest-950">Add</Link>}
              />
              <div className="mt-3">
                {offers.length > 0 ? (
                  <ul className="space-y-3">
                    {offers.map((offer) => (
                      <li key={offer.id} className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[12.5px] font-medium text-ink">{offer.title}</p>
                          <p className="mt-0.5 text-[11px] text-muted">{categoryById[offer.categoryId].name} · {offer.availability}</p>
                        </div>
                        <button type="button" onClick={() => removeOffer(offer.id)} className="rounded p-1 text-muted transition-colors hover:bg-accent-soft hover:text-accent-dark" aria-label={`Remove ${offer.title}`}>
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[12px] leading-relaxed text-muted">You have not offered a skill yet. Sharing one small, practical ability is enough.</p>
                )}
              </div>
            </div>

            <div className="rounded-md border border-line bg-paper p-5">
              <DashboardHeading
                title="Skills I requested"
                count={skillRequests.length}
                action={<Link to="/skills" className="text-[11px] font-medium text-forest-900 hover:text-forest-950">Add</Link>}
              />
              <div className="mt-3">
                {skillRequests.length > 0 ? (
                  <ul className="space-y-3">
                    {skillRequests.map((request) => (
                      <li key={request.id} className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[12.5px] font-medium text-ink">{request.topic}</p>
                          <p className="mt-0.5 text-[11px] text-muted">{categoryById[request.categoryId].name} · {request.preferredMode} · {request.status}</p>
                        </div>
                        <button type="button" onClick={() => removeSkillRequest(request.id)} className="rounded p-1 text-muted transition-colors hover:bg-accent-soft hover:text-accent-dark" aria-label={`Remove ${request.topic}`}>
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[12px] leading-relaxed text-muted">No skill requests yet. Ask for a practical skill from the Skill Exchange page.</p>
                )}
              </div>
            </div>

            <div className="rounded-md border border-line bg-paper p-5">
              <DashboardHeading
                title="Saved resources"
                count={savedResources.length}
                action={
                  <Link
                    to="/community#resources"
                    className="text-[11px] font-medium text-forest-900 hover:text-forest-950"
                  >
                    Browse
                  </Link>
                }
              />
              <div className="mt-3">
                {savedResources.length > 0 ? (
                  <ul className="space-y-3">
                    {savedResources.map((resource) => (
                      <li key={resource.id} className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-medium leading-snug text-ink">
                            {resource.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-muted">{resource.type}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeSaved(resource.id)}
                          className="rounded p-1 text-muted transition-colors hover:bg-accent-soft hover:text-accent-dark"
                          aria-label={`Remove ${resource.title} from saved resources`}
                        >
                          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[12px] leading-relaxed text-muted">
                    Save a checklist or guide from the Community page to keep it close.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-md border border-line bg-paper p-5">
              <DashboardHeading
                title="My contributions"
                count={contributions.length}
                action={
                  <Link
                    to="/community#resources"
                    className="text-[11px] font-medium text-forest-900 hover:text-forest-950"
                  >
                    Share
                  </Link>
                }
              />
              <div className="mt-3">
                {contributions.length > 0 ? (
                  <ul className="space-y-3">
                    {contributions.map((contribution) => (
                      <li
                        key={contribution.id}
                        className="flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-medium leading-snug text-ink">
                            {contribution.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-muted">
                            {contribution.type} · {formatDate(contribution.createdAt)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeContribution(contribution.id)}
                          className="rounded p-1 text-muted transition-colors hover:bg-accent-soft hover:text-accent-dark"
                          aria-label={`Delete ${contribution.title}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[12px] leading-relaxed text-muted">
                    Share a practical note on the Community page. It stays on this device.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-md border border-forest-200 bg-forest-50/70 p-4">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Prototype reminder
              </p>
              <p className="mt-2 text-[11.5px] leading-relaxed text-forest-800/80">
                Courses, mentors, events and resources are samples. No certificates, bookings,
                messages or payments are produced anywhere in EduNex.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <ProfileModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        initialName={user.name}
        initialBio={user.bio}
        initialCity={user.city}
        initialRole={user.role}
        initialInterests={user.interests}
        initialSkills={user.skills}
        onSave={(data) => {
          updateProfile(data)
          setProfileOpen(false)
          addToast('Profile updated', 'Your changes are saved in this browser.', 'success')
        }}
      />
    </>
  )
}

function ProfileModal({
  open,
  onClose,
  initialName,
  initialBio,
  initialCity,
  initialRole,
  initialInterests,
  initialSkills,
  onSave,
}: {
  open: boolean
  onClose: () => void
  initialName: string
  initialBio: string
  initialCity: string
  initialRole: string
  initialInterests: CategoryId[]
  initialSkills: string[]
  onSave: (data: { name: string; bio: string; city: string; role: string; interests: CategoryId[]; skills: string[] }) => void
}) {
  const [name, setName] = useState(initialName)
  const [bio, setBio] = useState(initialBio)
  const [city, setCity] = useState(initialCity)
  const [role, setRole] = useState(initialRole)
  const [skillsInput, setSkillsInput] = useState(initialSkills.join(', '))
  const [interests, setInterests] = useState<CategoryId[]>(initialInterests)
  const [errors, setErrors] = useState<{ name?: string; bio?: string }>({})

  useEffect(() => {
    if (open) {
      setName(initialName)
      setBio(initialBio)
      setCity(initialCity)
      setRole(initialRole)
      setSkillsInput(initialSkills.join(', '))
      setInterests(initialInterests)
      setErrors({})
    }
  }, [open, initialName, initialBio, initialCity, initialRole, initialInterests, initialSkills])

  const toggleInterest = (categoryId: CategoryId) => {
    setInterests((current) =>
      current.includes(categoryId)
        ? current.filter((item) => item !== categoryId)
        : [...current, categoryId],
    )
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: { name?: string; bio?: string } = {}
    if (name.trim().length < 2) nextErrors.name = 'Please enter at least 2 characters.'
    if (bio.length > 280) nextErrors.bio = 'Keep your short bio under 280 characters.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    const skills = skillsInput.split(',').map((skill) => skill.trim()).filter(Boolean).slice(0, 8)
    onSave({ name, bio, city, role, interests, skills })
  }

  const completedInterests = new Set(interests)

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit profile"
      description="This profile is visible only to you on this device."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          label="Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={60}
          error={errors.name}
        />
        <Textarea
          label="Short bio"
          optional
          value={bio}
          onChange={(event) => setBio(event.target.value)}
          maxLength={280}
          placeholder="What would you like to learn or share?"
          hint={`${bio.length}/280 characters`}
          error={errors.bio}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="City / area" optional value={city} onChange={(event) => setCity(event.target.value)} maxLength={60} />
          <Input label="Role" optional value={role} onChange={(event) => setRole(event.target.value)} maxLength={60} placeholder="Student, professional, retired…" />
        </div>

        <Input
          label="Skills you can share"
          optional
          value={skillsInput}
          onChange={(event) => setSkillsInput(event.target.value)}
          maxLength={160}
          placeholder="Comma-separated skills"
        />

        <fieldset>
          <legend className="field-label">Interests</legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {categories.map((category) => {
              const checked = completedInterests.has(category.id)
              return (
                <label
                  key={category.id}
                  className={cn(
                    'flex cursor-pointer items-center gap-2.5 rounded border px-3 py-2 text-[12px] transition-colors',
                    checked
                      ? 'border-forest-400 bg-forest-50 text-forest-900'
                      : 'border-line bg-paper text-muted hover:border-forest-300',
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleInterest(category.id)}
                    className="h-3.5 w-3.5 accent-[#255743]"
                  />
                  {category.name}
                </label>
              )
            })}
          </div>
        </fieldset>

        <div className="flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Save changes</Button>
        </div>
      </form>
    </Modal>
  )
}
