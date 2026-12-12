import type { LucideIcon } from 'lucide-react'
import { ArrowRight, BrainCircuit, Check, Plug, ShieldCheck, Workflow } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const capabilities: Array<{
  title: string
  description: string
  icon: LucideIcon
}> = [
  {
    title: 'AI applications',
    description:
      'Assistants, internal tools, and document Q&A interfaces designed around a specific workflow.',
    icon: BrainCircuit,
  },
  {
    title: 'Workflow automation',
    description:
      'Multi-step automations with explicit inputs, review points, and logging instead of hidden actions.',
    icon: Workflow,
  },
  {
    title: 'Model & API integration',
    description:
      'Model APIs, retrieval, and tool calls integrated with retries, fallbacks, and cost awareness.',
    icon: Plug,
  },
  {
    title: 'Evaluation & guardrails',
    description:
      'Prompt evaluation, source citations, and failure handling so limits stay visible to the user.',
    icon: ShieldCheck,
  },
]

const workflow = [
  { title: 'Define', description: 'Clarify the task, inputs, and acceptable failure modes.' },
  { title: 'Prototype', description: 'Build the smallest useful interaction first.' },
  { title: 'Evaluate', description: 'Test outputs against concrete examples and criteria.' },
  { title: 'Integrate', description: 'Connect APIs, data, and review steps.' },
  { title: 'Monitor', description: 'Track errors, costs, and changes after release.' },
]

const applicationAreas = [
  'AI assistants and internal tools',
  'Document Q&A with source citations',
  'Multi-step workflow automation',
  'Model, retrieval, and tool API integration',
  'Evaluation harnesses and fallback paths',
]

const boundaries = [
  'No claims of model accuracy or autonomous correctness',
  'Human review required for sensitive or irreversible actions',
  'No client data used or published without permission',
  'API cost, rate limits, and failure modes made explicit',
]

export function AIDevelopment() {
  return (
    <section id="ai" className="scroll-mt-20 border-b border-line/50 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="AI development"
          title="AI applications with guardrails, not hype"
          description="A dedicated area for AI development: assistants, automation, model integration, and evaluation. The focus is useful software with visible limits, review steps, and explicit failure handling."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability) => (
            <li
              key={capability.title}
              className="rounded-2xl border border-line bg-ink-850/60 p-6 transition-colors hover:border-electric-500/40"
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
                Delivery workflow
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-ice-100">
                From a defined task to a monitored integration
              </h3>
            </div>
            <p className="max-w-md text-xs leading-5 text-ice-500">
              A process outline, not a claim of delivered client systems or verified model
              performance.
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
              Application areas
            </h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {applicationAreas.map((item) => (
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
                  Clear boundaries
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
            The project gallery includes an AI support workflow concept, labelled{' '}
            <span className="font-medium text-amber-200">DEMO CONCEPT</span> until real project
            evidence is approved.
          </p>
          <Button href="#projects">
            View AI concepts
            <ArrowRight aria-hidden="true" size={16} />
          </Button>
        </div>
      </Container>
    </section>
  )
}
