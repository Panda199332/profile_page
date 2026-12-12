import type { LucideIcon } from 'lucide-react'
import { Activity, ArrowRight, Bot, BrainCircuit, Check, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const capabilities: Array<{
  title: string
  description: string
  icon: LucideIcon
}> = [
  {
    title: 'AI Sports Prediction & Valuebet Engine',
    description:
      'AI-powered sports prediction, probability analysis, valuebet detection, and ROI optimization.',
    icon: BrainCircuit,
  },
  {
    title: 'Automated Betting Bot for Multiple Bookmakers',
    description:
      'Automated betting across multiple bookmakers, with API integrations, odds monitoring, and bet execution.',
    icon: Bot,
  },
  {
    title: 'Live Odds Data Collection System',
    description:
      'Real-time sports odds collection, live data streaming, bookmaker integration, and historical data storage.',
    icon: Activity,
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
  'AI sports prediction and probability analysis',
  'Valuebet detection and ROI optimization',
  'Automated bet execution across multiple bookmakers',
  'Live odds streaming and bookmaker integrations',
  'Historical odds storage and monitoring',
]

const boundaries = [
  'Per-site request logs and audit trails',
  'Stake and exposure limits set explicitly',
  'Approval or opt-in execution modes',
  'Rate-limit handling and failure monitoring',
  'Multi-site odds collection and normalization',
]

export function SportsData() {
  return (
    <section id="sports" className="scroll-mt-20 border-b border-line/50 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Sports betting systems"
          title="Sports betting systems, end to end"
          description="A dedicated area for sports betting systems: AI prediction and valuebet engines, automated multi-bookmaker betting bots, and live odds data collection. Focused on software, analysis, and automation."
        />

        <ul className="mt-12 grid gap-4 lg:grid-cols-3">
          {capabilities.map((capability, index) => (
            <li
              key={capability.title}
              className="relative rounded-2xl border border-line bg-ink-850/60 p-6 transition-colors hover:border-electric-500/40 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute right-6 top-6 font-mono text-xs text-ice-500"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-lg border border-electric-500/25 bg-electric-500/10 text-electric-300">
                <capability.icon aria-hidden="true" size={18} />
              </span>
              <h3 className="mt-4 pr-8 text-base font-semibold text-ice-100">
                {capability.title}
              </h3>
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
              A five-step process for scoping sports betting systems.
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

          <div className="rounded-2xl border border-line bg-ink-850/60 p-6 sm:p-7">
            <div className="flex items-start gap-3">
              <ShieldCheck
                aria-hidden="true"
                size={18}
                className="mt-0.5 shrink-0 text-electric-300"
              />
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-400">
                  Operational controls
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {boundaries.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-ice-300">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-electric-400"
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
            The project gallery includes prediction, automation, and live-data concepts, each
            clearly labelled <span className="font-medium text-amber-200">DEMO CONCEPT</span>.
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
