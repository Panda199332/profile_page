import type { LucideIcon } from 'lucide-react'
import { ArrowRight, BrainCircuit, Bot, Check, Code2, LineChart } from 'lucide-react'
import { services } from '@/data/services'
import type { ServiceIcon } from '@/types/portfolio'
import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  code: Code2,
  ai: BrainCircuit,
  chart: LineChart,
  bot: Bot,
}

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 border-b border-line/50 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Focused areas of work"
          description="Four service areas, each scoped around practical implementation, clear boundaries, and maintainable delivery."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon]
            return (
              <li
                key={service.title}
                className="group relative rounded-2xl border border-line bg-ink-850/60 p-6 transition-colors hover:border-electric-500/40 hover:bg-ink-800/70 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-6 top-6 font-mono text-xs text-ice-500"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="grid h-11 w-11 place-items-center rounded-xl border border-electric-500/25 bg-electric-500/10 text-electric-300 transition-colors group-hover:border-electric-400/50">
                  <Icon aria-hidden="true" size={20} />
                </span>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-ice-100">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ice-400">{service.description}</p>

                <ul className="mt-5 space-y-2">
                  {service.capabilities.map((capability) => (
                    <li key={capability} className="flex items-start gap-2 text-sm text-ice-300">
                      <Check
                        aria-hidden="true"
                        size={15}
                        className="mt-0.5 shrink-0 text-electric-400"
                      />
                      {capability}
                    </li>
                  ))}
                </ul>

                {service.href ? (
                  <a
                    href={service.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-electric-300 transition-colors hover:text-electric-200"
                  >
                    Explore {service.title}
                    <ArrowRight aria-hidden="true" size={15} />
                  </a>
                ) : null}
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
