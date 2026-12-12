import type { LucideIcon } from 'lucide-react'
import { BarChart3, BrainCircuit, Code2, Database, ShieldCheck } from 'lucide-react'
import { siteStack, skillGroups } from '@/data/skills'
import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const groupIcons: LucideIcon[] = [Code2, Database, BrainCircuit, BarChart3]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-b border-line/50 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Skills & tools"
          title="Only confirmed technologies belong here"
          description="This section is intentionally left as a placeholder. Skills will be listed only after each technology is confirmed as genuinely usable — no proficiency percentages and no invented years of experience."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => {
            const Icon = groupIcons[index % groupIcons.length]
            return (
              <article
                key={group.title}
                className="rounded-2xl border border-line bg-ink-850/60 p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg border border-line-strong bg-ink-800 text-electric-300">
                  <Icon aria-hidden="true" size={18} />
                </span>
                <h3 className="mt-4 text-base font-semibold text-ice-100">{group.title}</h3>
                <p className="mt-1.5 text-xs leading-5 text-ice-500">{group.description}</p>

                <div className="mt-5">
                  {group.items.length > 0 ? (
                    <ul className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-md border border-line bg-white/5 px-2 py-1 text-xs text-ice-300"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="inline-flex rounded-md border border-dashed border-line-strong px-2.5 py-1.5 text-xs text-ice-500">
                      TODO: Add confirmed skills
                    </span>
                  )}
                </div>

                {group.isPlaceholder ? (
                  <p className="mt-4 text-[11px] leading-5 text-ice-500">
                    Placeholder — replace with verified technologies only.
                  </p>
                ) : null}
              </article>
            )
          })}
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-line bg-ink-900/60 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldCheck aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-electric-400" />
            <div>
              <p className="text-sm font-medium text-ice-100">This site is built with</p>
              <p className="mt-1 text-xs leading-5 text-ice-500">
                A factual note about this portfolio&rsquo;s own stack — not a claim about client
                work.
              </p>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2">
            {siteStack.map((item) => (
              <li
                key={item}
                className="rounded-md border border-line bg-white/5 px-2.5 py-1 text-xs text-ice-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
