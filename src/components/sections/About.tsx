import { motion } from 'framer-motion'
import { FiBookOpen, FiCode, FiTarget } from 'react-icons/fi'
import { SectionHeading } from '../ui/SectionHeading'

const highlights = [
  {
    icon: FiBookOpen,
    label: 'Education',
    value: 'B.Tech CSE · 2028',
  },
  {
    icon: FiCode,
    label: 'Development',
    value: 'Python, Django & Web',
  },
  {
    icon: FiTarget,
    label: 'Career goal',
    value: 'Full-stack engineering',
  },
]

export function About() {
  return (
    <section id="about" className="border-t border-white/[0.06] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          title="About"
          description="A student-led development journey focused on learning, building and improving."
        />

        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <h2 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              Building practical software, one concept at a time.
            </h2>
            <div className="mt-7 space-y-5 text-base leading-8 text-slate-400">
              <p>
                I am Yaddalapalli Vishnu Vardhan, a Computer Science and Engineering
                student pursuing a B.Tech with an expected graduation in 2028. My
                development journey started with HTML, CSS and JavaScript and has grown
                toward Python, Django and responsive full-stack applications.
              </p>
              <p>
                I enjoy understanding how an application works from interface to
                backend and database. I am especially interested in AI-powered
                experiences, REST APIs, system design and making software that solves
                practical problems.
              </p>
              <p>
                I also serve as a Software Facilitator. My verified experience and
                achievements will be presented only after company, duration,
                responsibilities and other role details are confirmed.
              </p>
              <p>
                My immediate career goal is to grow into a reliable full-stack
                engineer, contribute to real products and progressively strengthen my
                ability to design maintainable systems.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1"
          >
            {highlights.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="group rounded-2xl border border-white/[0.08] bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/25"
              >
                <div className="flex items-center gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-primary/15 bg-primary/[0.07] text-primary">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">
                      {label}
                    </p>
                    <p className="mt-1 font-semibold text-slate-200">{value}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
