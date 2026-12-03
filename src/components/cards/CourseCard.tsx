import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Clock } from 'lucide-react'
import type { Course } from '../../types'
import { categoryById } from '../../data/categories'
import { cn, pluralise } from '../../lib/utils'
import { Badge, LevelBadge } from '../ui/Badge'
import { CategoryIcon } from '../ui/CategoryIcon'
import { ProgressBar } from '../ui/ProgressBar'

export function CourseCard({
  course,
  percent = 0,
  enrolled = false,
}: {
  course: Course
  percent?: number
  enrolled?: boolean
}) {
  const category = categoryById[course.categoryId]

  return (
    <article className="group flex h-full flex-col rounded-md border border-line bg-paper p-5 transition-[border-color,box-shadow,transform] duration-300 ease-editorial hover:-translate-y-0.5 hover:border-forest-300 hover:shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-forest-700">
          <CategoryIcon icon={category.icon} className="h-3.5 w-3.5" />
          {category.name}
        </span>
        <LevelBadge level={course.level} />
      </div>

      <h3 className="mt-4 font-display text-[1.12rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
        <Link
          to={`/explore/${course.id}`}
          className="decoration-forest-300 decoration-1 underline-offset-4 group-hover:underline"
        >
          {course.title}
        </Link>
      </h3>

      <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-muted">
        {course.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {course.duration}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          {pluralise(course.lessons.length, 'lesson')}
        </span>
        <Badge tone="neutral">{course.format}</Badge>
      </div>

      {enrolled ? (
        <div className="mt-4 rounded border border-forest-100 bg-forest-50/70 px-3 py-2.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-forest-800">
            <span>{percent === 100 ? 'Completed' : 'In progress'}</span>
            <span className="tabular-nums">{percent}%</span>
          </div>
          <ProgressBar value={percent} className="mt-2" label={`${course.title} progress`} />
        </div>
      ) : null}

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between border-t border-line pt-4">
          <Link
            to={`/explore/${course.id}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-forest-900 transition-colors hover:text-forest-950"
          >
            {enrolled ? 'Continue learning' : 'View course'}
            <ArrowRight
              className={cn('h-3.5 w-3.5 transition-transform duration-200', 'group-hover:translate-x-0.5')}
              aria-hidden="true"
            />
          </Link>
          <span className="text-[11px] tabular-nums text-muted">
            {course.level === 'Beginner' ? 'Start here' : course.level}
          </span>
        </div>
      </div>
    </article>
  )
}
