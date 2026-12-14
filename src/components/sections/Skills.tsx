import type { LucideIcon } from 'lucide-react'
import { BrainCircuit, Check, Code2, LineChart, Server } from 'lucide-react'
import { coreCompetencies, portfolioStack, technologyGroups } from '@/data/skills'
import type { SkillIcon } from '@/types/portfolio'
import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const skillIcons: Record<SkillIcon, LucideIcon> = {
  ai: BrainCircuit,
  sports: LineChart,
  backend: Server,
  web: Code2,
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-b border-line/50 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Skills & technologies"
          title="Core competencies and tools"
          description="The areas I work in and the technologies behind them, kept separate from the stack used to build this portfolio."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {coreCompetencies.map((category) => {
            const Icon = skillIcons[category.icon]
            return (
              <article
                key={category.title}
                className="rounded-2xl border border-line bg-ink-850/60 p-6 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-electric-500/25 bg-electric-500/10 text-electric-300">
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-ice-100">
                    {category.title}
                  </h3>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {category.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2 text-sm text-ice-300">
                      <Check
                        aria-hidden="true"
                        size={15}
                        className="mt-0.5 shrink-0 text-electric-400"
                      />
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-line bg-ink-850/60 p-6 sm:p-8">
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-400">
            Technologies
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ice-400">
            Concrete tools and patterns used across the projects and services described above.
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {technologyGroups.map((group) => (
              <div key={group.label}>
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ice-500">
                  {group.label}
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-line bg-ink-800/60 px-3 py-1.5 text-sm text-ice-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-line/70 pt-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ice-500">
              Also used in this portfolio
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {portfolioStack.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-line bg-white/5 px-2.5 py-1 text-xs text-ice-400"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
