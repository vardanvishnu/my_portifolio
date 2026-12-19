export interface PortfolioProfile {
  name: string
  role: string
  status: string
  description: string
  email: string
  github: string
  linkedin: string
  resume: string
}

export interface NavigationItem {
  label: string
  href: string
}

export interface SkillCategory {
  title: string
  description: string
  icon: 'frontend' | 'backend' | 'database' | 'tools'
  skills: string[]
}

export type ProjectCategory = 'All' | 'Full Stack' | 'Django' | 'Frontend'

export interface Project {
  id: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  description: string
  technologies: string[]
  features: string[]
  githubUrl?: string
  liveUrl?: string
  image: string
  imageAlt: string
  detailsStatus: string
}

export interface ExperienceItem {
  id: string
  role: string
  company?: string
  location?: string
  duration?: string
  summary: string
  responsibilities: string[]
  achievements: string[]
}

export interface EducationItem {
  id: string
  degree: string
  field: string
  institution?: string
  graduationYear: string
  coursework: string[]
}
