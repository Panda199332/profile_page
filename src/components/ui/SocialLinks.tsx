import { ExternalLink, Globe } from 'lucide-react'
import type { SocialLink } from '@/types/portfolio'
import { cn } from '@/lib/cn'

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  )
}

function LinkedInIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.64h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.36c0-1.28-.02-2.93-1.78-2.93-1.79 0-2.06 1.4-2.06 2.84V21H9V9Z" />
    </svg>
  )
}

interface SocialLinksProps {
  socials: SocialLink[]
  variant?: 'icons' | 'list'
  className?: string
  ariaLabel?: string
}

export function SocialLinks({
  socials,
  variant = 'icons',
  className,
  ariaLabel = 'Social profiles',
}: SocialLinksProps) {
  const visibleSocials = socials.filter((social) => social.url.trim().length > 0)
  if (visibleSocials.length === 0) return null

  const iconSize = variant === 'icons' ? 17 : 16

  return (
    <ul
      aria-label={ariaLabel}
      className={cn(
        variant === 'icons' ? 'flex items-center gap-1' : 'flex flex-col gap-2',
        className,
      )}
    >
      {visibleSocials.map((social) => {
        const isExternal = /^https?:\/\//.test(social.url)
        const icon =
          social.icon === 'github' ? (
            <GitHubIcon size={iconSize} />
          ) : social.icon === 'linkedin' ? (
            <LinkedInIcon size={iconSize} />
          ) : social.icon === 'website' ? (
            <Globe aria-hidden="true" size={iconSize} className="shrink-0" />
          ) : (
            <ExternalLink aria-hidden="true" size={iconSize} className="shrink-0" />
          )

        return (
          <li key={social.url}>
            <a
              href={social.url}
              {...(isExternal ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              aria-label={variant === 'icons' ? social.label : undefined}
              className={cn(
                'inline-flex items-center rounded-lg transition-colors',
                variant === 'icons'
                  ? 'h-9 w-9 justify-center text-ice-400 hover:bg-white/5 hover:text-ice-100'
                  : 'gap-2 px-1 py-1 text-sm text-ice-400 hover:text-ice-100',
              )}
            >
              {icon}
              {variant === 'list' ? <span>{social.label}</span> : null}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
