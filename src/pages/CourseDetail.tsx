import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Info,
  ListChecks,
  LogIn,
} from 'lucide-react'
import { categoryById } from '../data/categories'
import { courseById, courses } from '../data/courses'
import type { Lesson, ProgressMap } from '../types'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { usePageTitle } from '../hooks/usePageTitle'
import {
  enrollInCourse,
  getProgress,
  markCourseAccessed,
  setLessonComplete,
} from '../lib/storage'
import { cn, completedLessons, courseProgress, pluralise } from '../lib/utils'
import { CourseCard } from '../components/cards/CourseCard'
import { Badge, LevelBadge } from '../components/ui/Badge'
import { buttonStyles } from '../components/ui/Button'
import { CategoryIcon } from '../components/ui/CategoryIcon'
import { ProgressBar } from '../components/ui/ProgressBar'

export function CourseDetail() {
  const { courseId } = useParams()
  const course = courseId ? courseById[courseId] : undefined
  const { user } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const [progress, setProgress] = useState<ProgressMap>(() =>
    user ? getProgress(user.id) : {},
  )
  const [openLesson, setOpenLesson] = useState<string | null>(null)

  usePageTitle(course ? course.title : 'Course not found')

  useEffect(() => {
    setProgress(user ? getProgress(user.id) : {})
  }, [user])

  if (!course) {
    return (
      <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="eyebrow">Course not found</p>
        <h1 className="mt-4 text-3xl tracking-[-0.03em] sm:text-4xl">
          That learning path is not here.
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          The link may be out of date. The full catalogue includes {courses.length} sample courses
          across seven categories.
        </p>
        <Link to="/explore" className={buttonStyles('primary', 'md', 'mt-6')}>
          Back to Explore Learning
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    )
  }

  const category = categoryById[course.categoryId]
  const percent = courseProgress(course, progress)
  const completed = completedLessons(course, progress)
  const started = Boolean(user && progress[course.id])
  const finished = percent === 100

  const loginPath = `/login?next=${encodeURIComponent(`/explore/${course.id}`)}`

  const requireSignIn = (message: string) => {
    addToast('Sign in to save your progress', message)
    navigate(loginPath)
  }

  const handleStart = () => {
    if (!user) {
      requireSignIn('Create a free local account and your course progress will stay on this device.')
      return
    }
    setProgress(enrollInCourse(user.id, course.id))
    markCourseAccessed(user.id, course.id)
    window.setTimeout(() => {
      document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 30)
  }

  const handleToggleLesson = (lesson: Lesson) => {
    if (!user) {
      requireSignIn('Sign in first, then mark lessons complete as you go.')
      return
    }
    const wasComplete = (progress[course.id] ?? []).includes(lesson.id)
    const next = setLessonComplete(user.id, course.id, lesson.id, !wasComplete)
    setProgress(next)

    const nextCompleted = course.lessons.filter((item) =>
      (next[course.id] ?? []).includes(item.id),
    ).length
    if (!wasComplete && nextCompleted === course.lessons.length) {
      addToast(
        'Course complete',
        `You finished “${course.title}”. Your progress is saved on this device.`,
        'success',
      )
    }
  }

  const related = courses
    .filter((item) => item.categoryId === course.categoryId && item.id !== course.id)
    .slice(0, 3)

  return (
    <>
      <div className="border-b border-line bg-paper">
        <div className="shell py-10 sm:py-12 lg:py-14">
          <nav aria-label="Breadcrumb" className="text-[11.5px] text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to="/" className="transition-colors hover:text-forest-900">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/explore" className="transition-colors hover:text-forest-900">
                  Explore Learning
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="max-w-[16rem] truncate text-ink" aria-current="page">
                {course.title}
              </li>
            </ol>
          </nav>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                  <CategoryIcon icon={category.icon} className="h-4 w-4" />
                  {category.name}
                </span>
                <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
                <LevelBadge level={course.level} />
                <Badge tone="neutral">{course.format}</Badge>
              </div>

              <h1 className="mt-4 text-[2.1rem] leading-[1.06] tracking-[-0.035em] text-ink sm:text-[2.6rem] lg:text-[2.9rem]">
                {course.title}
              </h1>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
                {course.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  {pluralise(course.lessons.length, 'lesson')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
                  {course.level}
                </span>
                <Badge tone="gold">Sample curriculum</Badge>
              </div>

                <div className="mt-7 border border-forest-900/20 bg-cream p-1.5">
                <img
                  src={course.image}
                  alt={`Illustration for ${course.title}`}
                  className="image-warm aspect-[16/9] w-full object-cover"
                  width={960}
                  height={540}
                />
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-[96px]">
                <div className="rounded-md border border-line bg-paper p-5 shadow-soft">
                  {user && started ? (
                    <div className="mb-5">
                      <div className="flex items-center justify-between text-[11px] font-medium">
                        <span className="text-forest-800">
                          {finished ? 'Course complete' : 'Your progress'}
                        </span>
                        <span className="tabular-nums text-muted">{percent}%</span>
                      </div>
                      <ProgressBar
                        value={percent}
                        className="mt-2"
                        label={`${course.title} progress`}
                      />
                      <p className="mt-2 text-[11px] text-muted">
                        {completed} of {course.lessons.length} lessons marked complete
                      </p>
                    </div>
                  ) : null}

                  {user ? (
                    <button
                      type="button"
                      onClick={handleStart}
                      className={buttonStyles('primary', 'lg', 'w-full')}
                    >
                      {finished ? 'Review the course' : started ? 'Continue learning' : 'Start learning'}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={handleStart}
                        className={buttonStyles('primary', 'lg', 'w-full')}
                      >
                        Start learning
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-muted">
                        <LogIn className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                        You will be asked to sign in so your progress can be saved.
                      </p>
                    </>
                  )}

                  {user && finished ? (
                    <p className="mt-3 flex items-center gap-1.5 text-[11.5px] font-medium text-forest-700">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      All lessons complete
                    </p>
                  ) : null}

                  <div className="mt-5 border-t border-line pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      This course includes
                    </p>
                    <ul className="mt-3 space-y-2.5 text-[12.5px] text-ink">
                      <li className="flex items-center gap-2.5">
                        <BookOpen className="h-4 w-4 text-forest-600" aria-hidden="true" />
                        {pluralise(course.lessons.length, 'short lesson')}
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Clock className="h-4 w-4 text-forest-600" aria-hidden="true" />
                        {course.duration} total
                      </li>
                      <li className="flex items-center gap-2.5">
                        <ListChecks className="h-4 w-4 text-forest-600" aria-hidden="true" />
                        {course.outcomes.length} practical outcomes
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Check className="h-4 w-4 text-forest-600" aria-hidden="true" />
                        Progress saved in this browser
                      </li>
                    </ul>
                  </div>

                  <div className="mt-5 rounded border border-line bg-cream/70 p-3">
                    <p className="text-[11px] leading-relaxed text-muted">
                      <span className="font-semibold text-ink">Prototype note.</span> Lessons are
                      sample content. No certificate or accredited qualification is issued.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <div className="bg-paper">
        <div className="shell grid gap-12 py-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <section aria-labelledby="about-course">
              <h2
                id="about-course"
                className="text-[1.4rem] font-semibold tracking-[-0.02em] sm:text-2xl"
              >
                About this course
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.75] text-muted">{course.overview}</p>

              <div className="mt-7">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                  What you will be able to do
                </h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {course.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 rounded border border-line bg-cream/40 px-3.5 py-3 text-[13px] leading-relaxed text-ink"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-600"
                        aria-hidden="true"
                      />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>

              {course.note ? (
                <div className="mt-6 flex items-start gap-3 rounded-md border border-gold-soft bg-gold-soft/25 px-4 py-3">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7a5d16]" aria-hidden="true" />
                  <p className="text-[12.5px] leading-relaxed text-[#5f4a15]">{course.note}</p>
                </div>
              ) : null}
            </section>

            <section id="curriculum" className="mt-12 scroll-mt-24" aria-labelledby="curriculum-heading">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2
                    id="curriculum-heading"
                    className="text-[1.4rem] font-semibold tracking-[-0.02em] sm:text-2xl"
                  >
                    Course outline
                  </h2>
                  <p className="mt-2 text-[13px] text-muted">
                    {pluralise(course.lessons.length, 'lesson')} · {course.duration} ·{' '}
                    {course.level}
                  </p>
                </div>
                <p className="text-[11.5px] text-muted">
                  {user ? 'Select the circle to mark a lesson complete.' : 'Sign in to track lessons.'}
                </p>
              </div>

              <ol className="mt-5 border-t border-line">
                {course.lessons.map((lesson, index) => {
                  const isComplete = Boolean(user && (progress[course.id] ?? []).includes(lesson.id))
                  const isOpen = openLesson === lesson.id
                  return (
                    <li key={lesson.id} className="border-b border-line">
                      <div className="flex items-start gap-3 py-4">
                        <button
                          type="button"
                          onClick={() => handleToggleLesson(lesson)}
                          className={cn(
                            'mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors',
                            isComplete
                              ? 'border-forest-700 bg-forest-700 text-cream'
                              : 'border-line bg-paper text-transparent hover:border-forest-500',
                          )}
                          aria-pressed={isComplete}
                          aria-label={
                            isComplete
                              ? `Mark ${lesson.title} as not complete`
                              : `Mark ${lesson.title} as complete`
                          }
                          title={user ? 'Toggle lesson complete' : 'Sign in to track progress'}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>

                        <div className="min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={() => setOpenLesson(isOpen ? null : lesson.id)}
                            aria-expanded={isOpen}
                            className="flex w-full items-start justify-between gap-4 text-left"
                          >
                            <span>
                              <span className="flex flex-wrap items-center gap-x-2 text-[10.5px] uppercase tracking-[0.13em] text-muted">
                                <span>Lesson {String(index + 1).padStart(2, '0')}</span>
                                <span className="h-0.5 w-0.5 rounded-full bg-line" aria-hidden="true" />
                                <span>{lesson.minutes} min</span>
                                {isComplete ? (
                                  <span className="text-forest-700">· Completed</span>
                                ) : null}
                              </span>
                              <span
                                className={cn(
                                  'mt-1 block font-display text-[14.5px] font-semibold leading-snug tracking-[-0.01em]',
                                  isComplete ? 'text-muted' : 'text-ink',
                                )}
                              >
                                {lesson.title}
                              </span>
                            </span>
                            <ChevronDown
                              className={cn(
                                'mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-200',
                                isOpen && 'rotate-180',
                              )}
                              aria-hidden="true"
                            />
                          </button>
                          {isOpen ? (
                            <p className="mt-2 max-w-xl text-[12.5px] leading-relaxed text-muted">
                              {lesson.summary}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ol>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-md border border-line bg-cream/50 px-4 py-3">
                <p className="text-[12px] leading-relaxed text-muted">
                  Want to go deeper or teach this topic? The Skill Exchange connects learners and
                  mentors for one-to-one sessions.
                </p>
                <Link
                  to="/skills"
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-forest-900 hover:text-forest-950"
                >
                  Skill Exchange
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>

            <div className="mt-8">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 text-[12.5px] font-medium text-forest-800 hover:text-forest-950"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to all courses
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4" aria-hidden="true" />
        </div>
      </div>

      {related.length > 0 ? (
        <section className="border-t border-line bg-cream">
          <div className="shell py-14">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">More in {category.name}</p>
                <h2 className="mt-3 text-2xl tracking-[-0.025em]">Keep going nearby.</h2>
              </div>
              <Link
                to={`/explore?category=${category.id}`}
                className="hidden text-[12.5px] font-medium text-forest-900 hover:text-forest-950 sm:inline-flex sm:items-center sm:gap-1.5"
              >
                View category
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <CourseCard
                  key={item.id}
                  course={item}
                  enrolled={Boolean(user && progress[item.id])}
                  percent={user ? courseProgress(item, progress) : 0}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
