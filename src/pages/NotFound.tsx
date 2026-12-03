import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import { usePageTitle } from '../hooks/usePageTitle'
import { buttonStyles } from '../components/ui/Button'
import { PageHeader } from '../components/ui/PageHeader'

export function NotFound() {
  usePageTitle('Page not found')

  return (
    <>
      <PageHeader
        eyebrow="404 · Page not found"
        title="This page is not on the shelf."
        description="The link may be outdated, or the page may never have existed. You can head back home or browse the course catalogue instead."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/" className={buttonStyles('primary', 'sm')}>
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back home
          </Link>
          <Link to="/explore" className={buttonStyles('secondary', 'sm')}>
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            Explore courses
          </Link>
        </div>
      </PageHeader>

      <section className="bg-cream">
        <div className="shell py-16 sm:py-20">
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                to: '/skills',
                label: 'Skill exchange',
                body: 'Ask for a session or offer a skill you already have.',
              },
              {
                to: '/community',
                label: 'Community',
                body: 'Find workshops, learning circles and shared notes.',
              },
              {
                to: '/about',
                label: 'About EduNex',
                body: 'Read the project brief, values and prototype scope.',
              },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group rounded-md border border-line bg-paper p-5 transition-colors hover:border-forest-300"
              >
                <p className="text-sm font-semibold text-ink group-hover:text-forest-900">
                  {item.label}
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{item.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
