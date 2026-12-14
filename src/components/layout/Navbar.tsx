import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '@/data/profile'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/lib/cn'
import { Button } from '@/components/ui/Button'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { Container } from '@/components/layout/Container'

const navLinks = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'AI', href: '#ai', id: 'ai' },
  { label: 'Sports', href: '#sports', id: 'sports' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
] as const

const sectionIds = navLinks.map((link) => link.id)

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeSection = useActiveSection(sectionIds)

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ink-950/85 backdrop-blur-xl">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <a
            href="#home"
            className="group flex items-center gap-3 rounded-lg focus-visible:outline-2"
            aria-label={`${profile.name} — home`}
          >
            <span
              aria-hidden="true"
              className="grid h-9 w-9 place-items-center rounded-lg border border-electric-500/30 bg-electric-500/10 font-mono text-xs font-semibold text-electric-300 transition-colors group-hover:border-electric-400/60"
            >
              {'</>'}
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-tight text-ice-100">
                {profile.name}
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-ice-500">
                Developer portfolio
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'rounded-full px-3.5 py-2 text-sm transition-colors',
                    isActive
                      ? 'bg-white/5 text-white'
                      : 'text-ice-400 hover:bg-white/5 hover:text-ice-100',
                  )}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden lg:block">
              <SocialLinks socials={profile.socials} />
            </div>
            <div className="hidden lg:block">
              <Button href="#contact">Contact</Button>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="grid h-10 w-10 place-items-center rounded-lg border border-line-strong bg-ink-800/70 text-ice-200 transition-colors hover:border-electric-400/60 hover:text-white lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          className={cn('lg:hidden', menuOpen ? 'block pb-5' : 'hidden')}
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1 border-t border-line/70 pt-4">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'rounded-lg px-3 py-2.5 text-sm transition-colors',
                    isActive
                      ? 'bg-white/5 text-white'
                      : 'text-ice-300 hover:bg-white/5 hover:text-white',
                  )}
                >
                  {link.label}
                </a>
              )
            })}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-lg px-3 py-2.5 text-sm font-medium text-electric-300 hover:bg-electric-500/10"
            >
              Contact
            </a>
            <SocialLinks
              socials={profile.socials}
              variant="list"
              className="mt-3 border-t border-line/70 pt-3"
            />
          </nav>
        </div>
      </Container>
    </header>
  )
}
