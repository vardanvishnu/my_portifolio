import { motion, useReducedMotion } from 'framer-motion'
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi'
import { educationItems, experienceItems } from '../../data/career'
import type { EducationItem, ExperienceItem } from '../../types/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

function ExperienceCard({
  item,
  index,
}: {
  item: ExperienceItem
  index: number
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.08 }}
      className="relative pl-8 sm:pl-12"
    >
      <span
        className="absolute left-0 top-1 h-4 w-4 rounded-full border-4 border-canvas bg-primary shadow-[0_0_18px_rgba(103,232,249,0.45)]"
        aria-hidden="true"
      />
      <div className="rounded-2xl border border-white/[0.08] bg-surface p-6 transition-all duration-300 hover:border-primary/25 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
              Current role
            </p>
            <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
              {item.role}
            </h3>
          </div>
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-primary/15 bg-primary/[0.07] text-primary">
            <FiBriefcase size={20} />
          </div>
        </div>

        {(item.company || item.location || item.duration) && (
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
            {item.company && (
              <span className="inline-flex items-center gap-2">
                <FiBriefcase size={15} />
                {item.company}
              </span>
            )}
            {item.location && (
              <span className="inline-flex items-center gap-2">
                <FiMapPin size={15} />
                {item.location}
              </span>
            )}
            {item.duration && (
              <span className="inline-flex items-center gap-2">
                <FiCalendar size={15} />
                {item.duration}
              </span>
            )}
          </div>
        )}

        <p className="mt-5 leading-7 text-slate-400">{item.summary}</p>

        {item.responsibilities.length > 0 && (
          <div className="mt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
              Responsibilities
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {item.responsibilities.map((responsibility) => (
                <li key={responsibility}>• {responsibility}</li>
              ))}
            </ul>
          </div>
        )}

        {item.achievements.length > 0 && (
          <div className="mt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
              Achievements
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {item.achievements.map((achievement) => (
                <li key={achievement}>• {achievement}</li>
              ))}
            </ul>
          </div>
        )}

        {!item.company && !item.location && !item.duration &&
          item.responsibilities.length === 0 &&
          item.achievements.length === 0 && (
            <p className="mt-5 rounded-lg border border-dashed border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-slate-500">
              Company, duration, location, responsibilities and achievements are pending
              verification.
            </p>
          )}
      </div>
    </motion.article>
  )
}

function EducationCard({
  item,
  index,
}: {
  item: EducationItem
  index: number
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.08 }}
      className="relative pl-8 sm:pl-12"
    >
      <span
        className="absolute left-0 top-1 h-4 w-4 rounded-full border-4 border-canvas bg-secondary"
        aria-hidden="true"
      />
      <div className="rounded-2xl border border-white/[0.08] bg-surface p-6 transition-all duration-300 hover:border-secondary/25 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-secondary">
              Education
            </p>
            <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
              {item.degree} · {item.field}
            </h3>
            {item.institution ? (
              <p className="mt-2 text-slate-400">{item.institution}</p>
            ) : (
              <p className="mt-2 text-sm text-slate-500">Institution pending verification</p>
            )}
          </div>
          <div className="shrink-0 rounded-xl border border-secondary/15 bg-secondary/[0.07] px-4 py-3 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
              Graduation
            </p>
            <p className="mt-1 text-lg font-bold text-white">{item.graduationYear}</p>
          </div>
        </div>

        {item.coursework.length > 0 ? (
          <div className="mt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
              Relevant coursework
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {item.coursework.map((course) => (
                <li
                  key={course}
                  className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-sm text-slate-300"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="mt-5 text-sm text-slate-500">
            Relevant coursework pending verification.
          </p>
        )}
      </div>
    </motion.article>
  )
}

export function Experience() {
  return (
    <section id="experience" className="bg-[#0D1117] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          title="Experience & Education"
          description="Professional and academic information shown only from verified details."
        />

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-10">
          <div>
            <h2 className="mb-8 text-2xl font-bold text-white">Experience</h2>
            <div className="relative space-y-6 before:absolute before:left-[7px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-white/10">
              {experienceItems.map((item, index) => (
                <ExperienceCard key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-8 text-2xl font-bold text-white">Education</h2>
            <div className="relative space-y-6 before:absolute before:left-[7px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-white/10">
              {educationItems.map((item, index) => (
                <EducationCard key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
