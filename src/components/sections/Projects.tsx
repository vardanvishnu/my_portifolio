import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiArrowUpRight, FiGithub, FiExternalLink, FiX } from 'react-icons/fi'
import { projects } from '../../data/projects'
import type { Project, ProjectCategory } from '../../types/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

const filters: ProjectCategory[] = ['All', 'Django', 'Frontend']

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project
  onOpen: (project: Project) => void
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_20px_60px_rgba(0,0,0,0.28)]"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="block w-full text-left"
        aria-label={`View details for ${project.title}`}
      >
        <div className="relative overflow-hidden border-b border-white/[0.07] bg-[#0B0F16]">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={960}
            height={600}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
          />
          <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-canvas/85 px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-300 backdrop-blur">
            {project.category}
          </span>
        </div>
      </button>

      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-bold text-white">{project.title}</h3>
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-primary/40 hover:text-primary"
            aria-label={`Open ${project.title} details`}
          >
            <FiArrowUpRight size={18} />
          </button>
        </div>

        <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-400">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-primary/15 bg-primary/[0.06] px-3 py-1.5 font-mono text-[11px] font-semibold text-cyan-100"
            >
              {technology}
            </li>
          ))}
        </ul>

        <div className="mt-5 border-t border-white/[0.07] pt-5">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
            Key features
          </p>
          <ul className="space-y-1.5 text-sm text-slate-300">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-primary/40 hover:text-primary"
            >
              <FiGithub />
              GitHub
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-dashed border-white/10 px-4 py-2.5 text-sm text-slate-500">
              <FiGithub />
              Repository pending
            </span>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-canvas"
            >
              <FiExternalLink />
              Live Demo
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center rounded-lg border border-dashed border-white/10 px-4 py-2.5 text-sm text-slate-500">
              Live demo pending
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const previousFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        const dialog = document.querySelector('[role="dialog"]')
        const focusable = dialog?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        if (!focusable?.length) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
      previousFocus.current?.focus()
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] grid place-items-center bg-canvas/90 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`project-${project.id}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        className="max-h-[calc(100dvh-32px)] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-surface shadow-2xl"
      >
        <div className="relative">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={960}
            height={600}
            loading="lazy"
            decoding="async"
            className="aspect-[16/8] w-full rounded-t-2xl object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-canvas/90 text-white"
            aria-label="Close project details"
            autoFocus
          >
            <FiX size={20} />
          </button>
        </div>
        <div className="p-6 sm:p-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            {project.category}
          </p>
          <h3 id={`project-${project.id}`} className="mt-2 text-2xl font-bold text-white">
            {project.title}
          </h3>
          <p className="mt-4 leading-7 text-slate-400">{project.description}</p>

          <div className="mt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
              Key features
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {project.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
          </div>

          <p className="mt-6 rounded-lg border border-dashed border-amber-400/20 bg-amber-400/[0.04] px-4 py-3 text-sm text-amber-200/80">
            {project.detailsStatus}
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  return (
    <section id="projects" className="border-t border-white/[0.06] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          title="Projects"
          description="Selected work and learning projects. Missing repository or live details are shown transparently."
        />

        <div className="mb-8 flex flex-wrap gap-2" aria-label="Project filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`min-h-11 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                activeFilter === filter
                  ? 'border-primary/40 bg-primary/10 text-primary'
                  : 'border-white/[0.08] text-slate-400 hover:border-white/20 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
