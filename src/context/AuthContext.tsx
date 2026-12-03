import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { CategoryId, User, UserRecord } from '../types'
import {
  DEMO_EMAIL,
  findUserByEmail,
  getSessionUserId,
  getUsers,
  hashPassword,
  makeId,
  makeSalt,
  saveUsers,
  seedDemoActivity,
  setSessionUserId,
} from '../lib/storage'

interface AuthResult {
  ok: boolean
  error?: string
}

interface RegisterInput {
  name: string
  email: string
  password: string
  city: string
  role: string
  interests: CategoryId[]
  skills: string[]
}

interface ProfileUpdate {
  name: string
  bio: string
  city: string
  role: string
  interests: CategoryId[]
  skills: string[]
}

interface AuthContextValue {
  user: User | null
  register: (input: RegisterInput) => Promise<AuthResult>
  login: (email: string, password: string) => Promise<AuthResult>
  loginDemo: () => AuthResult
  logout: () => void
  updateProfile: (input: ProfileUpdate) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function toPublicUser(record: UserRecord): User {
  return {
    id: record.id,
    name: record.name,
    email: record.email,
    bio: record.bio,
    city: record.city ?? '',
    role: record.role ?? '',
    interests: record.interests ?? [],
    skills: record.skills ?? [],
    joinedAt: record.joinedAt,
    isDemo: record.isDemo,
  }
}

function resolveSessionUser(): User | null {
  const userId = getSessionUserId()
  if (!userId) return null
  const record = getUsers().find((item) => item.id === userId)
  return record ? toPublicUser(record) : null
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => resolveSessionUser())

  useEffect(() => {
    const onStorage = () => setUser(resolveSessionUser())
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const register = useCallback(async (input: RegisterInput): Promise<AuthResult> => {
    const name = input.name.trim()
    const email = input.email.trim().toLowerCase()

    if (name.length < 2) return { ok: false, error: 'Please enter your name.' }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, error: 'Please enter a valid email address.' }
    }
    if (input.password.length < 8) {
      return { ok: false, error: 'Use at least 8 characters for your password.' }
    }
    if (findUserByEmail(email)) {
      return { ok: false, error: 'An account with this email already exists.' }
    }

    const salt = makeSalt()
    const passwordHash = await hashPassword(input.password, salt)
    const record: UserRecord = {
      id: makeId('user'),
      name,
      email,
      bio: '',
      city: input.city.trim(),
      role: input.role.trim(),
      interests: input.interests,
      skills: input.skills.map((skill) => skill.trim()).filter(Boolean),
      joinedAt: new Date().toISOString(),
      isDemo: false,
      passwordHash,
      passwordSalt: salt,
    }

    saveUsers([...getUsers(), record])
    setSessionUserId(record.id)
    setUser(toPublicUser(record))
    return { ok: true }
  }, [])

  const login = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    const record = findUserByEmail(email)
    if (!record) {
      return { ok: false, error: 'No account found with that email address.' }
    }
    if (record.isDemo) {
      return { ok: false, error: 'Use the demo account button to continue as a guest learner.' }
    }
    const passwordHash = await hashPassword(password, record.passwordSalt)
    if (passwordHash !== record.passwordHash) {
      return { ok: false, error: 'That password does not match. Please try again.' }
    }
    setSessionUserId(record.id)
    setUser(toPublicUser(record))
    return { ok: true }
  }, [])

  const loginDemo = useCallback((): AuthResult => {
    let record = findUserByEmail(DEMO_EMAIL)
    if (!record) {
      record = {
        id: makeId('user'),
        name: 'Demo Learner',
        email: DEMO_EMAIL,
        bio: 'Exploring EduNex with the sample account.',
        city: 'Kochi',
        role: 'Learner',
        interests: ['digital-literacy', 'environment', 'entrepreneurship'],
        skills: ['Smartphone basics', 'Household budgeting'],
        joinedAt: new Date().toISOString(),
        isDemo: true,
        passwordHash: '',
        passwordSalt: '',
      }
      saveUsers([...getUsers(), record])
    }
    seedDemoActivity(record.id)
    setSessionUserId(record.id)
    setUser(toPublicUser(record))
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    setSessionUserId(null)
    setUser(null)
  }, [])

  const updateProfile = useCallback(
    (input: ProfileUpdate) => {
      if (!user) return
      const users = getUsers()
      const nextUsers = users.map((record) =>
        record.id === user.id
          ? {
              ...record,
              name: input.name.trim() || record.name,
              bio: input.bio.trim(),
              city: input.city.trim(),
              role: input.role.trim(),
              interests: input.interests,
              skills: input.skills.map((skill) => skill.trim()).filter(Boolean),
            }
          : record,
      )
      saveUsers(nextUsers)
      const updated = nextUsers.find((record) => record.id === user.id)
      if (updated) setUser(toPublicUser(updated))
    },
    [user],
  )

  const value = useMemo(
    () => ({ user, register, login, loginDemo, logout, updateProfile }),
    [user, register, login, loginDemo, logout, updateProfile],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within an AuthProvider')
  return context
}
