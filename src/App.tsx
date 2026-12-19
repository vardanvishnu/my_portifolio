import { lazy, Suspense } from 'react'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'

const About = lazy(() => import('./components/sections/About').then((module) => ({ default: module.About })))
const Skills = lazy(() => import('./components/sections/Skills').then((module) => ({ default: module.Skills })))
const Projects = lazy(() => import('./components/sections/Projects').then((module) => ({ default: module.Projects })))
const Experience = lazy(() => import('./components/sections/Experience').then((module) => ({ default: module.Experience })))
const Contact = lazy(() => import('./components/sections/Contact').then((module) => ({ default: module.Contact })))

function SectionFallback() {
  return <div className="h-32" aria-hidden="true" />
}

function App() {
  return (
    <>
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-primary px-4 py-3 font-semibold text-canvas transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Suspense fallback={<SectionFallback />}><About /></Suspense>
        <Suspense fallback={<SectionFallback />}><Skills /></Suspense>
        <Suspense fallback={<SectionFallback />}><Projects /></Suspense>
        <Suspense fallback={<SectionFallback />}><Experience /></Suspense>
        <Suspense fallback={<SectionFallback />}><Contact /></Suspense>
      </main>
      <Footer />
    </>
  )
}

export default App
