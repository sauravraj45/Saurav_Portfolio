import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { HiExternalLink, HiCode } from 'react-icons/hi'
import { FaGithub } from 'react-icons/fa'

const projects = [
  {
    title: 'Apna Store',
   description: 'Developed a responsive E-Commerce web application with product browsing, detailed product views, cart management, and secure user authentication using token-based authorization, ensuring a smooth and user-friendly shopping experience.',
   tech: ['React.js', 'Tailwind CSS', 'REST API', 'Token Authentication'],
    live: 'https://assignment-74-1.netlify.app/',
    github: 'https://github.com/sauravraj45/Assignment_74.1.git',
    color: '#00D4FF',
    category: 'Full Stack',
    featured: false,
  },
  {
   title: 'SevaHealth',
    description: 'Developed a healthcare web application providing multiple services such as symptom checker, online consultation, remedies, emergency support, SOS, second opinion, and charity, enabling users to access medical assistance remotely with a clean and responsive interface.',
    tech: ['React.js', 'Tailwind CSS', 'React Router', 'Netlify'],
    live: 'https://sevahealth.netlify.app',
    github: 'https://github.com/sauravraj45/SevaHealth',
    color: '#7C3AED',
    category: 'Full Stack',
    featured: false,
  },
  {
  title: 'TaskMaster Pro',
  description: 'Developed a modern and responsive task management application that allows users to efficiently create, organize, update, and track daily tasks with a clean user interface, enhancing productivity and task management experience.',
  tech: ['React.js', 'Tailwind CSS', 'JavaScript'],
  live: 'https://assignment-72-1.netlify.app/',
  github: 'https://github.com/sauravraj45/Assignment_72.1.git',
  color: '#22C55E',
  category: 'Frontend',
  featured: false,
},
]

const categories = ['All','Full Stack', 'Frontend', 'API Integration', 'Developer Tool']

export default function Projects() {
  const headerRef = useScrollReveal()
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter)

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-96 h-96 rounded-full bg-pink-500/5 blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="reveal text-center mb-12">
          <span className="text-base font-display font-semibold tracking-[0.3em] uppercase text-pink-400 mb-3 block">What I've Built</span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">
            <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-pink-500 to-violet-500 mx-auto mb-8" />

          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-display font-semibold tracking-wide transition-all duration-300 ${
                  activeFilter === cat
                    ? 'bg-gradient-to-r from-pink-500 to-violet-500 text-white'
                    : 'border border-white/30 text-white/50 hover:text-white/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.title} project={project} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, delay }) {
  const ref = useScrollReveal()

  return (
    <div
      ref={ref}
      className="reveal glass glass-hover rounded-2xl overflow-hidden border border-white/5 flex flex-col group"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Card header visual */}
      <div
        className="h-36 relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${project.color}15, ${project.color}05)` }}
      >
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `radial-gradient(circle at center, ${project.color}20, transparent 70%)` }}
        />
        <div className="absolute inset-0 grid-bg opacity-30" />

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-display font-semibold"
            style={{ background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}30` }}
          >
            {project.category}
          </span>
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-4 right-4 px-2 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/30">
            <span className="text-yellow-400 text-xs font-display font-bold">⭐ Featured</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-display font-bold text-white text-xl mb-2 group-hover:text-gradient transition-all duration-300">
          {project.title}
        </h3>
        <p className="text-white/80 text-sm font-body leading-relaxed mb-3 flex-1">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map(t => (
            <span
              key={t}
              className="px-2 py-1 rounded-xl text-sm font-display font-medium text-white/80  border border-white/30"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-display font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background: `${project.color}15`,
              color: project.color,
              border: `1px solid ${project.color}30`,
            }}
          >
            <HiExternalLink size={14} />
            Live Demo
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-display font-semibold tracking-wide glass border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5"
          >
            <FaGithub size={14} />
            Code
          </a>
        </div>
      </div>
    </div>
  )
}