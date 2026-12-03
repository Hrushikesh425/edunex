export type Level = 'Beginner' | 'Intermediate' | 'Advanced'

export type CategoryId =
  | 'digital-literacy'
  | 'technology'
  | 'communication'
  | 'financial'
  | 'environment'
  | 'entrepreneurship'
  | 'practical'

export type CategoryIcon =
  | 'smartphone'
  | 'laptop'
  | 'messages'
  | 'wallet'
  | 'leaf'
  | 'store'
  | 'wrench'

export interface Category {
  id: CategoryId
  name: string
  tagline: string
  description: string
  icon: CategoryIcon
}

export interface Lesson {
  id: string
  title: string
  minutes: number
  summary: string
}

export interface Course {
  id: string
  title: string
  categoryId: CategoryId
  level: Level
  duration: string
  format: 'Self-paced' | 'Guided'
  description: string
  overview: string
  outcomes: string[]
  lessons: Lesson[]
  image: string
  featured?: boolean
  note?: string
}

export interface Mentor {
  id: string
  name: string
  age: number
  role: string
  city: string
  categoryId: CategoryId
  skills: string[]
  bio: string
  availability: string
  modes: Array<'Online' | 'In person'>
  languages: string[]
  tone: 'forest' | 'accent' | 'gold' | 'slate' | 'rose' | 'teal'
}

export interface SkillWanted {
  id: string
  learner: string
  city: string
  topic: string
  categoryId: CategoryId
  note: string
}

export type EventMode = 'Online' | 'In person'

export interface EventItem {
  id: string
  title: string
  date: string
  endTime: string
  mode: EventMode
  location: string
  host: string
  categoryId: CategoryId
  description: string
  agenda: string[]
  audience: string
}

export type ResourceType = 'Guide' | 'Checklist' | 'Worksheet' | 'Template'

export interface Resource {
  id: string
  title: string
  type: ResourceType
  categoryId: CategoryId
  summary: string
  readingTime: string
  author: string
  body: string[]
}

export interface User {
  id: string
  name: string
  email: string
  bio: string
  city: string
  role: string
  interests: CategoryId[]
  skills: string[]
  joinedAt: string
  isDemo?: boolean
}

export interface UserRecord extends User {
  passwordHash: string
  passwordSalt: string
}

export type ConnectionStatus = 'Requested' | 'Accepted' | 'Declined' | 'Completed'

export interface SessionRequest {
  id: string
  mentorId: string
  mentorName: string
  topic: string
  preferredDate: string
  preferredTime: string
  mode: EventMode
  message: string
  status: ConnectionStatus
  createdAt: string
}

export interface OfferedSkill {
  id: string
  title: string
  categoryId: CategoryId
  description: string
  availability: string
  mode: EventMode
  createdAt: string
}

export interface SkillRequest {
  id: string
  topic: string
  categoryId: CategoryId
  details: string
  preferredMode: EventMode
  status: 'Open' | 'Closed'
  createdAt: string
}

export interface EventRegistration {
  eventId: string
  createdAt: string
}

export interface SavedResource {
  resourceId: string
  savedAt: string
}

export interface CommunityResource {
  id: string
  title: string
  type: ResourceType
  categoryId: CategoryId
  summary: string
  body: string[]
  authorName: string
  createdAt: string
}

export interface DiscussionReply {
  id: string
  authorName: string
  body: string
  createdAt: string
}

export interface Discussion {
  id: string
  title: string
  categoryId: CategoryId
  body: string
  authorName: string
  createdAt: string
  replies: DiscussionReply[]
}

export type ProgressMap = Record<string, string[]>

export interface RecentCourse {
  courseId: string
  accessedAt: string
}
