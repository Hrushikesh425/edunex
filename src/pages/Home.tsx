import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  HandHeart,
  Layers,
  MapPin,
  Users,
} from 'lucide-react'
import { categories } from '../data/categories'
import { courses } from '../data/courses'
import { mentors } from '../data/mentors'
import { usePageTitle } from '../hooks/usePageTitle'
import { Avatar } from '../components/ui/Avatar'
import { Badge } from '../components/ui/Badge'
import { buttonStyles } from '../components/ui/Button'
import { CategoryIcon } from '../components/ui/CategoryIcon'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

const steps = [
  {
    number: '01',
    icon: Compass,
    title: 'Choose a practical course',
    body: 'Start with something you can use this week — a video call, a budget, a safer password or a first compost bin.',
    link: { to: '/explore', label: 'Explore learning' },
  },
  {
    number: '02',
    icon: BookOpen,
    title: 'Learn at your own pace',
    body: 'Short lessons, plain language and a progress record. Pick up where you left off, on a phone or a computer.',
    link: { to: '/explore', label: 'See how lessons work' },
  },
  {
    number: '03',
    icon: HandHeart,
    title: 'Share a skill you have',
    body: 'Offer a session, answer a learner request or host a workshop. Teaching is part of the learning loop.',
    link: { to: '/skills', label: 'Visit Skill Exchange' },
  },
  {
    number: '04',
    icon: Users,
    title: 'Meet the community',
    body: 'Join a workshop, read a shared resource or simply sit in on a conversation across generations.',
    link: { to: '/community', label: 'Browse community' },
  },
]

const sdgs = [
  {
    number: 'SDG 4',
    title: 'Quality education',
    color: '#B7352F',
    body: 'Short, free-to-access courses designed for adults who were not served by formal education.',
  },
  {
    number: 'SDG 8',
    title: 'Decent work and growth',
    color: '#9A2542',
    body: 'Practical digital, financial and enterprise skills that support local livelihoods.',
  },
  {
    number: 'SDG 10',
    title: 'Reduced inequalities',
    color: '#C5316B',
    body: 'A low-bandwidth interface, plain language and shared devices considered from the start.',
  },
  {
    number: 'SDG 11',
    title: 'Sustainable communities',
    color: '#C77A1E',
    body: 'Local knowledge exchange that keeps useful skills and resources within the neighbourhood.',
  },
]

export function Home() {
  usePageTitle()

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-cream">
        <div className="shell grid gap-14 py-14 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-accent" aria-hidden="true" />
              <p className="eyebrow">Digital Bharat for inclusive learning</p>
            </div>
            <h1 className="mt-6 max-w-[15ch] text-[2.65rem] font-semibold leading-[1.02] tracking-[-0.045em] text-forest-950 sm:max-w-none sm:text-[3.5rem] lg:text-[4.05rem]">
              Learning Never Stops.
              <span className="mt-1 block font-serif font-normal italic tracking-[-0.03em] text-forest-700">
                Communities Grow Together.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-muted sm:text-[16.5px]">
              Discover knowledge, develop new skills and connect with people of every generation.
              EduNex makes lifelong learning accessible to everyone.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/explore" className={buttonStyles('primary', 'lg')}>
                Explore learning
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/register" className={buttonStyles('secondary', 'lg')}>
                Join the community
              </Link>
            </div>
            <p className="mt-5 text-[12px] leading-relaxed text-muted">
              No fees for community courses. Accounts and progress stay on this device in the
              prototype.
            </p>
          </div>

          <div className="lg:col-span-5 lg:pl-4">
            <div className="relative mx-auto max-w-md lg:ml-0">
              <div className="border border-forest-900/15 bg-paper p-1.5 shadow-soft">
                <img
                  src={`${import.meta.env.BASE_URL}img/hero-learning.jpg`}
                  alt="Two adult learners working through a lesson together at a table"
                  className="image-warm aspect-[4/5] w-full object-cover"
                  width={640}
                  height={800}
                />
              </div>
              <div className="absolute -bottom-7 -left-3 hidden w-[47%] border border-forest-900/15 bg-paper p-1.5 shadow-lift sm:block lg:-left-8">
                <img
                  src={`${import.meta.env.BASE_URL}img/hero-table.jpg`}
                  alt="A small group learning together around a shared laptop"
                  className="image-warm aspect-[4/3] w-full object-cover"
                  width={480}
                  height={360}
                />
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-muted sm:mt-10 lg:pr-2">
                Illustrative photography. EduNex is designed for real neighbourhood learning
                spaces — libraries, community halls and living rooms.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-line">
          <div className="shell grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              { number: '01', label: 'Learn at your pace', to: '/explore' },
              { number: '02', label: 'Share what you know', to: '/skills' },
              { number: '03', label: 'Join a local circle', to: '/community' },
            ].map((item) => (
              <Link
                key={item.number}
                to={item.to}
                className="group flex items-center justify-between gap-4 py-4 text-[12.5px] font-medium text-forest-900 transition-colors hover:text-forest-950 sm:px-5 sm:first:pl-0 sm:last:pr-0"
              >
                <span className="flex items-center gap-3">
                  <span className="text-[10px] tabular-nums text-muted">{item.number}</span>
                  {item.label}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-950 text-cream">
        <div className="shell py-20 sm:py-24">
          <Reveal>
            <SectionHeading
              invert
              index="01"
              eyebrow="The gap we start from"
              title={
                <>
                  Talent is everywhere.
                  <span className="block text-forest-300">Opportunity is not.</span>
                </>
              }
              description="Most learning is built for a narrow window of life: school, college, then work. Outside that window, access depends on where you live, what you can afford and whether you feel welcome in a classroom."
            />
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-forest-800 bg-forest-800 md:grid-cols-3">
            {[
              {
                icon: MapPin,
                title: 'Access depends on place',
                body: 'A learner may own a smartphone but have no patient guide nearby. Distance, language and cost quietly exclude millions of adults.',
              },
              {
                icon: Layers,
                title: 'Knowledge stays siloed',
                body: 'Practical wisdom held by elders, tradespeople and local entrepreneurs rarely reaches the people who need it most.',
              },
              {
                icon: Users,
                title: 'Adults learn alone',
                body: 'Without peers, feedback or a reason to continue, even motivated learners stop. Community is not a bonus — it is the method.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-forest-950 p-6 lg:p-7">
                <item.icon className="h-5 w-5 text-forest-300" aria-hidden="true" />
                <h3 className="mt-5 font-display text-[1.05rem] font-semibold tracking-[-0.01em] text-cream">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-forest-300">{item.body}</p>
              </div>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 grid gap-8 border-t border-forest-800 pt-10 lg:grid-cols-12 lg:gap-10">
              <blockquote className="lg:col-span-8">
                <p className="font-serif text-[1.6rem] font-light italic leading-[1.35] text-cream sm:text-[2rem]">
                  “The distance between what a community knows and what it can reach is the real
                  learning gap.”
                </p>
                <footer className="mt-4 text-[11px] uppercase tracking-[0.16em] text-forest-400">
                  EduNex design note
                </footer>
              </blockquote>
              <div className="lg:col-span-4 lg:border-l lg:border-forest-800 lg:pl-8">
                <p className="text-[13.5px] leading-relaxed text-forest-200">
                  EduNex begins with two assumptions: that useful knowledge already exists in every
                  neighbourhood, and that learning works better when it is shared.
                </p>
                <Link
                  to="/about"
                  className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-cream underline decoration-forest-500 decoration-1 underline-offset-4 hover:decoration-cream"
                >
                  Why lifelong learning matters
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="shell py-20 sm:py-24">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="How EduNex works"
              title="A simple loop: learn, share, connect."
              description="No complicated onboarding. The platform is organised around the four things people actually do in a learning community."
              action={
                <Link to="/explore" className="text-link text-[13px]">
                  Browse all courses
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>

          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 70}>
                <li className="flex h-full flex-col border-t border-line pt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] tabular-nums tracking-[0.12em] text-accent">
                      {step.number}
                    </span>
                    <step.icon className="h-[18px] w-[18px] text-forest-700" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.015em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{step.body}</p>
                  <Link
                    to={step.link.to}
                    className="mt-auto inline-flex items-center gap-1 pt-5 text-[12px] font-semibold text-forest-900 hover:text-forest-950"
                  >
                    {step.link.label}
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="shell py-20 sm:py-24">
          <Reveal>
            <SectionHeading
              index="03"
              eyebrow="Explore learning"
              title="Skills for real life, not just exams."
              description="Seven starting points, each written in plain language and designed for adults with busy days. Every course is sample curriculum for this prototype."
            />
          </Reveal>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => {
              const count = courses.filter((course) => course.categoryId === category.id).length
              return (
                <Reveal key={category.id} delay={index * 45}>
                  <Link
                    to={`/explore?category=${category.id}`}
                    className="group flex h-full min-h-[176px] flex-col justify-between rounded-md border border-line bg-cream/60 p-5 transition-[border-color,background-color] duration-300 hover:border-forest-300 hover:bg-cream"
                  >
                    <div className="flex items-start justify-between">
                      <span className="grid h-9 w-9 place-items-center rounded-full border border-forest-200 bg-paper text-forest-700">
                        <CategoryIcon icon={category.icon} className="h-4 w-4" />
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-6">
                      <h3 className="font-display text-[15px] font-semibold leading-tight tracking-[-0.01em] text-ink">
                        {category.name}
                      </h3>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                        {category.tagline}
                      </p>
                      <p className="mt-3 text-[10.5px] uppercase tracking-[0.14em] text-forest-600">
                        {count} {count === 1 ? 'course' : 'courses'}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              )
            })}

            <Reveal delay={320}>
              <Link
                to="/explore"
                className="group flex h-full min-h-[176px] flex-col justify-between rounded-md border border-forest-900 bg-forest-900 p-5 text-cream transition-colors duration-300 hover:bg-forest-800"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-forest-700 text-gold-soft">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-forest-300">
                    All
                  </span>
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-[15px] font-semibold leading-tight">
                    See every course
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-forest-200">
                    {courses.length} sample courses across seven categories, searchable by level and
                    topic.
                  </p>
                  <p className="mt-3 text-[10.5px] uppercase tracking-[0.14em] text-gold-soft">
                    Open the catalogue
                  </p>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="shell py-20 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <p className="eyebrow">
                <span className="mr-3 inline-block border-r border-line pr-3 tabular-nums text-accent">
                  04
                </span>
                Knowledge exchange
              </p>
              <h2 className="mt-4 text-[1.85rem] leading-[1.1] tracking-[-0.03em] sm:text-[2.35rem] lg:text-[2.7rem]">
                Everyone has something worth teaching.
              </h2>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted">
                A college student can help a neighbour with video calls. A retired teacher can share
                language and stories. A tailor can explain pricing. Skill Exchange puts those
                abilities side by side.
              </p>

              <div className="mt-8 border-t border-line">
                {mentors.slice(0, 3).map((mentor) => (
                  <div
                    key={mentor.id}
                    className="flex items-center gap-4 border-b border-line py-4"
                  >
                    <Avatar name={mentor.name} tone={mentor.tone} className="h-10 w-10 text-xs" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[13.5px] font-medium text-ink">
                        {mentor.name}
                        <span className="ml-1.5 font-normal text-muted">{mentor.age}</span>
                      </p>
                      <p className="truncate text-[12px] text-muted">
                        {mentor.skills.slice(0, 2).join(' · ')} · {mentor.city}
                      </p>
                    </div>
                    <Badge tone="neutral">Sample</Badge>
                  </div>
                ))}
              </div>

              <Link to="/skills" className={buttonStyles('secondary', 'md', 'mt-6')}>
                Visit the Skill Exchange
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={100}>
              <figure>
                <div className="border border-forest-900/15 bg-paper p-2 shadow-soft">
                  <img
                    src={`${import.meta.env.BASE_URL}img/community.jpg`}
                    alt="Community members of different ages learning together around a table"
                    className="image-warm aspect-[5/4] w-full object-cover"
                    width={800}
                    height={640}
                    loading="lazy"
                  />
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1.5 pb-1.5 pt-3 text-[11px] text-muted">
                    <span>Illustrative image — a community learning circle.</span>
                    <span className="uppercase tracking-[0.12em] text-forest-600">Learn · Share</span>
                  </figcaption>
                </div>
              </figure>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="border-t border-line pt-4">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-accent">Offer</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    Share one skill you already use — no teaching certificate required.
                  </p>
                </div>
                <div className="border-t border-line pt-4">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-accent">Request</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    Ask for patient, one-to-one help with a specific everyday task.
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-muted">
                Mentor profiles are labelled samples. Session requests are stored locally and do not
                book a real appointment.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="shell py-20 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">
                <span className="mr-3 inline-block border-r border-line pr-3 tabular-nums text-accent">
                  05
                </span>
                Sustainable development
              </p>
              <h2 className="mt-4 text-[1.85rem] leading-[1.1] tracking-[-0.03em] sm:text-[2.35rem] lg:text-[2.7rem]">
                Learning that strengthens the whole community.
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
                EduNex is designed around four UN Sustainable Development Goals. They are a
                direction of travel for the product, not a claim of official affiliation.
              </p>
              <Link to="/about#sdgs" className={buttonStyles('secondary', 'md', 'mt-6')}>
                Our SDG focus
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <div className="mt-8 border border-line bg-cream/60 p-4">
                <p className="text-[12px] leading-relaxed text-muted">
                  <span className="font-semibold text-ink">A note on honesty.</span> This is a
                  student-built prototype. It does not claim real partnerships, learners or impact
                  numbers.
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <div className="grid gap-3 sm:grid-cols-2">
                {sdgs.map((sdg, index) => (
                  <Reveal key={sdg.number} delay={index * 60}>
                    <div
                      className="flex h-full flex-col border border-line bg-cream/50 p-5 transition-colors hover:bg-cream"
                      style={{ borderLeft: `3px solid ${sdg.color}` }}
                    >
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">
                        {sdg.number}
                      </p>
                      <h3 className="mt-2 font-display text-[1rem] font-semibold tracking-[-0.01em] text-ink">
                        {sdg.title}
                      </h3>
                      <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{sdg.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-forest-900 text-cream">
        <div className="shell py-16 sm:py-20">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <p className="eyebrow-light">Begin somewhere small</p>
              <h2 className="mt-4 max-w-2xl text-[2rem] leading-[1.08] tracking-[-0.035em] sm:text-[2.7rem]">
                Start with one lesson. Or teach one.
              </h2>
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-forest-200">
                Create a local account to track progress, request a session or register for a
                community workshop. Everything stays in this browser.
              </p>
            </Reveal>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
              <Link
                to="/register"
                className={buttonStyles(
                  'primary',
                  'lg',
                  'bg-cream text-forest-950 hover:bg-white hover:text-forest-950',
                )}
              >
                Create an account
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/explore"
                className={buttonStyles(
                  'secondary',
                  'lg',
                  'border-cream/30 text-cream hover:border-cream hover:bg-forest-800',
                )}
              >
                Explore first
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}



