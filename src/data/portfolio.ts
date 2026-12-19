import type {
  NavigationItem,
  PortfolioProfile,
  SkillCategory,
} from '../types/portfolio'

export const profile: PortfolioProfile = {
  name: 'Yaddalapalli Vishnu Vardhan',
  role: 'Full Stack Python Developer',
  status: 'Open to Remote Work',
  description:
    'B.Tech CSE student building practical full-stack applications with Python, Django, JavaScript and responsive web technologies.',
  email: 'vishnu27923994@gmail.com',
  github: 'https://github.com/vardanvishnu',
  linkedin: 'https://www.linkedin.com/in/vishnu-vardhan-24b171349/',
  resume: '/Yaddalapalli_Vishnu_Vardhan_Resume_2026.pdf',
}

export const navigationItems: NavigationItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    description: 'Building structured, responsive and accessible interfaces.',
    icon: 'frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'],
  },
  {
    title: 'Backend',
    description: 'Creating server-side application logic and APIs.',
    icon: 'backend',
    skills: ['Python', 'Django', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    title: 'Database',
    description: 'Working with structured and document-oriented data.',
    icon: 'database',
    skills: ['SQL', 'MongoDB'],
  },
  {
    title: 'Tools & Interests',
    description: 'Development practices and areas being explored.',
    icon: 'tools',
    skills: ['Git', 'GitHub', 'AI integration', 'Problem solving'],
  },
]
