import { ArrowUpRight, ExternalLink, Target } from 'lucide-react'
import type { Project } from '@/types/portfolio'
import { projectCategoryLabels } from '@/data/projects'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

interface ProjectCardProps {
  project: Project
  onSelect: (project: Project) => void
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const isDemo = project.type === 'demo'
  const visibleTech = project.techStack.slice(0, 3)
  const hiddenTechCount = project.techStack.length - visibleTech.length

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-ink-850/60 transition-colors hover:border-electric-500/40 focus-within:border-electric-500/50 focus-within:bg-ink-800/70">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-ink-900">
        <img
          src={project.coverImage}
          alt={project.coverAlt}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <Badge variant={isDemo ? 'demo' : 'real'}>
            {isDemo ? 'Demo concept' : 'Real project'}
          </Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ice-500">
          {project.categories.map((category) => projectCategoryLabels[category]).join(' · ')}
        </p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight text-ice-100">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-ice-400">{project.summary}</p>

        <p className="mt-4 flex items-start gap-2 rounded-lg border border-line bg-ink-900/50 px-3 py-2 text-xs leading-5 text-ice-300">
          <Target aria-hidden="true" size={14} className="mt-0.5 shrink-0 text-electric-400" />
          <span>{project.impact}</span>
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line bg-white/5 px-2 py-1 text-[11px] text-ice-400"
            >
              {tech}
            </li>
          ))}
          {hiddenTechCount > 0 ? (
            <li className="rounded-md border border-line bg-transparent px-2 py-1 text-[11px] text-ice-500">
              +{hiddenTechCount} more
            </li>
          ) : null}
        </ul>

        {project.links.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
            {project.links.map((link) => (
              <li key={`${link.label}-${link.url}`}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 text-xs font-medium text-electric-300 transition-colors hover:text-electric-200"
                >
                  {link.label}
                  <ExternalLink aria-hidden="true" size={12} />
                </a>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-5 flex-1 pt-1">
          <Button
            variant="secondary"
            onClick={() => onSelect(project)}
            aria-label={`View details for ${project.title}`}
          >
            View details
            <ArrowUpRight aria-hidden="true" size={16} />
          </Button>
        </div>
      </div>
    </article>
  )
}
