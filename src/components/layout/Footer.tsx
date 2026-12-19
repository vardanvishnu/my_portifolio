import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { profile } from '../../data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-canvas">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-white">Yaddalapalli Vishnu Vardhan</p>
          <p className="mt-1 text-sm text-slate-500">
            Full Stack Python Developer · Open to Remote Work
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-primary/40 hover:text-primary"
            aria-label="GitHub"
          >
            <FiGithub size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-primary/40 hover:text-primary"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-primary/40 hover:text-primary"
            aria-label="Email"
          >
            <FiMail size={18} />
          </a>
          <a
            href="#home"
            className="ml-2 inline-flex h-11 items-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-semibold text-slate-300 transition-colors hover:border-primary/40 hover:text-primary"
            aria-label="Back to top"
          >
            <FiArrowUp />
            Top
          </a>
        </div>
      </div>
    </footer>
  )
}
