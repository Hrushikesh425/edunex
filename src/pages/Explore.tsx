import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Search, SearchX, SlidersHorizontal, X } from 'lucide-react'
import { categories, categoryById } from '../data/categories'
import { courses } from '../data/courses'
import type { Level } from '../types'
import { usePageTitle } from '../hooks/usePageTitle'
import { useAuth } from '../context/AuthContext'
import { getProgress } from '../lib/storage'
import { completedLessons, courseProgress, cn } from '../lib/utils'
import { CourseCard } from '../components/cards/CourseCard'
import { Badge } from '../components/ui/Badge'
import { buttonStyles } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'

const levels: Array<Level | 'All'> = ['All', 'Beginner', 'Intermediate', 'Advanced']

type SortOption = 'recommended' | 'shortest' | 'beginner'

function totalMinutes(course: (typeof courses)[number]): number {
  return course.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0)
}

export function Explore() {
  usePageTitle('Explore learning')
  const [params, setParams] = useSearchParams()
  const { user } = useAuth()

  const query = params.get('q') ?? ''
  const categoryParam = params.get('category') ?? 'all'
  const levelParam = params.get('level') ?? 'All'
  const sort = (params.get('sort') as SortOption) || 'recommended'

  const progress = useMemo(() => (user ? getProgress(user.id) : {}), [user])

  const updateParam = (key: string, value: string, emptyValue: string) => {
    const next = new URLSearchParams(params)
    if (!value || value === emptyValue) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const clearFilters = () => setParams(new URLSearchParams(), { replace: true })

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase()
    const result = courses.filter((course) => {
      const category = categoryById[course.categoryId]
      const matchesQuery =
        !search ||
        course.title.toLowerCase().includes(search) ||
        course.description.toLowerCase().includes(search) ||
        course.overview.toLowerCase().includes(search) ||
        course.outcomes.some((outcome) => outcome.toLowerCase().includes(search)) ||
        course.level.toLowerCase().includes(search) ||
        category.name.toLowerCase().includes(search) ||
        course.lessons.some((lesson) => lesson.title.toLowerCase().includes(search))
      const matchesCategory = categoryParam === 'all' || course.categoryId === categoryParam
      const matchesLevel = levelParam === 'All' || course.level === levelParam
      return matchesQuery && matchesCategory && matchesLevel
    })

    if (sort === 'shortest') return [...result].sort((a, b) => totalMinutes(a) - totalMinutes(b))
    if (sort === 'beginner') {
      const order: Record<Level, number> = { Beginner: 0, Intermediate: 1, Advanced: 2 }
      return [...result].sort((a, b) => order[a.level] - order[b.level])
    }
    return [...result].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
  }, [query, categoryParam, levelParam, sort])

  const activeCategory =
    categoryParam !== 'all'
      ? (categories.find((category) => category.id === categoryParam) ?? null)
      : null
  const hasFilters = Boolean(query) || categoryParam !== 'all' || levelParam !== 'All'

  const enrolledCourses = user
    ? courses.filter((course) => progress[course.id] !== undefined)
    : []

  return (
    <>
      <PageHeader
        eyebrow="Explore learning"
        title="Practical courses for everyday life."
        description="Short, plain-language courses built for adults who want to use what they learn this week. Search by topic or browse a category."
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-muted">
          <span>{courses.length} sample courses</span>
          <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
          <span>7 categories</span>
          <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
          <span>Self-paced or guided</span>
        </div>
      </PageHeader>

      <section className="border-b border-line bg-cream">
        <div className="shell py-8 sm:py-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <label htmlFor="course-search" className="sr-only">
                Search courses and lessons
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="course-search"
                type="search"
                value={query}
                onChange={(event) => updateParam('q', event.target.value, '')}
                placeholder="Search courses, categories or lessons…"
                className="field h-12 w-full pl-10 pr-10 text-[14px]"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => updateParam('q', '', '')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:bg-forest-50 hover:text-ink"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-muted" aria-hidden="true" />
                <label htmlFor="level-filter" className="sr-only">
                  Filter by difficulty
                </label>
                <select
                  id="level-filter"
                  value={levelParam}
                  onChange={(event) => updateParam('level', event.target.value, 'All')}
                  className="field h-12 min-w-[9.5rem] py-0 text-[13px]"
                >
                  {levels.map((level) => (
                    <option key={level} value={level}>
                      {level === 'All' ? 'All levels' : level}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="sort-filter" className="sr-only">
                  Sort courses
                </label>
                <select
                  id="sort-filter"
                  value={sort}
                  onChange={(event) => updateParam('sort', event.target.value, 'recommended')}
                  className="field h-12 min-w-[10rem] py-0 text-[13px]"
                >
                  <option value="recommended">Recommended</option>
                  <option value="shortest">Shortest first</option>
                  <option value="beginner">Beginner first</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-1 scrollbar-none" role="group" aria-label="Filter by category">
            <button
              type="button"
              onClick={() => updateParam('category', 'all', 'all')}
              aria-pressed={categoryParam === 'all'}
              className={cn(
                'shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors',
                categoryParam === 'all'
                  ? 'border-forest-900 bg-forest-900 text-cream'
                  : 'border-line bg-paper text-forest-800 hover:border-forest-400',
              )}
            >
              All categories
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => updateParam('category', category.id, 'all')}
                aria-pressed={categoryParam === category.id}
                className={cn(
                  'shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors',
                  categoryParam === category.id
                    ? 'border-forest-900 bg-forest-900 text-cream'
                    : 'border-line bg-paper text-forest-800 hover:border-forest-400',
                )}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="text-[12.5px] text-muted" role="status" aria-live="polite">
              Showing <span className="font-semibold text-ink">{filtered.length}</span> of{' '}
              {courses.length} sample courses
              {query ? (
                <>
                  {' '}
                  for “<span className="text-ink">{query}</span>”
                </>
              ) : null}
            </p>
            {hasFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-forest-800 underline decoration-forest-300 underline-offset-4 hover:text-forest-950"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Clear filters
              </button>
            ) : null}
          </div>

          {activeCategory ? (
            <div className="mt-4 flex flex-wrap items-center gap-3 rounded-md border border-line bg-paper px-4 py-3">
              <Badge tone="forest">{activeCategory.name}</Badge>
              <p className="text-[12.5px] leading-relaxed text-muted">
                {activeCategory.description}
              </p>
            </div>
          ) : null}
        </div>
      </section>

      <section className="bg-paper">
        <div className="shell py-10 sm:py-14">
          {user && enrolledCourses.length > 0 ? (
            <div className="mb-10 rounded-md border border-forest-200 bg-forest-50/70 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-700">
                    Continue where you left off
                  </p>
                  <p className="mt-1 text-[13px] text-muted">
                    You have {enrolledCourses.length} course
                    {enrolledCourses.length === 1 ? '' : 's'} in progress on this device.
                  </p>
                </div>
                <a
                  href="#course-grid"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-forest-900 hover:text-forest-950"
                >
                  View my courses
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {enrolledCourses.map((course) => {
                  const percent = courseProgress(course, progress)
                  return (
                    <span
                      key={course.id}
                      className="inline-flex items-center gap-2 rounded-full border border-forest-200 bg-paper px-3 py-1 text-[11.5px] text-forest-900"
                    >
                      {course.title}
                      <span className="tabular-nums text-muted">
                        {completedLessons(course, progress)}/{course.lessons.length} · {percent}%
                      </span>
                    </span>
                  )
                })}
              </div>
            </div>
          ) : null}

          <div id="course-grid">
            {filtered.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    enrolled={Boolean(user && progress[course.id])}
                    percent={user ? courseProgress(course, progress) : 0}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={SearchX}
                title="No courses match those filters"
                description="Try a different search term, widen the difficulty level or browse all seven categories."
                action={
                  <button type="button" onClick={clearFilters} className={buttonStyles('secondary', 'sm')}>
                    Reset search
                  </button>
                }
              />
            )}
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[12px] leading-relaxed text-muted">
              Sample curricula only. Course descriptions, lesson plans and durations are written for
              this prototype and are not accredited qualifications.
            </p>
            <Link to="/skills" className={buttonStyles('secondary', 'sm', 'shrink-0')}>
              Looking to teach instead?
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
