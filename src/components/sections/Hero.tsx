import { ArrowRight, BarChart3, Bot, BrainCircuit, FileText, ShieldCheck, Workflow } from 'lucide-react'
import { profile } from '@/data/profile'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/layout/Container'

const focusAreas = [
  { label: 'AI automation & integration', icon: Workflow },
  { label: 'AI agent development', icon: Bot },
  { label: 'AI machine learning', icon: BrainCircuit },
  { label: 'Sports betting automation', icon: BarChart3 },
]

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return '?'
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase()
}

export function Hero() {
  const initials = getInitials(profile.name)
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
            AI engineering &amp; sports betting automation
          </Badge>

          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-ice-100 sm:text-5xl lg:text-6xl">
            AI engineering and{' '}
            <span className="text-electric-400">sports betting automation</span>, built as reliable
            systems.
          </h1>

          <div className="mt-6 max-w-xl space-y-3 text-pretty text-base leading-7 text-ice-400 sm:text-lg">
            {profile.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#projects" size="lg">
              View projects
              <ArrowRight aria-hidden="true" size={18} />
            </Button>
            <Button href="#ai" variant="secondary" size="lg">
              AI engineering
            </Button>
            <Button href="#sports" variant="secondary" size="lg">
              Sports betting
            </Button>
            {profile.cvUrl ? (
              <Button href={profile.cvUrl} variant="ghost" size="lg">
                <FileText aria-hidden="true" size={18} />
                Download CV
              </Button>
            ) : (
              <a
                href="#contact"
                className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm text-ice-400 transition-colors hover:bg-white/5 hover:text-ice-100 sm:text-base"
              >
                <FileText aria-hidden="true" size={18} />
                CV available on request
              </a>
            )}
          </div>

          <p className="mt-7 flex items-start gap-2 text-xs leading-5 text-ice-500">
            <ShieldCheck aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-electric-400" />
            Every project is clearly labelled REAL PROJECT or DEMO CONCEPT.
          </p>
        </div>

        <aside
          aria-label="Profile snapshot"
          className="relative rounded-2xl border border-line bg-ink-850/80 p-6 shadow-panel backdrop-blur-sm sm:p-7"
        >
          <div className="flex items-center gap-3">
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={`Portrait of ${profile.name}`}
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 rounded-full object-cover ring-1 ring-line-strong"
              />
            ) : (
              <span
                aria-hidden="true"
                className="grid h-12 w-12 place-items-center rounded-full border border-electric-500/30 bg-electric-500/10 font-mono text-sm font-semibold text-electric-200"
              >
                {initials}
              </span>
            )}
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-400">
              Profile snapshot
            </h2>
          </div>

          <dl className="mt-6 divide-y divide-line/80">
            <div className="flex items-start justify-between gap-6 py-3 first:pt-0">
              <dt className="text-sm text-ice-500">Name</dt>
              <dd className="max-w-[60%] text-right text-sm font-medium text-ice-200">
                {profile.name}
              </dd>
            </div>
            <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
              <dt className="shrink-0 text-sm text-ice-500">Role</dt>
              <dd className="whitespace-nowrap text-right text-xs font-medium text-ice-200 sm:text-sm">
                {profile.role}
              </dd>
            </div>
            {profile.availability ? (
              <div className="flex items-start justify-between gap-6 py-3">
                <dt className="text-sm text-ice-500">Availability</dt>
                <dd className="max-w-[60%] text-right text-sm text-ice-300">
                  {profile.availability}
                </dd>
              </div>
            ) : null}
            {profile.experience ? (
              <div className="flex items-start justify-between gap-6 py-3">
                <dt className="text-sm text-ice-500">Experience</dt>
                <dd className="max-w-[60%] text-right text-sm text-ice-300">
                  {profile.experience}
                </dd>
              </div>
            ) : null}
            {profile.languages.length > 0 ? (
              <div className="flex items-start justify-between gap-6 py-3">
                <dt className="text-sm text-ice-500">Languages</dt>
                <dd className="max-w-[60%] text-right text-sm text-ice-300">
                  {profile.languages.join(', ')}
                </dd>
              </div>
            ) : null}
            {profile.education ? (
              <div className="flex items-start justify-between gap-6 py-3">
                <dt className="text-sm text-ice-500">Education</dt>
                <dd className="max-w-[60%] text-right text-sm text-ice-300">
                  {profile.education}
                </dd>
              </div>
            ) : null}
            {profile.email ? (
              <div className="flex items-start justify-between gap-6 py-3">
                <dt className="text-sm text-ice-500">Email</dt>
                <dd className="max-w-[60%] text-right text-sm text-ice-300">{profile.email}</dd>
              </div>
            ) : null}
            {profile.location ? (
              <div className="flex items-start justify-between gap-6 py-3 last:pb-0">
                <dt className="text-sm text-ice-500">Location</dt>
                <dd className="max-w-[60%] text-right text-sm text-ice-300">
                  {profile.location}
                </dd>
              </div>
            ) : null}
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
        </aside>
      </Container>
    </section>
  )
}
