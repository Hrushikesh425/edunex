import type { ReactNode } from 'react'

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: ReactNode
  description: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="border-b border-line bg-paper">
      <div className="shell py-12 sm:py-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-4 max-w-3xl text-[2.3rem] leading-[1.05] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.25rem]">
              {title}
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pb-1">
            <p className="text-[15px] leading-relaxed text-muted">{description}</p>
            {children ? <div className="mt-6">{children}</div> : null}
          </div>
        </div>
      </div>
    </header>
  )
}
