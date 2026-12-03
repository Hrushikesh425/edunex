import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail } from 'lucide-react'
import { Logo } from '../ui/Logo'

const platformLinks = [
  { to: '/explore', label: 'Explore learning' },
  { to: '/skills', label: 'Skill exchange' },
  { to: '/community', label: 'Community events' },
  { to: '/dashboard', label: 'My dashboard' },
]

const aboutLinks = [
  { to: '/about', label: 'About EduNex' },
  { to: '/about#sdgs', label: 'Our SDG focus' },
  { to: '/register', label: 'Create an account' },
  { to: '/login', label: 'Sign in' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-forest-950 text-forest-200">
      <div className="shell py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo light />
            <p className="mt-5 max-w-xs font-display text-[1.05rem] leading-snug text-cream">
              Smart community learning for a sustainable future.
            </p>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-forest-300">
              A Digital Bharat prototype for lifelong learning, practical skills and
              intergenerational knowledge sharing.
            </p>
            <a
              href="mailto:hello@edunex.example"
              className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-forest-100 transition-colors hover:text-cream"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              hello@edunex.example
            </a>
          </div>

          <nav className="lg:col-span-2" aria-label="Platform">
            <p className="eyebrow-light">Platform</p>
            <ul className="mt-4 space-y-2.5">
              {platformLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[13px] text-forest-200 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label="About EduNex">
            <p className="eyebrow-light">EduNex</p>
            <ul className="mt-4 space-y-2.5">
              {aboutLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[13px] text-forest-200 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <div className="rounded-md border border-forest-800 bg-forest-900/50 p-4">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
                Prototype note
                <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
              </p>
              <p className="mt-2.5 text-[12.5px] leading-relaxed text-forest-200">
                Courses, mentors, events and resources are sample content. Accounts and
                progress are stored only in this browser using localStorage.
              </p>
              <Link
                to="/about#transparency"
                className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium text-cream underline decoration-forest-500 underline-offset-4 hover:decoration-cream"
              >
                Read what works
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-forest-800 pt-6 text-[12px] text-forest-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} EduNex. Built for Nirman Lab, first-year engineering.</p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Digital Bharat for Inclusive Learning</span>
            <span className="hidden h-1 w-1 rounded-full bg-forest-600 sm:block" aria-hidden="true" />
            <span>Sample data only</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
