import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { AlertCircle, ArrowRight } from 'lucide-react'
import { categories } from '../data/categories'
import type { CategoryId } from '../types'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { usePageTitle } from '../hooks/usePageTitle'
import { sanitizeNextPath } from '../lib/utils'
import { AuthShell } from '../components/layout/AuthShell'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Field'
import { PasswordField } from '../components/ui/PasswordField'

interface FormErrors {
  name?: string
  email?: string
  password?: string
  confirm?: string
}

export function Register() {
  usePageTitle('Create an account')
  const { user, register } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = sanitizeNextPath(params.get('next'))

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [city, setCity] = useState('')
  const [role, setRole] = useState('')
  const [skillsInput, setSkillsInput] = useState('')
  const [interests, setInterests] = useState<CategoryId[]>([])
  const [errors, setErrors] = useState<FormErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (user) return <Navigate to={next} replace />

  const toggleInterest = (categoryId: CategoryId) => {
    setInterests((current) =>
      current.includes(categoryId)
        ? current.filter((item) => item !== categoryId)
        : [...current, categoryId],
    )
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: FormErrors = {}
    if (name.trim().length < 2) nextErrors.name = 'Enter the name you would like to use.'
    if (!email.trim()) nextErrors.email = 'Enter an email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'That does not look like a valid email address.'
    }
    if (password.length < 8) nextErrors.password = 'Use at least 8 characters.'
    if (confirm !== password) nextErrors.confirm = 'The passwords do not match.'
    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length > 0) return

    const skills = skillsInput
      .split(',')
      .map((skill) => skill.trim())
      .filter(Boolean)
      .slice(0, 8)
    setSubmitting(true)
    const result = await register({ name, email, password, city, role, interests, skills })
    setSubmitting(false)
    if (!result.ok) {
      setFormError(result.error ?? 'Unable to create the account.')
      return
    }
    addToast(
      'Account created',
      'Your local account is ready. Progress you record will be saved in this browser.',
      'success',
    )
    navigate(next, { replace: true })
  }

  return (
    <AuthShell
      eyebrow="Create an account"
      title="A local account for a lifelong habit."
      description="Track courses, request a skill session and keep a record of community activities. No email verification is required in this prototype."
      footer={
        <p>
          Already have an account?{' '}
          <Link
            to={`/login?next=${encodeURIComponent(next)}`}
            className="font-semibold text-forest-900 underline decoration-forest-300 underline-offset-4 hover:text-forest-950 hover:decoration-forest-700"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {formError ? (
          <div
            className="flex items-start gap-2.5 rounded border border-accent-light bg-accent-soft px-3.5 py-3 text-[12.5px] leading-relaxed text-accent-dark"
            role="alert"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {formError}
          </div>
        ) : null}

        <Input
          label="Your name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          error={errors.name}
          placeholder="How should we address you?"
          maxLength={60}
        />

        <Input
          label="Email address"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={errors.email}
          placeholder="you@example.com"
          hint="Used only as a local identifier. No email is sent."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <PasswordField
            label="Password"
            value={password}
            onChange={setPassword}
            error={errors.password}
            hint="At least 8 characters."
            autoComplete="new-password"
          />
          <PasswordField
            label="Confirm password"
            value={confirm}
            onChange={setConfirm}
            error={errors.confirm}
            autoComplete="new-password"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="City / area"
            optional
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="e.g. Kochi"
            maxLength={60}
          />
          <Input
            label="I am a…"
            optional
            value={role}
            onChange={(event) => setRole(event.target.value)}
            placeholder="Student, working professional, retired…"
            maxLength={60}
          />
        </div>

        <Input
          label="Skills you can share"
          optional
          value={skillsInput}
          onChange={(event) => setSkillsInput(event.target.value)}
          placeholder="Separate with commas, e.g. smartphone help, budgeting"
          hint="Optional. These appear on your dashboard profile."
          maxLength={160}
        />

        <fieldset>
          <legend className="field-label">
            What would you like to learn? <span className="font-normal text-muted">(optional)</span>
          </legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {categories.map((category) => {
              const checked = interests.includes(category.id)
              return (
                <label
                  key={category.id}
                  className={`flex cursor-pointer items-center gap-2.5 rounded border px-3 py-2 text-[12px] transition-colors ${
                    checked
                      ? 'border-forest-400 bg-forest-50 text-forest-900'
                      : 'border-line bg-paper text-muted hover:border-forest-300'
                  }`}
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
          <p className="field-hint">
            This is saved to your profile and used only to describe your interests in this prototype.
          </p>
        </fieldset>

        <p className="rounded border border-line bg-paper px-3.5 py-3 text-[11px] leading-relaxed text-muted">
          By creating an account you understand that EduNex is a student prototype. Do not reuse a
          real password — all data stays in this browser and can be cleared at any time.
        </p>

        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          {submitting ? 'Creating account…' : 'Create local account'}
          {submitting ? null : <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </Button>
      </form>
    </AuthShell>
  )
}
