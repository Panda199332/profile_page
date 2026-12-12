import { ArrowRight, BarChart3, Bot, BrainCircuit, Code, ShieldCheck } from 'lucide-react'
import { profile } from '@/data/profile'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/layout/Container'

const focusAreas = [
  { label: 'AI development', icon: BrainCircuit },
  { label: 'Sports betting systems', icon: BarChart3 },
  { label: 'Full-stack web', icon: Code },
  { label: 'Custom automation', icon: Bot },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-20 overflow-hidden border-b border-line/50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(37,99,235,0.22),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_72%)]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <Container className="grid items-center gap-14 py-20 sm:py-24 lg:grid-cols-[1.12fr_0.88fr] lg:py-28">
        <div>
          <Badge variant="accent" className="mb-6">
            AI development &amp; sports betting systems
          </Badge>

          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-ice-100 sm:text-5xl lg:text-6xl">
            AI development and{' '}
            <span className="text-electric-400">sports betting systems</span>, built as reliable
            software.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-ice-400 sm:text-lg">
            {profile.summary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#projects" size="lg">
              View concepts
              <ArrowRight aria-hidden="true" size={18} />
            </Button>
            <Button href="#ai" variant="secondary" size="lg">
              AI development
            </Button>
            <Button href="#sports" variant="secondary" size="lg">
              Sports betting
            </Button>
          </div>

          <p className="mt-7 flex items-start gap-2 text-xs leading-5 text-ice-500">
            <ShieldCheck aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-electric-400" />
            Work is explicitly labelled REAL PROJECT or DEMO CONCEPT. No results, revenue, or
            client claims are invented.
          </p>
        </div>

        <aside
          aria-label="Profile snapshot"
          className="relative rounded-2xl border border-line bg-ink-850/80 p-6 shadow-panel backdrop-blur-sm sm:p-7"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-400">
              Profile snapshot
            </h2>
            <Badge variant="neutral">TODO</Badge>
          </div>

          <dl className="mt-6 divide-y divide-line/80">
            <div className="flex items-start justify-between gap-6 py-3 first:pt-0">
              <dt className="text-sm text-ice-500">Name</dt>
              <dd className="max-w-[60%] text-right text-sm font-medium text-ice-200">
                {profile.name}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-6 py-3">
              <dt className="text-sm text-ice-500">Role</dt>
              <dd className="max-w-[60%] text-right text-sm font-medium text-ice-200">
                {profile.role}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-6 py-3">
              <dt className="text-sm text-ice-500">Email</dt>
              <dd className="max-w-[60%] text-right text-sm text-ice-300">
                {profile.email ?? 'TODO: confirmed email'}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-6 py-3">
              <dt className="text-sm text-ice-500">Availability</dt>
              <dd className="max-w-[60%] text-right text-sm text-ice-300">
                {profile.availability ?? 'TODO'}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-6 py-3 last:pb-0">
              <dt className="text-sm text-ice-500">Location</dt>
              <dd className="max-w-[60%] text-right text-sm text-ice-300">
                {profile.location ?? 'TODO'}
              </dd>
            </div>
          </dl>

          <div className="mt-6 border-t border-line/80 pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ice-500">
              Focus areas
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {focusAreas.map((area) => (
                <li
                  key={area.label}
                  className="flex items-center gap-2 rounded-lg border border-line bg-ink-800/60 px-3 py-2 text-xs text-ice-300"
                >
                  <area.icon aria-hidden="true" size={14} className="text-electric-400" />
                  {area.label}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-5 text-xs leading-5 text-ice-500">
            Replace the placeholder profile details in{' '}
            <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-ice-300">
              src/data/profile.ts
            </code>{' '}
            before launch.
          </p>
        </aside>
      </Container>
    </section>
  )
}
