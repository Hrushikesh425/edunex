import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { usePageTitle } from '../hooks/usePageTitle'
import { sanitizeNextPath } from '../lib/utils'
import { AuthShell } from '../components/layout/AuthShell'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Field'
import { PasswordField } from '../components/ui/PasswordField'

export function Login() {
  usePageTitle('Sign in')
  const { user, login, loginDemo } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = sanitizeNextPath(params.get('next'))

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (user) return <Navigate to={next} replace />

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: typeof errors = {}
    if (!email.trim()) nextErrors.email = 'Enter the email address you registered with.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'That does not look like a valid email address.'
    }
    if (!password) nextErrors.password = 'Enter your password.'
    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    const result = await login(email, password)
    setSubmitting(false)
    if (!result.ok) {
      setFormError(result.error ?? 'Unable to sign in. Please try again.')
      return
    }
    addToast('Welcome back', 'Your saved progress is ready.', 'success')
    navigate(next, { replace: true })
  }

  const handleDemo = () => {
    loginDemo()
    addToast(
      'Demo account ready',
      'A few sample lessons and activities have been added so you can explore the dashboard.',
      'success',
    )
    navigate(next, { replace: true })
  }

  return (
    <AuthShell
      eyebrow="Sign in"
      title="Pick up where you left off."
      description="Your account and learning progress are stored in this browser. Nothing is sent to a server."
      footer={
        <p>
          New to EduNex?{' '}
          <Link
            to={`/register?next=${encodeURIComponent(next)}`}
            className="font-semibold text-forest-900 underline decoration-forest-300 underline-offset-4 hover:text-forest-950 hover:decoration-forest-700"
          >
            Create an account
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
          label="Email address"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={errors.email}
          placeholder="you@example.com"
        />

        <PasswordField
          label="Password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          autoComplete="current-password"
        />

        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign in'}
          {submitting ? null : <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </Button>

        <div className="relative py-1 text-center">
          <span className="absolute inset-x-0 top-1/2 h-px bg-line" aria-hidden="true" />
          <span className="relative bg-cream px-3 text-[11px] uppercase tracking-[0.14em] text-muted">
            or
          </span>
        </div>

        <Button type="button" variant="secondary" size="lg" className="w-full" onClick={handleDemo}>
          Explore with the demo account
        </Button>

        <p className="flex items-start gap-2 text-[11px] leading-relaxed text-muted">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-600" aria-hidden="true" />
          Passwords are hashed before being saved to localStorage. This is still a prototype, not
          production-grade security. Password reset is not available.
        </p>
      </form>
    </AuthShell>
  )
}
