import { Check, Code2 } from 'lucide-react'
import { siteStack } from '@/data/skills'
import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-b border-line/50 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Technical stack"
          title="Tools used in this build"
          description="A factual list of the technologies behind this portfolio itself."
        />

        <div className="mt-12 rounded-2xl border border-line bg-ink-850/60 p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-electric-500/25 bg-electric-500/10 text-electric-300">
              <Code2 aria-hidden="true" size={20} />
            </span>
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-ice-100">Portfolio stack</h3>
              <p className="mt-1 text-sm leading-6 text-ice-400">
                React, TypeScript, Vite, Tailwind CSS, and Lucide React.
              </p>
            </div>
          </div>

          <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {siteStack.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-xl border border-line bg-ink-800/60 px-4 py-3 text-sm text-ice-200"
              >
                <Check aria-hidden="true" size={15} className="shrink-0 text-electric-400" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
