import type { LucideIcon } from 'lucide-react'
import { ArrowRight, Bot, BrainCircuit, Check, Plug, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const capabilities: Array<{
  title: string
  description: string
  icon: LucideIcon
}> = [
  {
    title: 'Automated betting systems',
    description:
      'Surebet / valuebet scanners and tipster bot concepts that compare odds across multiple betting sites, apply explicit stake rules, and use configurable approval or opt-in auto-execution modes. Value and outcomes are never guaranteed.',
    icon: Bot,
  },
  {
    title: 'Betting API services',
    description:
      'Live odds and placement API integration where official access and platform terms allow, including Bet365 endpoints where authorized. Permission boundaries, rate limits, and audit logging are part of the design.',
    icon: Plug,
  },
  {
    title: 'AI prediction & odds comparison',
    description:
      'AI-assisted match research and odds comparison for analysis, with probabilistic reporting and visible limits. No accuracy, profit, or outcome guarantees.',
    icon: BrainCircuit,
  },
]

const workflow = [
  { title: 'Collect', description: 'Capture pre-match and live odds snapshots.' },
  { title: 'Normalize', description: 'Unify teams, markets, prices, and timestamps.' },
  { title: 'Compare / model', description: 'Review discrepancies and probabilistic research.' },
  { title: 'Automate / review', description: 'Route actions to explicit human approval.' },
  { title: 'Log / monitor', description: 'Keep an audit trail and monitor failures.' },
]

const researchFocus = [
  'Surebet / valuebet price-discrepancy review across multiple sportsbooks',
  'Tipster signal ingestion and bot automation across betting sites',
  'Sportsbook live data and placement API integration',
  'AI match research and calibration reporting',
  'Odds comparison and line-movement monitoring',
]

const boundaries = [
  'No profit, win-rate, or prediction accuracy guarantees',
  'Surebet/valuebet signals are not guaranteed profit; fees and execution risk apply',
  'No unauthorized API access or platform-control bypassing',
  'No betting tips presented as verified advice; jurisdiction rules apply',
  'Independent work, not affiliated with or endorsed by any sportsbook',
]

export function SportsData() {
  return (
    <section id="sports" className="scroll-mt-20 border-b border-line/50 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Sports betting systems"
          title="Sports betting systems, with explicit risk boundaries"
          description="A dedicated area for sports betting systems: automated scanner and tipster workflows, sportsbook API integration, AI match research, and odds comparison. The focus is software, analysis, and reviewable automation — not guaranteed outcomes."
        />

        <ul className="mt-12 grid gap-4 lg:grid-cols-3">
          {capabilities.map((capability) => (
            <li
              key={capability.title}
              className="rounded-2xl border border-line bg-ink-850/60 p-6 transition-colors hover:border-electric-500/40 sm:p-7"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg border border-electric-500/25 bg-electric-500/10 text-electric-300">
                <capability.icon aria-hidden="true" size={18} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-ice-100">{capability.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ice-400">{capability.description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-2xl border border-line bg-ink-900/60 p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ice-500">
                Systems workflow
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-ice-100">
                From raw odds to a reviewable, logged action
              </h3>
            </div>
            <p className="max-w-md text-xs leading-5 text-ice-500">
              A process outline, not a claim of delivered client systems or verified performance.
            </p>
          </div>

          <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map((step, index) => (
              <li key={step.title} className="relative">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-electric-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-line-strong" />
                </div>
                <h4 className="mt-3 text-sm font-medium text-ice-100">{step.title}</h4>
                <p className="mt-1.5 text-xs leading-5 text-ice-500">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-ink-850/60 p-6 sm:p-7">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-400">
              Research focus
            </h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {researchFocus.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-ice-300">
                  <Check
                    aria-hidden="true"
                    size={15}
                    className="mt-0.5 shrink-0 text-electric-400"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-400/25 bg-amber-400/5 p-6 sm:p-7">
            <div className="flex items-start gap-3">
              <ShieldCheck
                aria-hidden="true"
                size={18}
                className="mt-0.5 shrink-0 text-amber-300"
              />
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-200">
                  Clear boundaries
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {boundaries.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-amber-100/80">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-300"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-line bg-ink-850/50 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-ice-400">
            The project gallery includes scanner, API, and odds-analysis concepts, each clearly
            labelled <span className="font-medium text-amber-200">DEMO CONCEPT</span> until real
            project evidence is approved.
          </p>
          <Button href="#projects">
            View betting systems concepts
            <ArrowRight aria-hidden="true" size={16} />
          </Button>
        </div>
      </Container>
    </section>
  )
}
