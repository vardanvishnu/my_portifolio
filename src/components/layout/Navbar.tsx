import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { navigationItems, profile } from '../../data/portfolio'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const updateActiveSection = () => {
      const sections = navigationItems
        .map((item) => document.querySelector(item.href))
        .filter((section): section is Element => Boolean(section))

      let current = 'home'
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 160) {
          current = section.id
        }
      }
      setActiveSection(current)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-white/10 bg-canvas/85 backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8"
        aria-label="Primary navigation"
      >
        <a
          href="#home"
          className="group flex items-center gap-3 font-mono text-sm font-semibold tracking-tight text-white"
          aria-label="Go to home"
          onClick={closeMenu}
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-primary/25 bg-primary/10 text-primary transition-colors group-hover:border-primary/50">
            VV
          </span>
          <span className="hidden sm:inline">Vishnu Vardhan</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeSection === item.href.slice(1) ? 'page' : undefined}
              className={`text-sm font-medium transition-colors ${
                activeSection === item.href.slice(1)
                  ? 'text-primary'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.resume}
            download
            className="rounded-lg border border-primary/30 bg-primary/10 px-4 py-2.5 text-sm font-semibold text-primary transition-all hover:border-primary/60 hover:bg-primary/15"
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 text-slate-200 md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] h-[calc(100dvh-72px)] border-t border-white/10 bg-canvas/98 px-5 py-8 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navigationItems.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="flex items-center justify-between border-b border-white/8 py-4 text-lg font-semibold text-slate-200"
                >
                  {item.label}
                  <span className="font-mono text-xs text-slate-600">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </a>
              ))}
              <a
                href={profile.resume}
                download
                onClick={closeMenu}
                className="mt-5 rounded-xl bg-primary px-5 py-4 text-center font-bold text-canvas"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
