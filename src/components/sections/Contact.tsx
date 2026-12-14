import { useState } from 'react'
import { Check, Copy, ExternalLink, Mail } from 'lucide-react'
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

export function Contact() {
  const email = profile.email
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    if (!email) return
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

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
            {email ? (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ice-500">
                  Email
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Button href={`mailto:${email}`} size="lg">
                    <Mail aria-hidden="true" size={18} />
                    {email}
                  </Button>
                  <Button variant="secondary" size="lg" onClick={handleCopyEmail}>
                    {copied ? (
                      <Check aria-hidden="true" size={18} />
                    ) : (
                      <Copy aria-hidden="true" size={18} />
                    )}
                    {copied ? 'Copied' : 'Copy email'}
                  </Button>
                  <span aria-live="polite" className="sr-only">
                    {copied ? 'Email address copied to clipboard' : ''}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3">
                <Mail aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-electric-400" />
                <div>
                  <p className="text-sm font-medium text-ice-200">Email</p>
                  <p className="mt-1.5 text-xs leading-5 text-ice-500">
                    Direct contact details are being finalized.
                  </p>
                </div>
              </div>
            )}

            {profile.socials.length > 0 ? (
              <div className="mt-6 border-t border-line/80 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ice-500">
                  Profiles
                </p>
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
              </div>
            ) : null}
          </div>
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
              Sports betting work is approached through prediction, valuebet analysis, automated
              betting, live odds data, and research.
            </p>
          </div>
        </aside>
      </Container>
    </section>
  )
}
