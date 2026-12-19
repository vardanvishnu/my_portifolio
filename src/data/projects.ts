import type { Project } from '../types/portfolio'

export const projects: Project[] = [
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    category: 'Frontend',
    description:
      'A personal portfolio used to present skills and projects. This repository is being rebuilt with React and TypeScript.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: ['Personal profile', 'Projects showcase', 'More features pending'],
    githubUrl: 'https://github.com/vardanvishnu/my_portifolio',
    image: '/project-portfolio.svg',
    imageAlt: 'Portfolio website placeholder preview',
    detailsStatus: 'Live demo link not provided',
  },
  {
    id: 'mess-booking',
    title: 'Mess Booking System',
    category: 'Django',
    description:
      'A Django-based web project created for booking food in a mess.',
    technologies: ['HTML', 'CSS', 'Django'],
    features: ['Food booking', 'Mess ordering interface', 'Feature details pending'],
    githubUrl: 'https://github.com/vardanvishnu/python_project_sem4',
    image: '/project-mess.svg',
    imageAlt: 'Mess booking system placeholder preview',
    detailsStatus: 'Live demo link not provided',
  },
  {
    id: 'blog',
    title: 'Blog Project',
    category: 'Frontend',
    description:
      'A responsive blog-style project built while practicing frontend development.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: ['Responsive layout', 'Blog-style interface', 'Feature details pending'],
    liveUrl: 'https://vardanvishnu.github.io/fullstack-day1/',
    image: '/project-blog.svg',
    imageAlt: 'Blog project placeholder preview',
    detailsStatus: 'GitHub repository link not provided',
  },
]
