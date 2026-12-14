import { lazy, Suspense, useMemo, useState } from 'react'
import { Info } from 'lucide-react'
import type { Project, ProjectCategory } from '@/types/portfolio'
import { projectCategoryOptions, projects } from '@/data/projects'
import { cn } from '@/lib/cn'
import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProjectCard } from '@/components/ui/ProjectCard'

const ProjectDetail = lazy(() =>
  import('@/components/ui/ProjectDetail').then((module) => ({ default: module.ProjectDetail })),
)

type FilterValue = ProjectCategory | 'all'

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  )

  return (
    <section id="projects" className="scroll-mt-20 border-b border-line/50 py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Featured projects"
          title="Selected projects, clearly labelled"
          description="The gallery mixes operating projects and demo concepts. Sports work covers prediction engines, betting bots, live odds collection, and match research."
        />

        <div className="mt-8 flex flex-col gap-4">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {projectCategoryOptions.map((option) => {
              const isActive = activeFilter === option.value
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(option.value)}
                  className={cn(
                    'rounded-full border px-3.5 py-2 text-sm transition-colors',
                    isActive
                      ? 'border-electric-500/50 bg-electric-500/15 text-electric-200'
                      : 'border-line bg-ink-800/60 text-ice-400 hover:border-line-strong hover:text-ice-200',
                  )}
                >
                  {option.label}
                </button>
              )
            })}
          </div>

          <p aria-live="polite" className="text-xs text-ice-500">
            Showing {filteredProjects.length} project
            {filteredProjects.length === 1 ? '' : 's'}.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} onSelect={setSelectedProject} />
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-line bg-ink-900/60 p-4 text-xs leading-5 text-ice-500">
          <Info aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-electric-400" />
          <p>
            Real projects are operating systems. Demo concepts illustrate scope and interface
            thinking and do not represent completed client work, delivered products, verified
            results, or live services.
          </p>
        </div>
      </Container>

      {selectedProject ? (
        <Suspense fallback={null}>
          <ProjectDetail
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      ) : null}
    </section>
  )
}
