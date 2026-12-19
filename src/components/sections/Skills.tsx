import { motion, useReducedMotion } from 'framer-motion'
import {
  FiDatabase,
  FiGitBranch,
  FiLayers,
  FiMonitor,
  FiServer,
} from 'react-icons/fi'
import { skillCategories } from '../../data/portfolio'
import type { SkillCategory } from '../../types/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

const categoryIcons = {
  frontend: FiMonitor,
  backend: FiServer,
  database: FiDatabase,
  tools: FiGitBranch,
} as const

function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const reduceMotion = useReducedMotion()
  const Icon = categoryIcons[category.icon]

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.08 }}
      className="group h-full rounded-2xl border border-white/[0.08] bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:bg-surfaceHover"
    >
      <div className="flex items-start justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-xl border border-primary/15 bg-primary/[0.07] text-primary transition-colors group-hover:border-primary/30 group-hover:bg-primary/10">
          <Icon size={22} />
        </div>
        <FiLayers className="text-slate-700" size={18} aria-hidden="true" />
      </div>

      <h3 className="mt-6 text-xl font-bold text-white">{category.title}</h3>
      <p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">
        {category.description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
        {category.skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-1.5 font-mono text-xs font-medium text-slate-300"
          >
            {skill}
          </li>
        ))}
      </ul>
    </motion.article>
  )
}

export function Skills() {
  return (
    <section id="skills" className="bg-[#0D1117] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          title="Skills"
          description="A practical technology stack for building web applications and learning full-stack engineering."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
