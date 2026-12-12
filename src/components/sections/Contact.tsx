import { Check, ExternalLink, Mail, ShieldCheck } from 'lucide-react'
import { profile } from '@/data/profile'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'

const briefItems = [
  'The goal and the problem you want solved',
  'Scope, constraints, and required integrations',
  'Timeline and any deadlines',
  'Budget range or engagement type',
]

const todoChannels = ['GitHub', 'LinkedIn', 'Upwork']

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(37,99,235,0.14),transparent_70%)]"
      />

      <Container className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Start with the problem, not the pitch"
            description="Share what you are building and what needs to be true for it to work. Clear scope leads to a clearer estimate and a better implementation."
          />

          <div className="mt-8 rounded-2xl border border-line bg-ink-850/70 p-6">
            {profile.email ? (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ice-500">
                  Email
                </p>
                <Button href={`mailto:${profile.email}`} size="lg" className="mt-3">
                  <Mail aria-hidden="true" size={18} />
                  {profile.email}
                </Button>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-line-strong bg-ink-900/50 p-5">
                <div className="flex items-start gap-3">
                  <Mail aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-ice-500" />
                  <div>
                    <p className="text-sm font-medium text-ice-200">
                      TODO: Add a confirmed professional email
                    </p>
                    <p className="mt-1.5 text-xs leading-5 text-ice-500">
                      No email link is rendered until a confirmed address is added to{' '}
                      <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-ice-300">
                        src/data/profile.ts
                      </code>
                      .
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 border-t border-line/80 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ice-500">
                Profiles
              </p>
              {profile.socials.length > 0 ? (
                <ul className="mt-3 space-y-2">
                  {profile.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2 text-sm text-electric-300 underline underline-offset-4 hover:text-electric-200"
                      >
                        {social.label}
                        <ExternalLink aria-hidden="true" size={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="mt-3 space-y-2 text-sm text-ice-500">
                  {todoChannels.map((channel) => (
                    <li key={channel} className="flex items-center gap-2">
                      <ExternalLink aria-hidden="true" size={14} className="text-ice-500" />
                      {channel}: TODO — add a verified URL
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-ice-500">
            <ShieldCheck aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-electric-400" />
            A contact form is intentionally not included. Without a configured backend, a form
            should not pretend to submit or show a fake success message.
          </p>
        </div>

        <aside className="h-fit rounded-2xl border border-line bg-ink-850/70 p-6 shadow-panel sm:p-7">
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-400">
            What to include
          </h3>
          <p className="mt-3 text-sm leading-6 text-ice-400">
            A short brief with these details makes it possible to respond with a useful next step.
          </p>

          <ul className="mt-5 space-y-3">
            {briefItems.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-ice-300">
                <Check aria-hidden="true" size={15} className="mt-0.5 shrink-0 text-electric-400" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-xl border border-line bg-ink-900/60 p-4">
            <p className="text-xs leading-5 text-ice-500">
              Current contact fields are placeholders. Final channels will appear here only after
              the site owner confirms them. Sports data work is treated as analysis and research —
              never as guaranteed profit or prediction accuracy.
            </p>
          </div>
        </aside>
      </Container>
    </section>
  )
}
