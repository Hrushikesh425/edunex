import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  GraduationCap,
  HandHeart,
  Languages,
  Leaf,
  Scale,
  ShieldCheck,
  Smartphone,
  Users,
  X,
} from 'lucide-react'
import { usePageTitle } from '../hooks/usePageTitle'
import { Badge } from '../components/ui/Badge'
import { buttonStyles } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'

const projectFacts = [
  { label: 'Project', value: 'EduNex' },
  { label: 'Theme', value: 'Digital Bharat for Inclusive Learning' },
  { label: 'Context', value: 'Nirman Lab · first-year engineering' },
  { label: 'Status', value: 'Working prototype' },
]

const sdgs = [
  {
    number: 'SDG 4',
    title: 'Quality Education',
    color: '#B7352F',
    icon: GraduationCap,
    summary:
      'Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all.',
    contribution:
      'A free, low-friction course catalogue written for adults outside formal education. Lessons are short, practical and readable on a shared phone.',
  },
  {
    number: 'SDG 8',
    title: 'Decent Work and Economic Growth',
    color: '#9A2542',
    icon: Briefcase,
    summary:
      'Promote sustained, inclusive and sustainable economic growth, full and productive employment and decent work.',
    contribution:
      'Digital, financial and enterprise courses focused on everyday livelihood tasks, paired with an exchange where experienced people can pass on trade knowledge.',
  },
  {
    number: 'SDG 10',
    title: 'Reduced Inequalities',
    color: '#C5316B',
    icon: Scale,
    summary:
      'Reduce inequality within and among countries by empowering and promoting social and economic inclusion.',
    contribution:
      'Plain language, generous type sizes, keyboard access and a single-column mobile layout reduce the confidence and cost barriers that exclude older and first-time learners.',
  },
  {
    number: 'SDG 11',
    title: 'Sustainable Cities and Communities',
    color: '#C77A1E',
    icon: Building2,
    summary:
      'Make cities and human settlements inclusive, safe, resilient and sustainable.',
    contribution:
      'Environmental courses and neighbourhood events encourage local waste, water and repair practices, while community resource sharing keeps useful knowledge close to home.',
  },
]

export function About() {
  usePageTitle('About EduNex')

  return (
    <>
      <header className="border-b border-line bg-paper">
        <div className="shell py-12 sm:py-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-7">
              <p className="eyebrow">About EduNex</p>
              <h1 className="mt-5 text-[2.35rem] leading-[1.04] tracking-[-0.04em] text-ink sm:text-[3rem] lg:text-[3.4rem]">
                Learning is a public good.
                <span className="mt-1 block font-serif font-normal italic tracking-[-0.025em] text-forest-700">
                  Access should be too.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-muted">
                EduNex is a working prototype for a community learning platform. It brings practical
                courses, skill exchange and intergenerational knowledge sharing into one calm,
                accessible place.
              </p>
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-muted">
                It was built as a first-year engineering project for Nirman Lab, but the problem it
                responds to is real: too many people are left out of learning after school ends.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/explore" className={buttonStyles('primary', 'md')}>
                  Explore learning
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/skills" className={buttonStyles('secondary', 'md')}>
                  See the Skill Exchange
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure>
                <div className="border border-forest-900/15 bg-cream p-1.5 shadow-soft">
                  <img
                    src={`${import.meta.env.BASE_URL}img/library.jpg`}
                    alt="A learner reading at a table in a quiet library"
                    className="image-warm aspect-[4/5] w-full object-cover"
                    width={640}
                    height={800}
                  />
                </div>
                <figcaption className="mt-3 text-[11px] leading-relaxed text-muted">
                  Illustrative photography. Learning spaces are often libraries, community halls and
                  shared rooms.
                </figcaption>
              </figure>
            </div>
          </div>

          <dl className="mt-12 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {projectFacts.map((fact) => (
              <div key={fact.label} className="bg-cream/70 px-4 py-4">
                <dt className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-[13px] leading-snug text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section className="border-b border-line bg-cream">
        <div className="shell py-16 sm:py-20">
          <Reveal>
            <SectionHeading
              index="01"
              eyebrow="The problem"
              title="Learning stops early for too many people."
              description="The gap is not a lack of curiosity or ability. It is a lack of access, confidence and a place where learning feels normal."
            />
          </Reveal>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 text-[14.5px] leading-[1.8] text-muted lg:col-span-7">
              <p>
                Formal education is designed around a particular life stage. Once someone leaves
                school or college, the structures that made learning possible — a timetable, a
                teacher, a group of peers — largely disappear. What remains is usually expensive, hard
                to reach or written for people already confident with technology.
              </p>
              <p>
                The result is a quiet exclusion. A farmer who wants to sell online, a parent returning
                to work, an elder who wants to make a video call and a school dropout with a good
                business idea are all looking for the same thing: a patient, practical way back in.
              </p>
              <p>
                At the same time, every neighbourhood already contains useful knowledge. People know
                how to repair, cook, budget, grow food, run a small shop and navigate local services.
                That knowledge is rarely connected to the people who need it.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="border-l-2 border-accent pl-5">
                <p className="font-serif text-[1.35rem] font-light italic leading-snug text-forest-900">
                  “The people who most need learning are often the least served by the way it is
                  packaged.”
                </p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.15em] text-muted">
                  EduNex problem framing
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="shell py-16 sm:py-20">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="Why lifelong learning"
              title="Learning is not preparation for life. It is part of it."
              description="A person's ability to keep learning affects far more than their career."
            />
          </Reveal>

          <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-3">
            {[
              {
                icon: HandHeart,
                title: 'Dignity and independence',
                body: 'Being able to read a document, use a payment app or make a call without relying on someone else changes how a person moves through the world.',
              },
              {
                icon: Briefcase,
                title: 'Work keeps changing',
                body: 'Most adults will need new skills several times over. Short, practical learning is more useful than a single qualification completed once.',
              },
              {
                icon: Users,
                title: 'Stronger communities',
                body: 'Learning together builds trust across generations and gives neighbours a shared language for solving local problems.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-paper p-6">
                <item.icon className="h-5 w-5 text-forest-700" aria-hidden="true" />
                <h3 className="mt-5 font-display text-[1.02rem] font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="shell py-16 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="order-2 lg:order-1 lg:col-span-6">
              <figure>
                <div className="border border-forest-900/15 bg-paper p-2 shadow-soft">
                  <img
                    src={`${import.meta.env.BASE_URL}img/community.jpg`}
                    alt="People of different ages sharing a table and learning from one another"
                    className="image-warm aspect-[5/4] w-full object-cover"
                    width={800}
                    height={640}
                    loading="lazy"
                  />
                  <figcaption className="px-1.5 pb-1 pt-3 text-[11px] text-muted">
                    Illustrative image — intergenerational learning in a shared space.
                  </figcaption>
                </div>
              </figure>
            </Reveal>

            <Reveal className="order-1 lg:order-2 lg:col-span-6" delay={80}>
              <p className="eyebrow">
                <span className="mr-3 inline-block border-r border-line pr-3 tabular-nums text-accent">
                  03
                </span>
                Intergenerational knowledge
              </p>
              <h2 className="mt-4 text-[1.85rem] leading-[1.1] tracking-[-0.03em] sm:text-[2.35rem]">
                Knowledge should move in both directions.
              </h2>
              <p className="mt-5 text-[14.5px] leading-[1.8] text-muted">
                Younger people are often assumed to be the teachers in a digital world. But a
                community needs the reverse too: patience with technology does not replace experience
                with life.
              </p>
              <p className="mt-3 text-[14.5px] leading-[1.8] text-muted">
                EduNex is designed for reciprocal exchange. A student can help an elder start a video
                call; that elder can share how to preserve food, read a contract or resolve a
                disagreement. Practical skills, local history and everyday judgement belong in the same
                learning space as digital literacy.
              </p>
              <ul className="mt-6 space-y-3 border-t border-line pt-5">
                {[
                  'Younger learners bring digital confidence, but not condescension.',
                  'Older learners bring context, craft and local memory.',
                  'Both groups benefit from clear expectations and protected privacy.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-forest-950 text-cream">
        <div className="shell py-16 sm:py-20">
          <Reveal>
            <SectionHeading
              invert
              index="04"
              eyebrow="Inclusive by design"
              title="Digital should lower the entry cost, not add another barrier."
              description="Every design decision in EduNex starts from a learner with limited time, a shared device and low confidence — not an early adopter with a fast connection."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Smartphone,
                title: 'Small-screen first',
                body: 'Single-column layouts, readable type and no dependence on hover or wide screens.',
              },
              {
                icon: Languages,
                title: 'Plain language',
                body: 'Short sentences, familiar words and no unexplained jargon. Content is written to be understood once.',
              },
              {
                icon: ShieldCheck,
                title: 'Privacy by default',
                body: 'Accounts and progress stay in this browser. No tracking, analytics or third-party profiling.',
              },
              {
                icon: BookOpen,
                title: 'Progress that is visible',
                body: 'A clear record of lessons completed and requests made, so learning does not feel like starting again each time.',
              },
            ].map((item) => (
              <div key={item.title} className="border-t border-forest-800 pt-5">
                <item.icon className="h-[18px] w-[18px] text-forest-300" aria-hidden="true" />
                <h3 className="mt-4 font-display text-[14.5px] font-semibold text-cream">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-forest-300">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-md border border-forest-800 bg-forest-900/50 px-5 py-4">
            <p className="text-[12px] leading-relaxed text-forest-200">
              <span className="font-semibold text-cream">Scope note:</span> a real deployment would
              need local-language content, offline access, safeguarding processes and community
              moderators. This prototype tests the structure and interaction, not those operational
              systems.
            </p>
          </div>
        </div>
      </section>

      <section id="sdgs" className="scroll-mt-24 border-b border-line bg-paper">
        <div className="shell py-16 sm:py-20">
          <Reveal>
            <SectionHeading
              index="05"
              eyebrow="Sustainable development"
              title="Four SDGs, used as design constraints."
              description="EduNex aligns its purpose with the UN Sustainable Development Goals below. This is a direction of travel, not a claim of official partnership or measured impact."
            />
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {sdgs.map((sdg, index) => (
              <Reveal key={sdg.number} delay={index * 60}>
                <article
                  className="flex h-full flex-col border border-line bg-cream/50 p-5 sm:p-6"
                  style={{ borderLeft: `4px solid ${sdg.color}` }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">
                        {sdg.number}
                      </p>
                      <h3 className="mt-1.5 font-display text-[1.1rem] font-semibold tracking-[-0.015em] text-ink">
                        {sdg.title}
                      </h3>
                    </div>
                    <sdg.icon className="h-5 w-5 shrink-0 text-forest-600" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-muted">{sdg.summary}</p>
                  <div className="mt-4 border-t border-line pt-4">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                      What EduNex contributes
                    </p>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink/80">
                      {sdg.contribution}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Badge tone="gold">Alignment, not affiliation</Badge>
            <p className="text-[11.5px] leading-relaxed text-muted">
              No partnership with the United Nations or any SDG body is claimed or implied.
            </p>
          </div>
        </div>
      </section>

      <section id="transparency" className="scroll-mt-24 border-b border-line bg-cream">
        <div className="shell py-16 sm:py-20">
          <Reveal>
            <SectionHeading
              index="06"
              eyebrow="Transparency"
              title="What this prototype does — and does not."
              description="It is more useful to be precise than to sound impressive. Here is an honest account of the working scope."
            />
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <div className="rounded-md border border-forest-200 bg-paper p-5 sm:p-6">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-forest-700">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-forest-100">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                Actually working
              </p>
              <ul className="mt-4 space-y-2.5">
                {[
                  'Local account creation and sign-in, with passwords hashed before storage.',
                  'Course search, category and level filtering, and full course detail views.',
                  'Lesson-by-lesson progress saved per account in localStorage.',
                  'Sample session requests, skill offers, event registration and saved resources.',
                  'Community resource contributions stored on your device.',
                  'Responsive navigation, keyboard focus states, form validation and empty states.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-muted">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-md border border-line bg-paper p-5 sm:p-6">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-accent-dark">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-accent-soft">
                  <X className="h-3 w-3" aria-hidden="true" />
                </span>
                Deliberately absent
              </p>
              <ul className="mt-4 space-y-2.5">
                {[
                  'No server, real authentication, email verification or password reset.',
                  'No real mentors, learners, events, bookings, messages or reminders.',
                  'No payments, donations or financial transactions.',
                  'No AI, machine learning, recommendation engine or automated matching.',
                  'No certificates, accreditation or verified credentials.',
                  'No analytics, tracking scripts or third-party advertising.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-muted">
                    <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-3 rounded-md border border-line bg-paper px-4 py-3.5">
            <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" aria-hidden="true" />
            <p className="text-[12px] leading-relaxed text-muted">
              Accounts, progress and contributions live only in this browser. Clearing site data
              removes them permanently. The demo account is clearly labelled and is meant for
              exploration, not real use.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-forest-900 text-cream">
        <div className="shell py-16 sm:py-20">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow-light">Digital Bharat for inclusive learning</p>
              <h2 className="mt-4 max-w-2xl text-[2rem] leading-[1.08] tracking-[-0.035em] sm:text-[2.7rem]">
                A credible starting point for learning that includes everyone.
              </h2>
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-forest-200">
                Explore the courses, try the Skill Exchange or create a local account and track a
                lesson. The prototype is small, but the design questions are the real ones.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
              <Link
                to="/explore"
                className={buttonStyles(
                  'primary',
                  'lg',
                  'bg-cream text-forest-950 hover:bg-white hover:text-forest-950',
                )}
              >
                Explore learning
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/register"
                className={buttonStyles(
                  'secondary',
                  'lg',
                  'border-cream/30 text-cream hover:border-cream hover:bg-forest-800',
                )}
              >
                Join EduNex
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}



