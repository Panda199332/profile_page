import { CheckCircle2, CircleDot } from 'lucide-react'
import { profile } from '@/data/profile'
import { Badge } from '@/components/ui/Badge'
import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const principles = [
  {
    title: 'Clear scope before implementation',
    description:
      'Requirements and constraints are defined before feature expansion or visual polish.',
  },
  {
    title: 'Honest labelling',
    description:
      'Demo concepts are never presented as delivered client work or verified outcomes.',
  },
  {
    title: 'Accessible by default',
    description:
      'Semantic HTML, keyboard focus, and readable contrast are part of the baseline.',
  },
  {
    title: 'Maintainable handoff',
    description:
      'Content stays in structured data files and components remain reusable and intentional.',
  },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-line/50 py-24 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="About"
            title="A clear, engineering-first approach"
            description="The work focuses on AI development, sports betting systems, full-stack web engineering, API integration, and technical problem solving."
          />

          <div className="mt-6 max-w-2xl space-y-4 text-pretty text-base leading-7 text-ice-400">
            <p>
              Each area is presented with scope, constraints, and implementation detail rather
              than unsupported promises. Sports betting systems are described as software, odds
              analysis, automation, and monitoring — never as guaranteed profit or prediction
              accuracy.
            </p>
            <p>
              The process is direct: define the problem, keep the interface honest, and make the
              implementation maintainable. Demo concepts stay labelled as concepts until they are
              replaced with confirmed project evidence.
            </p>
          </div>

          <ul className="mt-9 grid gap-3 sm:grid-cols-2">
            {principles.map((principle) => (
              <li
                key={principle.title}
                className="rounded-xl border border-line bg-ink-850/50 p-4"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    aria-hidden="true"
                    size={17}
                    className="mt-0.5 shrink-0 text-electric-400"
                  />
                  <div>
                    <h3 className="text-sm font-medium text-ice-100">{principle.title}</h3>
                    <p className="mt-1 text-xs leading-5 text-ice-500">{principle.description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-fit rounded-2xl border border-line bg-ink-850/70 p-6 shadow-panel sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-400">
              Profile details
            </h3>
            <Badge variant="neutral">To confirm</Badge>
          </div>

          <dl className="mt-5 divide-y divide-line/80 text-sm">
            <div className="flex items-center justify-between gap-6 py-3 first:pt-0">
              <dt className="text-ice-500">Name</dt>
              <dd className="text-right font-medium text-ice-200">{profile.name}</dd>
            </div>
            <div className="flex items-center justify-between gap-6 py-3">
              <dt className="text-ice-500">Email</dt>
              <dd className="text-right text-ice-300">
                {profile.email ?? 'TODO: confirmed email'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-6 py-3">
              <dt className="text-ice-500">Location</dt>
              <dd className="text-right text-ice-300">{profile.location ?? 'TODO'}</dd>
            </div>
            <div className="flex items-center justify-between gap-6 py-3 last:pb-0">
              <dt className="text-ice-500">Availability</dt>
              <dd className="text-right text-ice-300">{profile.availability ?? 'TODO'}</dd>
            </div>
          </dl>

          <div className="mt-5 border-t border-line/80 pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ice-500">
              Needed before launch
            </p>
            <ul className="mt-3 space-y-2.5">
              {profile.todoNotes.map((note) => (
                <li key={note} className="flex items-start gap-2 text-xs leading-5 text-ice-400">
                  <CircleDot
                    aria-hidden="true"
                    size={13}
                    className="mt-1 shrink-0 text-electric-400"
                  />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </Container>
    </section>
  )
}
