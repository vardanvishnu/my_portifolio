import { motion } from 'framer-motion'
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import profileImage from '../../assets/profile.webp'
import { profile } from '../../data/portfolio'

const entrance = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[760px] items-center overflow-hidden pt-[72px]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:48px_48px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:py-24">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.09, delayChildren: 0.12 }}
        >
          <motion.div
            variants={entrance}
            transition={{ duration: 0.55 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-success/20 bg-success/8 px-3 py-2 font-mono text-xs font-semibold text-success"
          >
            <span className="h-2 w-2 rounded-full bg-success shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
            {profile.status}
          </motion.div>

          <motion.p
            variants={entrance}
            transition={{ duration: 0.55 }}
            className="mb-4 font-mono text-sm font-semibold uppercase tracking-[0.18em] text-primary"
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            variants={entrance}
            transition={{ duration: 0.55 }}
            className="max-w-3xl text-[42px] font-extrabold leading-[1.06] tracking-[-0.04em] text-white sm:text-[56px] lg:text-[68px]"
          >
            {profile.name}
          </motion.h1>

          <motion.h2
            variants={entrance}
            transition={{ duration: 0.55 }}
            className="mt-5 text-2xl font-bold text-slate-300 sm:text-3xl"
          >
            <span className="text-secondary">Python</span> Full-Stack Developer
          </motion.h2>

          <motion.p
            variants={entrance}
            transition={{ duration: 0.55 }}
            className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg"
          >
            {profile.description}
          </motion.p>

          <motion.div
            variants={entrance}
            transition={{ duration: 0.55 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#projects"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-bold text-canvas transition-transform hover:-translate-y-0.5"
            >
              View Projects
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-6 py-3.5 font-bold text-slate-100 transition-all hover:border-primary/40 hover:bg-primary/[0.06]"
            >
              <FiDownload />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            variants={entrance}
            transition={{ duration: 0.55 }}
            className="mt-9 flex items-center gap-3"
            aria-label="Professional profiles"
          >
            {[
              { href: profile.github, label: 'GitHub', icon: FiGithub },
              { href: profile.linkedin, label: 'LinkedIn', icon: FiLinkedin },
              { href: `mailto:${profile.email}`, label: 'Email', icon: FiMail },
            ].map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 text-slate-400 transition-all hover:-translate-y-1 hover:border-primary/40 hover:text-primary"
                aria-label={label}
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, x: 24 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className="relative mx-auto w-full max-w-[420px]"
        >
          <div className="absolute -inset-8 rounded-full bg-primary/[0.08] blur-3xl" />
          <div className="relative rounded-[28px] border border-white/10 bg-surface p-3 shadow-2xl">
            <div className="relative overflow-hidden rounded-[20px]">
              <img
                src={profileImage}
                alt="Yaddalapalli Vishnu Vardhan"
                width={840}
                height={840}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover grayscale-[15%]"
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-canvas/90 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                    Current focus
                  </p>
                  <p className="mt-1 font-semibold text-white">Python + Django</p>
                </div>
                <span className="h-3 w-3 rounded-full bg-success shadow-[0_0_16px_rgba(52,211,153,0.9)]" />
              </div>
            </div>
          </div>
          <div className="absolute -right-3 top-10 hidden rounded-xl border border-white/10 bg-canvas/90 px-4 py-3 font-mono text-xs text-slate-300 shadow-xl sm:block">
            <span className="text-secondary">&lt;</span> developer
            <span className="text-primary"> /</span>
            <span className="text-secondary">&gt;</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
