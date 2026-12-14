import { useEffect, useRef } from 'react'
import { Check, Target, X } from 'lucide-react'
import type { Project } from '@/types/portfolio'
import { projectCategoryLabels } from '@/data/projects'
import { Badge } from '@/components/ui/Badge'

interface ProjectDetailProps {
  project: Project | null
  onClose: () => void
}

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project) {
      if (!dialog.open) {
        triggerRef.current =
          document.activeElement instanceof HTMLElement ? document.activeElement : null
        dialog.showModal()
      }
    } else {
      if (dialog.open) dialog.close()
      triggerRef.current?.focus()
      triggerRef.current = null
    }
  }, [project])

  useEffect(() => {
    if (!project) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [project])

  const isDemo = project?.type === 'demo'

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={project ? 'project-detail-title' : undefined}
      onClose={onClose}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(calc(100vw-2rem),56rem)] overflow-y-auto rounded-2xl border border-line-strong bg-ink-850 p-0 text-ice-300 shadow-2xl"
    >
      {project ? (
        <div>
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-ink-850/95 p-5 backdrop-blur">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={isDemo ? 'demo' : 'real'}>
                {isDemo ? 'Demo concept' : 'Real project'}
              </Badge>
              {project.categories.map((category) => (
                <Badge key={category} variant="neutral">
                  {projectCategoryLabels[category]}
                </Badge>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line-strong bg-ink-800/80 text-ice-300 transition-colors hover:border-electric-400/60 hover:text-white"
            >
              <X aria-hidden="true" size={18} />
            </button>
          </div>

          <div className="p-5 sm:p-7">
            <h2
              id="project-detail-title"
              className="text-2xl font-semibold tracking-tight text-ice-100 sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-3 text-pretty text-base leading-7 text-ice-400">{project.summary}</p>

            <p className="mt-4 flex items-start gap-2 rounded-xl border border-line bg-ink-900/60 p-3 text-sm leading-6 text-ice-300">
              <Target aria-hidden="true" size={16} className="mt-1 shrink-0 text-electric-400" />
              <span>{project.impact}</span>
            </p>

            <div className="mt-6 overflow-hidden rounded-xl border border-line bg-ink-900">
              <img
                src={project.coverImage}
                alt={project.coverAlt}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <section>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-300">
                  Problem
                </h3>
                <p className="mt-2 text-sm leading-6 text-ice-400">{project.problem}</p>
              </section>
              <section>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-300">
                  Solution
                </h3>
                <p className="mt-2 text-sm leading-6 text-ice-400">{project.solution}</p>
              </section>
            </div>

            <section className="mt-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-300">
                Key features
              </h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-ice-300">
                    <Check
                      aria-hidden="true"
                      size={15}
                      className="mt-0.5 shrink-0 text-electric-400"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <section>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-300">
                  Tech stack
                </h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-line bg-white/5 px-2 py-1 text-xs text-ice-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-300">
                  Role
                </h3>
                <p className="mt-2 text-sm leading-6 text-ice-400">{project.role}</p>
              </section>
            </div>

            <section className="mt-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-electric-300">
                Links
              </h3>
              {project.links.length > 0 ? (
                <ul className="mt-2 space-y-2">
                  {project.links.map((link) => (
                    <li key={`${link.label}-${link.url}`}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-sm text-electric-300 underline underline-offset-4 hover:text-electric-200"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-ice-500">
                  {project.type === 'real'
                    ? 'No public link is available for this project.'
                    : 'No repository or live demo is published for this concept.'}
                </p>
              )}
            </section>

            {project.disclaimer ? (
              <p className="mt-7 rounded-xl border border-amber-400/25 bg-amber-400/5 p-4 text-xs leading-5 text-amber-200/90">
                {project.disclaimer}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
