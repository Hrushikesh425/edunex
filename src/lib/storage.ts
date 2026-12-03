import type {
  CommunityResource,
  Discussion,
  EventRegistration,
  OfferedSkill,
  ProgressMap,
  RecentCourse,
  SavedResource,
  SessionRequest,
  SkillRequest,
  UserRecord,
} from '../types'

const USERS_KEY = 'edunex.users.v1'
const SESSION_KEY = 'edunex.session.v1'
const PROGRESS_KEY = (userId: string) => `edunex.progress.${userId}`
const SESSIONS_KEY = (userId: string) => `edunex.sessions.${userId}`
const OFFERS_KEY = (userId: string) => `edunex.offers.${userId}`
const EVENTS_KEY = (userId: string) => `edunex.events.${userId}`
const SAVED_KEY = (userId: string) => `edunex.saved.${userId}`
const CONTRIBUTIONS_KEY = (userId: string) => `edunex.contributions.${userId}`
const SKILL_REQUESTS_KEY = (userId: string) => `edunex.skill-requests.${userId}`
const DISCUSSIONS_KEY = 'edunex.discussions.v1'
const RECENT_KEY = (userId: string) => `edunex.recent.${userId}`

export const DEMO_EMAIL = 'demo@edunex.local'

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage can be full or blocked. The interface continues without persistence.
  }
}

export function makeId(prefix = 'id'): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `${prefix}_${crypto.randomUUID()}`
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  const input = `${salt}::${password}`
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input))
      return Array.from(new Uint8Array(buffer))
        .map((byte) => byte.toString(16).padStart(2, '0'))
        .join('')
    }
  } catch {
    // Fall through to the simple local hash used when Web Crypto is unavailable.
  }
  let hash = 5381
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 33) ^ input.charCodeAt(i)
  }
  return `local-${(hash >>> 0).toString(16)}`
}

export function makeSalt(): string {
  const bytes = new Uint8Array(16)
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes)
  } else {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256)
  }
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

export function getUsers(): UserRecord[] {
  return read<UserRecord[]>(USERS_KEY, [])
}

export function saveUsers(users: UserRecord[]): void {
  write(USERS_KEY, users)
}

export function findUserByEmail(email: string): UserRecord | undefined {
  const normalised = email.trim().toLowerCase()
  return getUsers().find((user) => user.email.toLowerCase() === normalised)
}

export function getSessionUserId(): string | null {
  return read<string | null>(SESSION_KEY, null)
}

export function setSessionUserId(userId: string | null): void {
  write(SESSION_KEY, userId)
}

export function getProgress(userId: string): ProgressMap {
  return read<ProgressMap>(PROGRESS_KEY(userId), {})
}

export function saveProgress(userId: string, progress: ProgressMap): void {
  write(PROGRESS_KEY(userId), progress)
}

export function getRecentCourses(userId: string): RecentCourse[] {
  return read<RecentCourse[]>(RECENT_KEY(userId), [])
}

export function markCourseAccessed(userId: string, courseId: string): RecentCourse[] {
  const next = [
    { courseId, accessedAt: new Date().toISOString() },
    ...getRecentCourses(userId).filter((item) => item.courseId !== courseId),
  ].slice(0, 8)
  write(RECENT_KEY(userId), next)
  return next
}

export function enrollInCourse(userId: string, courseId: string): ProgressMap {
  const progress = getProgress(userId)
  if (!progress[courseId]) {
    progress[courseId] = []
    saveProgress(userId, progress)
  }
  markCourseAccessed(userId, courseId)
  return progress
}

export function setLessonComplete(
  userId: string,
  courseId: string,
  lessonId: string,
  complete: boolean,
): ProgressMap {
  const progress = getProgress(userId)
  const current = new Set(progress[courseId] ?? [])
  if (complete) current.add(lessonId)
  else current.delete(lessonId)
  progress[courseId] = Array.from(current)
  saveProgress(userId, progress)
  return progress
}

export function getSessionRequests(userId: string): SessionRequest[] {
  return read<SessionRequest[]>(SESSIONS_KEY(userId), [])
}

export function saveSessionRequests(userId: string, requests: SessionRequest[]): void {
  write(SESSIONS_KEY(userId), requests)
}

export function getOfferedSkills(userId: string): OfferedSkill[] {
  return read<OfferedSkill[]>(OFFERS_KEY(userId), [])
}

export function saveOfferedSkills(userId: string, skills: OfferedSkill[]): void {
  write(OFFERS_KEY(userId), skills)
}

export function getSkillRequests(userId: string): SkillRequest[] {
  return read<SkillRequest[]>(SKILL_REQUESTS_KEY(userId), [])
}

export function saveSkillRequests(userId: string, requests: SkillRequest[]): void {
  write(SKILL_REQUESTS_KEY(userId), requests)
}

export function getEventRegistrations(userId: string): EventRegistration[] {
  return read<EventRegistration[]>(EVENTS_KEY(userId), [])
}

export function saveEventRegistrations(userId: string, items: EventRegistration[]): void {
  write(EVENTS_KEY(userId), items)
}

export function getSavedResources(userId: string): SavedResource[] {
  return read<SavedResource[]>(SAVED_KEY(userId), [])
}

export function saveSavedResources(userId: string, items: SavedResource[]): void {
  write(SAVED_KEY(userId), items)
}

export function getContributions(userId: string): CommunityResource[] {
  return read<CommunityResource[]>(CONTRIBUTIONS_KEY(userId), [])
}

export function saveContributions(userId: string, items: CommunityResource[]): void {
  write(CONTRIBUTIONS_KEY(userId), items)
}

export function getDiscussions(): Discussion[] {
  return read<Discussion[]>(DISCUSSIONS_KEY, [])
}

export function saveDiscussions(items: Discussion[]): void {
  write(DISCUSSIONS_KEY, items)
}

export function seedDemoActivity(userId: string): void {
  const progress = getProgress(userId)
  if (Object.keys(progress).length === 0) {
    progress['smartphone-basics'] = ['phone-1', 'phone-2', 'phone-3']
    progress['household-budgeting'] = ['budget-1']
    saveProgress(userId, progress)
  }

  const saved = getSavedResources(userId)
  if (saved.length === 0) {
    saveSavedResources(userId, [
      { resourceId: 'phishing-checklist', savedAt: new Date().toISOString() },
    ])
  }

  const registrations = getEventRegistrations(userId)
  if (registrations.length === 0) {
    saveEventRegistrations(userId, [
      { eventId: 'digital-saturday', createdAt: new Date().toISOString() },
    ])
  }

  const requests = getSessionRequests(userId)
  if (requests.length === 0) {
    saveSessionRequests(userId, [
      {
        id: makeId('session'),
        mentorId: 'meera-nair',
        mentorName: 'Meera Nair',
        topic: 'Video calling my family',
        preferredDate: '2026-12-20',
        preferredTime: 'Evening (4–8)',
        mode: 'Online',
        message: 'I would like help starting and ending a video call.',
        status: 'Requested',
        createdAt: new Date().toISOString(),
      },
    ])
  }

  if (getRecentCourses(userId).length === 0) {
    markCourseAccessed(userId, 'household-budgeting')
    markCourseAccessed(userId, 'smartphone-basics')
  }
}
