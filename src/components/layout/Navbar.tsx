import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowUpRight,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { cn, firstName } from '../../lib/utils'
import { Avatar } from '../ui/Avatar'
import { Button, buttonStyles } from '../ui/Button'
import { Logo } from '../ui/Logo'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/explore', label: 'Explore Learning' },
  { to: '/skills', label: 'Skill Exchange' },
  { to: '/community', label: 'Community' },
  { to: '/about', label: 'About' },
]

function UserMenu() {
  const { user, logout } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  if (!user) return null

  const handleLogout = () => {
    setOpen(false)
    logout()
    addToast('Signed out', 'Your saved progress is still on this device.')
    navigate('/')
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-2 rounded-full border border-line bg-paper py-1 pl-1 pr-2.5 transition-colors hover:border-forest-300"
      >
        <Avatar name={user.name} className="h-7 w-7 text-[11px]" />
        <span className="hidden max-w-[7rem] truncate text-[13px] font-medium xl:block">
          {firstName(user.name)}
        </span>
        <ChevronDown
          className={cn('h-3.5 w-3.5 text-muted transition-transform', open && 'rotate-180')}
          aria-hidden="true"
        />
        <span className="sr-only">Open account menu</span>
      </button>
      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+10px)] w-56 overflow-hidden rounded-md border border-line bg-paper p-1.5 shadow-lift"
        >
          <div className="border-b border-line px-3 py-2.5">
            <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
            <p className="mt-0.5 truncate text-[11px] text-muted">{user.email}</p>
          </div>
          <Link
            to="/dashboard"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="mt-1 flex items-center gap-2.5 rounded px-3 py-2 text-[13px] text-ink transition-colors hover:bg-forest-50"
          >
            <LayoutDashboard className="h-4 w-4 text-forest-700" aria-hidden="true" />
            My dashboard
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded px-3 py-2 text-left text-[13px] text-ink transition-colors hover:bg-forest-50"
          >
            <LogOut className="h-4 w-4 text-muted" aria-hidden="true" />
            Sign out
          </button>
        </div>
      ) : null}
    </div>
  )
}

function MobileMenu({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { user, logout } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-cream lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5">
        <Logo />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="rounded-md p-2 text-ink transition-colors hover:bg-forest-50"
          aria-label="Close menu"
        >
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto px-5 py-8" aria-label="Mobile navigation">
        <ul className="divide-y divide-line border-y border-line">
          {links.map((link, index) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    'flex items-baseline gap-4 py-4 transition-colors',
                    isActive ? 'text-forest-950' : 'text-ink/80 hover:text-forest-900',
                  )
                }
              >
                <span className="text-[11px] tabular-nums text-muted">0{index + 1}</span>
                <span className="font-display text-[1.45rem] font-semibold tracking-[-0.02em]">
                  {link.label}
                </span>
                <ArrowUpRight className="ml-auto h-4 w-4 text-muted" aria-hidden="true" />
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="mt-8 space-y-3">
          {user ? (
            <>
              <div className="flex items-center gap-3 rounded-md border border-line bg-paper p-3">
                <Avatar name={user.name} className="h-10 w-10 text-sm" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
                  <p className="truncate text-xs text-muted">{user.email}</p>
                </div>
              </div>
              <Link
                to="/dashboard"
                onClick={onClose}
                className={buttonStyles('primary', 'lg', 'w-full')}
              >
                My dashboard
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Button
                variant="secondary"
                size="lg"
                className="w-full"
                onClick={() => {
                  logout()
                  addToast('Signed out', 'Your saved progress is still on this device.')
                  onClose()
                  navigate('/')
                }}
              >
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Link
                to="/register"
                onClick={onClose}
                className={buttonStyles('primary', 'lg', 'w-full')}
              >
                Join the community
              </Link>
              <Link
                to="/login"
                onClick={onClose}
                className={buttonStyles('secondary', 'lg', 'w-full')}
              >
                Sign in
              </Link>
            </>
          )}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-muted">
          EduNex is a student-built prototype. Mentor profiles, events and courses are clearly
          labelled sample content.
        </p>
      </nav>
    </div>
  )
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const { user } = useAuth()

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 border-b border-line/90 bg-cream/92 backdrop-blur-md">
      <div className="shell flex h-[72px] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'relative py-2.5 text-[13.5px] font-medium tracking-[-0.005em] transition-colors',
                  isActive
                    ? 'text-forest-950 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-accent'
                    : 'text-forest-800/75 hover:text-forest-950',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <UserMenu />
          ) : (
            <>
              <Link
                to="/login"
                className="text-[13px] font-medium text-forest-900 transition-colors hover:text-forest-950"
              >
                Sign in
              </Link>
              <Link
                to={`/register?next=${encodeURIComponent(pathname === '/' ? '/dashboard' : pathname)}`}
                className={buttonStyles('primary', 'sm')}
              >
                Join the community
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="rounded-md p-2 text-forest-950 transition-colors hover:bg-forest-50 lg:hidden"
          aria-label="Open menu"
          aria-expanded={mobileOpen}
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  )
}
