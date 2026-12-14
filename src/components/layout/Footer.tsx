import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'
import { Container } from '@/components/layout/Container'

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'AI Engineering', href: '#ai' },
  { label: 'Sports Betting Systems', href: '#sports' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const currentYear = new Date().getFullYear()

export function Footer() {
  const hasSocials = profile.socials.length > 0

  return (
    <footer className="border-t border-line/70 bg-ink-900/60">
      <Container className="py-14">
        <div
          className={cn(
            'grid gap-10',
            hasSocials ? 'md:grid-cols-[1.4fr_0.8fr_0.8fr]' : 'md:grid-cols-[1.6fr_0.9fr]',
          )}
        >
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="grid h-9 w-9 place-items-center rounded-lg border border-electric-500/30 bg-electric-500/10 font-mono text-xs font-semibold text-electric-300"
              >
                {'</>'}
              </span>
              <span className="text-sm font-semibold text-ice-100">{profile.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-ice-400">
              AI automation and integration, AI agent development, machine learning, and sports
              betting automation — prediction and valuebet engines, automated bookmaker bots, and
              live odds data pipelines, with clear interfaces and maintainable code.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-ice-500">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ice-400 transition-colors hover:text-ice-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {hasSocials ? (
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-ice-500">
                Connect
              </h2>
              <ul className="mt-4 space-y-2.5">
                {profile.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-sm text-ice-400 transition-colors hover:text-ice-100"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line/70 pt-6 text-xs text-ice-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {profile.name}. All rights reserved.
          </p>
          <p>Built with React, TypeScript, Vite, and Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  )
}
