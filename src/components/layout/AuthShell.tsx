import type { ReactNode } from 'react'
import { BookOpen, CalendarDays, Share2, ShieldCheck } from 'lucide-react'

export function AuthShell({
  eyebrow,
  title,
  description,
  children,
  footer,
}: {
  eyebrow: string
  title: ReactNode
  description: string
  children: ReactNode
  footer: ReactNode
}) {
  return (
    <section className="bg-cream">
      <div className="shell grid gap-10 py-10 lg:min-h-[calc(100vh-72px)] lg:grid-cols-12 lg:items-stretch lg:gap-12 lg:py-14">
        <aside className="relative hidden overflow-hidden rounded-md bg-forest-950 p-9 text-cream lg:col-span-5 lg:flex lg:flex-col lg:justify-between">
          <div>
            <p className="eyebrow-light">A local learning account</p>
            <p className="mt-6 max-w-sm font-serif text-[1.85rem] font-light italic leading-[1.3] tracking-[-0.015em] text-cream">
              “A small account, for a quiet habit: learn one thing, then pass it on.”
            </p>
            <div className="mt-8 space-y-4 border-t border-forest-800 pt-6">
              {[
                {
                  icon: BookOpen,
                  title: 'Keep your place',
                  body: 'Course progress is recorded lesson by lesson.',
                },
                {
                  icon: CalendarDays,
                  title: 'Gather your activities',
                  body: 'Session requests, skill offers and events live in one view.',
                },
                {
                  icon: Share2,
                  title: 'Contribute resources',
                  body: 'Share a practical note from your own experience.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-forest-300" aria-hidden="true" />
                  <div>
                    <p className="text-[13px] font-medium text-cream">{item.title}</p>
                    <p className="mt-0.5 text-[12px] leading-relaxed text-forest-300">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <div className="flex items-start gap-2.5 rounded border border-forest-800 bg-forest-900/60 px-3.5 py-3">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-soft" aria-hidden="true" />
              <p className="text-[11px] leading-relaxed text-forest-200">
                This is a prototype. Your account, password hash and progress are stored only in this
                browser. Clearing site data removes them.
              </p>
            </div>
            <svg
              viewBox="0 0 260 260"
              className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 text-forest-800"
              aria-hidden="true"
            >
              <circle cx="130" cy="130" r="124" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="130" cy="130" r="96" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="130" cy="130" r="68" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="130" cy="130" r="4" fill="#B9922F" />
            </svg>
          </div>
        </aside>

        <div className="flex lg:col-span-7 lg:items-center lg:justify-center">
          <div className="w-full max-w-md">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-3 text-[1.9rem] leading-[1.1] tracking-[-0.03em] sm:text-[2.2rem]">
              {title}
            </h1>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{description}</p>
            <div className="mt-7">{children}</div>
            <div className="mt-6 border-t border-line pt-5 text-[12.5px] text-muted">{footer}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
