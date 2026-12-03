import type { CategoryId, Course } from '../types'
import type { ProgressMap } from '../types'

export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ')
}

export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name
}

export function courseProgress(course: Course, progress: ProgressMap): number {
  const completed = (progress[course.id] ?? []).filter((lessonId) =>
    course.lessons.some((lesson) => lesson.id === lessonId),
  ).length
  if (course.lessons.length === 0) return 0
  return Math.round((completed / course.lessons.length) * 100)
}

export function completedLessons(course: Course, progress: ProgressMap): number {
  return (progress[course.id] ?? []).filter((lessonId) =>
    course.lessons.some((lesson) => lesson.id === lessonId),
  ).length
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso))
}

export function formatDateParts(iso: string): { day: string; month: string; weekday: string } {
  const date = new Date(iso)
  return {
    day: new Intl.DateTimeFormat('en-IN', { day: '2-digit' }).format(date),
    month: new Intl.DateTimeFormat('en-IN', { month: 'short' }).format(date).toUpperCase(),
    weekday: new Intl.DateTimeFormat('en-IN', { weekday: 'short' }).format(date),
  }
}

export function formatTime(iso: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(iso))
}

export function isFuture(iso: string): boolean {
  return new Date(iso).getTime() >= Date.now()
}

export function pluralise(count: number, singular: string, plural?: string): string {
  return `${count} ${count === 1 ? singular : (plural ?? `${singular}s`)}`
}

export function sanitizeNextPath(value: string | null): string {
  if (!value) return '/dashboard'
  if (!value.startsWith('/') || value.startsWith('//')) return '/dashboard'
  return value
}

export function categoryLabel(
  categoryId: CategoryId,
  lookup: Record<string, { name: string }>,
): string {
  return lookup[categoryId]?.name ?? 'Learning'
}

export function todayInputValue(): string {
  const now = new Date()
  const offset = now.getTimezoneOffset()
  return new Date(now.getTime() - offset * 60_000).toISOString().slice(0, 10)
}

export function sortByDate<T extends { date: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
}
