import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  CalendarClock,
  Check,
  HandHeart,
  Info,
  Search,
  SearchX,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { categories, categoryById } from '../data/categories'
import { mentors } from '../data/mentors'
import { skillsWanted } from '../data/skillRequests'
import type {
  CategoryId,
  EventMode,
  Mentor,
  OfferedSkill,
  SessionRequest,
} from '../types'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { usePageTitle } from '../hooks/usePageTitle'
import {
  getOfferedSkills,
  getSessionRequests,
  makeId,
  saveOfferedSkills,
  saveSessionRequests,
} from '../lib/storage'
import { cn, todayInputValue } from '../lib/utils'
import { MentorCard } from '../components/cards/MentorCard'
import { Badge } from '../components/ui/Badge'
import { Button, buttonStyles } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { Input, Select, Textarea } from '../components/ui/Field'
import { Modal } from '../components/ui/Modal'
import { PageHeader } from '../components/ui/PageHeader'

const times = ['Morning (9–12)', 'Afternoon (12–4)', 'Evening (4–8)']
const availabilityOptions = [
  'Weekday mornings',
  'Weekday afternoons',
  'Weekday evenings',
  'Weekends',
  'Flexible — arrange with the learner',
]

interface SessionFormState {
  topic: string
  preferredDate: string
  preferredTime: string
  mode: EventMode
  message: string
}

interface OfferFormState {
  title: string
  categoryId: CategoryId
  description: string
  availability: string
  mode: EventMode
}

const emptySession: SessionFormState = {
  topic: '',
  preferredDate: '',
  preferredTime: '',
  mode: 'Online',
  message: '',
}

const emptyOffer: OfferFormState = {
  title: '',
  categoryId: 'digital-literacy',
  description: '',
  availability: availabilityOptions[0],
  mode: 'Online',
}

export function SkillExchange() {
  usePageTitle('Skill Exchange')
  const { user } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'all'>('all')
  const [requests, setRequests] = useState<SessionRequest[]>([])
  const [offers, setOffers] = useState<OfferedSkill[]>([])
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null)
  const [offerOpen, setOfferOpen] = useState(false)
  const [offerInitial, setOfferInitial] = useState<{ title?: string; categoryId?: CategoryId }>({})

  useEffect(() => {
    setRequests(user ? getSessionRequests(user.id) : [])
    setOffers(user ? getOfferedSkills(user.id) : [])
  }, [user])

  const requireSignIn = (message: string) => {
    addToast('Sign in to continue', message)
    navigate('/login?next=%2Fskills')
  }

  const requestedMentorIds = useMemo(
    () => new Set(requests.map((request) => request.mentorId)),
    [requests],
  )

  const filteredMentors = useMemo(() => {
    const search = query.trim().toLowerCase()
    return mentors.filter((mentor) => {
      const matchesCategory = categoryFilter === 'all' || mentor.categoryId === categoryFilter
      const matchesQuery =
        !search ||
        mentor.name.toLowerCase().includes(search) ||
        mentor.city.toLowerCase().includes(search) ||
        mentor.skills.some((skill) => skill.toLowerCase().includes(search)) ||
        categoryById[mentor.categoryId].name.toLowerCase().includes(search)
      return matchesCategory && matchesQuery
    })
  }, [query, categoryFilter])

  const handleRequest = (mentor: Mentor) => {
    if (!user) {
      requireSignIn('Create a local account to send a sample learning-session request.')
      return
    }
    setSelectedMentor(mentor)
  }

  const openOffer = (initial: { title?: string; categoryId?: CategoryId } = {}) => {
    if (!user) {
      requireSignIn('Sign in to describe a skill you would like to offer.')
      return
    }
    setOfferInitial(initial)
    setOfferOpen(true)
  }

  const submitSession = (data: SessionFormState) => {
    if (!user || !selectedMentor) return
    const request: SessionRequest = {
      id: makeId('session'),
      mentorId: selectedMentor.id,
      mentorName: selectedMentor.name,
      topic: data.topic.trim(),
      preferredDate: data.preferredDate,
      preferredTime: data.preferredTime,
      mode: data.mode,
      message: data.message.trim(),
      status: 'Requested',
      createdAt: new Date().toISOString(),
    }
    const next = [request, ...requests]
    saveSessionRequests(user.id, next)
    setRequests(next)
    setSelectedMentor(null)
    addToast(
      'Session request saved',
      `Your request for ${selectedMentor.name} is on your dashboard. This prototype does not contact a real mentor.`,
      'success',
    )
  }

  const submitOffer = (data: OfferFormState) => {
    if (!user) return
    const offer: OfferedSkill = {
      id: makeId('offer'),
      title: data.title.trim(),
      categoryId: data.categoryId,
      description: data.description.trim(),
      availability: data.availability,
      mode: data.mode,
      createdAt: new Date().toISOString(),
    }
    const next = [offer, ...offers]
    saveOfferedSkills(user.id, next)
    setOffers(next)
    setOfferOpen(false)
    addToast(
      'Skill offer saved',
      'It now appears on your dashboard. It is not published publicly in this prototype.',
      'success',
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Skill Exchange"
        title="Knowledge moves when people share it."
        description="Offer a skill you already use, or ask for patient help with something new. EduNex is built around the exchange between generations, trades and everyday experience."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="primary" size="sm" onClick={() => openOffer()}>
            Offer your skills
            <HandHeart className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
          <a href="#mentors" className={buttonStyles('secondary', 'sm')}>
            Browse mentors
          </a>
        </div>
      </PageHeader>

      <section className="border-b border-line bg-cream">
        <div className="shell py-10 sm:py-12">
          <div className="flex items-start gap-3 rounded-md border border-line bg-paper px-4 py-3.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="text-[12.5px] font-semibold text-ink">Sample exchange, real interface.</p>
              <p className="mt-0.5 text-[12px] leading-relaxed text-muted">
                Every mentor profile and learner request on this page is clearly labelled sample
                content. Session requests are saved to your browser only; no real mentor is
                contacted and no payment is involved.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {[
              {
                icon: HandHeart,
                title: 'Offer what you know',
                body: 'Describe one practical skill — no formal certificate needed.',
              },
              {
                icon: CalendarClock,
                title: 'Request a session',
                body: 'Pick a topic, a preferred time and how you would like to meet.',
              },
              {
                icon: Users,
                title: 'Meet with respect',
                body: 'Clear expectations, protected privacy and patient teaching.',
              },
            ].map((item) => (
              <div key={item.title} className="border-t border-line pt-4">
                <item.icon className="h-[18px] w-[18px] text-forest-700" aria-hidden="true" />
                <h2 className="mt-3 font-display text-[14px] font-semibold text-ink">{item.title}</h2>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="mentors" className="scroll-mt-24 bg-paper">
        <div className="shell py-12 sm:py-16">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">Available mentors</p>
              <h2 className="mt-3 text-2xl tracking-[-0.025em] sm:text-[1.9rem]">
                People who can show you how.
              </h2>
              <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-muted">
                {filteredMentors.length} sample mentor profile
                {filteredMentors.length === 1 ? '' : 's'} across {categories.length} skill
                categories. Filter by what you want to learn.
              </p>
            </div>
            <div className="relative w-full lg:max-w-xs">
              <label htmlFor="mentor-search" className="sr-only">
                Search mentors and skills
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="mentor-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search a skill or city…"
                className="field h-11 w-full pl-10 text-[13px]"
              />
            </div>
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-1 scrollbar-none" role="group" aria-label="Filter mentors by category">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              aria-pressed={categoryFilter === 'all'}
              className={cn(
                'shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors',
                categoryFilter === 'all'
                  ? 'border-forest-900 bg-forest-900 text-cream'
                  : 'border-line bg-paper text-forest-800 hover:border-forest-400',
              )}
            >
              All skills
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setCategoryFilter(category.id)}
                aria-pressed={categoryFilter === category.id}
                className={cn(
                  'shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors',
                  categoryFilter === category.id
                    ? 'border-forest-900 bg-forest-900 text-cream'
                    : 'border-line bg-paper text-forest-800 hover:border-forest-400',
                )}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="mt-7">
            {filteredMentors.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredMentors.map((mentor) => (
                  <MentorCard
                    key={mentor.id}
                    mentor={mentor}
                    requestSent={requestedMentorIds.has(mentor.id)}
                    onRequest={handleRequest}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={SearchX}
                title="No mentors match that search yet"
                description="Try a broader category or a different wording. In a real deployment, this is where new community mentors would appear."
                action={
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setQuery('')
                      setCategoryFilter('all')
                    }}
                  >
                    Reset filters
                  </Button>
                }
              />
            )}
          </div>

          {user && offers.length > 0 ? (
            <div className="mt-8 rounded-md border border-forest-200 bg-forest-50/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-forest-700">
                  Skills you have offered
                </p>
                <Link
                  to="/dashboard"
                  className="text-[11.5px] font-medium text-forest-900 underline decoration-forest-300 underline-offset-4"
                >
                  Manage on dashboard
                </Link>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {offers.map((offer) => (
                  <span
                    key={offer.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-forest-200 bg-paper px-3 py-1 text-[11.5px] text-forest-900"
                  >
                    <Check className="h-3 w-3" aria-hidden="true" />
                    {offer.title}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="bg-forest-950 text-cream">
        <div className="shell py-14 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="eyebrow-light">Learner requests</p>
              <h2 className="mt-3 text-2xl tracking-[-0.025em] sm:text-[1.85rem]">
                Skills people are asking for.
              </h2>
              <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-forest-300">
                These sample requests show the kind of everyday knowledge exchange EduNex is
                designed to support. If you can help, offer a session in the same category.
              </p>
              <Button
                variant="secondary"
                size="md"
                className="mt-5 border-cream/30 text-cream hover:border-cream hover:bg-forest-900"
                onClick={() => openOffer()}
              >
                Offer a skill
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="lg:col-span-8">
              <ul className="divide-y divide-forest-800 border-y border-forest-800">
                {skillsWanted.map((request) => (
                  <li key={request.id} className="py-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone="forest" className="border-forest-700 bg-forest-900 text-forest-200">
                            {categoryById[request.categoryId].name}
                          </Badge>
                          <span className="text-[10.5px] uppercase tracking-[0.12em] text-forest-400">
                            Sample request
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-[15px] font-semibold text-cream">
                          {request.topic}
                        </h3>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-forest-300">
                          {request.note}
                        </p>
                        <p className="mt-1.5 text-[11px] text-forest-400">
                          {request.learner} · {request.city}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openOffer({ title: request.topic, categoryId: request.categoryId })
                        }
                        className="shrink-0 self-start text-[12px] font-semibold text-gold-soft underline decoration-forest-600 underline-offset-4 transition-colors hover:text-cream hover:decoration-cream"
                      >
                        Offer to help
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="shell py-12 sm:py-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="eyebrow">Exchange agreements</p>
              <h2 className="mt-3 text-2xl tracking-[-0.025em]">
                A few boundaries make sharing safer.
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    title: 'No payments',
                    body: 'EduNex does not process payments. Any exchange of money is outside this prototype.',
                  },
                  {
                    title: 'Protect privacy',
                    body: 'Do not share passwords, bank details or identity documents during a session.',
                  },
                  {
                    title: 'Be patient',
                    body: 'Everyone learns at a different pace. Explain, demonstrate, then let the learner try.',
                  },
                ].map((item) => (
                  <div key={item.title} className="border-t border-line pt-3.5">
                    <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink">
                      <ShieldCheck className="h-3.5 w-3.5 text-forest-600" aria-hidden="true" />
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Button variant="primary" size="lg" onClick={() => openOffer()}>
                Offer your skills
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <p className="mt-3 text-[11.5px] leading-relaxed text-muted lg:ml-auto lg:max-w-[16rem]">
                Offers are stored on your device and shown on your dashboard. Nothing is published
                publicly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SessionModal
        mentor={selectedMentor}
        open={Boolean(selectedMentor)}
        onClose={() => setSelectedMentor(null)}
        onSubmit={submitSession}
      />

      <OfferModal
        open={offerOpen}
        onClose={() => setOfferOpen(false)}
        initial={offerInitial}
        onSubmit={submitOffer}
      />
    </>
  )
}

function SessionModal({
  mentor,
  open,
  onClose,
  onSubmit,
}: {
  mentor: Mentor | null
  open: boolean
  onClose: () => void
  onSubmit: (data: SessionFormState) => void
}) {
  const [form, setForm] = useState<SessionFormState>(emptySession)
  const [errors, setErrors] = useState<Partial<Record<keyof SessionFormState, string>>>({})

  useEffect(() => {
    if (open && mentor) {
      setForm({
        ...emptySession,
        topic: mentor.skills[0] ?? '',
        mode: mentor.modes[0],
      })
      setErrors({})
    }
  }, [open, mentor])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Partial<Record<keyof SessionFormState, string>> = {}
    if (form.topic.trim().length < 3) nextErrors.topic = 'Describe what you would like help with.'
    if (!form.preferredDate) nextErrors.preferredDate = 'Choose a preferred date.'
    else if (form.preferredDate < todayInputValue()) {
      nextErrors.preferredDate = 'Choose today or a future date.'
    }
    if (!form.preferredTime) nextErrors.preferredTime = 'Choose a preferred time.'
    if (form.message.length > 400) nextErrors.message = 'Keep your note under 400 characters.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    onSubmit(form)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={mentor ? `Request a session with ${mentor.name}` : 'Request a session'}
      description={
        mentor
          ? `${mentor.role} · ${mentor.city} · Sample profile`
          : 'This prototype does not contact a real mentor.'
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="rounded border border-line bg-cream/60 px-3.5 py-2.5">
          <p className="text-[11px] leading-relaxed text-muted">
            {mentor
              ? `Skills: ${mentor.skills.join(' · ')}. Availability: ${mentor.availability.toLowerCase()}.`
              : ''}
          </p>
        </div>

        <Input
          label="What would you like help with?"
          value={form.topic}
          onChange={(event) => setForm({ ...form, topic: event.target.value })}
          error={errors.topic}
          maxLength={100}
          placeholder="e.g. Starting a video call on my phone"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Preferred date"
            type="date"
            min={todayInputValue()}
            value={form.preferredDate}
            onChange={(event) => setForm({ ...form, preferredDate: event.target.value })}
            error={errors.preferredDate}
          />
          <Select
            label="Preferred time"
            value={form.preferredTime}
            onChange={(event) => setForm({ ...form, preferredTime: event.target.value })}
            error={errors.preferredTime}
          >
            <option value="">Choose a time</option>
            {times.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </Select>
        </div>

        <Select
          label="How would you like to meet?"
          value={form.mode}
          onChange={(event) => setForm({ ...form, mode: event.target.value as EventMode })}
        >
          {mentor?.modes.map((mode) => (
            <option key={mode} value={mode}>
              {mode}
            </option>
          ))}
        </Select>

        <Textarea
          label="Anything the mentor should know?"
          optional
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          error={errors.message}
          maxLength={400}
          placeholder="Share your starting point, any accessibility needs, and what you hope to finish with."
          hint="Please do not include passwords, bank details or identity numbers."
        />

        <p className="text-[11px] leading-relaxed text-muted">
          This sends a sample request only. It is stored in this browser and does not book a real
          appointment.
        </p>

        <div className="flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            Save request
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </form>
    </Modal>
  )
}

function OfferModal({
  open,
  onClose,
  initial,
  onSubmit,
}: {
  open: boolean
  onClose: () => void
  initial: { title?: string; categoryId?: CategoryId }
  onSubmit: (data: OfferFormState) => void
}) {
  const [form, setForm] = useState<OfferFormState>(emptyOffer)
  const [errors, setErrors] = useState<Partial<Record<keyof OfferFormState, string>>>({})

  useEffect(() => {
    if (open) {
      setForm({
        ...emptyOffer,
        title: initial.title ?? '',
        categoryId: initial.categoryId ?? 'digital-literacy',
      })
      setErrors({})
    }
  }, [open, initial])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Partial<Record<keyof OfferFormState, string>> = {}
    if (form.title.trim().length < 3) nextErrors.title = 'Give your skill a short title.'
    if (form.description.trim().length < 20) {
      nextErrors.description = 'Write at least 20 characters so learners know what to expect.'
    }
    if (form.description.length > 500) {
      nextErrors.description = 'Keep the description under 500 characters.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    onSubmit(form)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Offer a skill"
      description="Describe one practical thing you can help someone learn. This is a local prototype record, not a public profile."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          label="Skill title"
          value={form.title}
          onChange={(event) => setForm({ ...form, title: event.target.value })}
          error={errors.title}
          maxLength={100}
          placeholder="e.g. Basic video calling for family"
        />

        <div className="grid gap-4 sm:grid-cols-2">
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
          <Select
            label="When are you available?"
            value={form.availability}
            onChange={(event) => setForm({ ...form, availability: event.target.value })}
          >
            {availabilityOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </div>

        <Textarea
          label="How would you help?"
          value={form.description}
          onChange={(event) => setForm({ ...form, description: event.target.value })}
          error={errors.description}
          maxLength={500}
          placeholder="Describe the task you can teach, how you usually explain it, and who it is for."
          hint="20–500 characters. Avoid personal contact details."
        />

        <Select
          label="Session mode"
          value={form.mode}
          onChange={(event) => setForm({ ...form, mode: event.target.value as EventMode })}
        >
          <option value="Online">Online</option>
          <option value="In person">In person</option>
        </Select>

        <p className="text-[11px] leading-relaxed text-muted">
          Saved to your dashboard only. Other people cannot see it in this prototype.
        </p>

        <div className="flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            Save skill offer
            <Check className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </form>
    </Modal>
  )
}
