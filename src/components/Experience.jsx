import { useScrollReveal } from '../hooks/useScrollReveal'
import { HiBriefcase, HiCalendar, HiLocationMarker, HiCheckCircle } from 'react-icons/hi'

const experiences = [
 {
  role: 'Frontend Developer Intern',
  company: 'DevsLane',
  duration: 'July 2025 – Oct 2025',
  location: 'Remote',
  type: 'Internship',
  color: '#00D4FF',
  description: 'Completed a structured frontend development internship focused on building strong fundamentals in React.js, Tailwind CSS, and JavaScript through hands-on learning and project-based assignments.',
  achievements: [
    'Completed 80+ structured assignments and mini projects, strengthening problem-solving and coding skills.',
    'Gained practical experience in building responsive user interfaces using React.js and Tailwind CSS.',
    'Improved ability to write clean, maintainable, and optimized code following best practices.',
    'Developed a strong understanding of modern frontend development concepts and workflows.',
  ],
  tech: ['React.js', 'Tailwind CSS', 'JavaScript', 'Git'],
},
]

export default function Experience() {
  const headerRef = useScrollReveal()

  return (
    <section id="experience" className="py-28 relative overflow-hidden">
      <div className="absolute left-1/4 bottom-0 w-72 h-72 rounded-full bg-cyan-400/5 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="reveal text-center mb-16">
          <span className="text-base font-display font-semibold tracking-[0.3em] uppercase text-cyan-400 mb-3 block">My Journey</span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/40 via-violet-500/40 to-transparent" />

          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.company} exp={exp} delay={i * 150} />
          ))}

          {/* Currently looking */}
          <OpenToWork />
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({ exp, delay }) {
  const ref = useScrollReveal()

  return (
    <div
      ref={ref}
      className="reveal relative pl-20 md:pl-24 mb-12"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Timeline dot */}
      <div
        className="absolute left-3 md:left-4 top-6 w-6 h-6 rounded-full border-2 flex items-center justify-center"
        style={{ borderColor: exp.color, background: `${exp.color}20` }}
      >
        <div className="w-2 h-2 rounded-full" style={{ background: exp.color }} />
      </div>

      {/* Card */}
      <div className="glass rounded-2xl p-6 md:p-8 border border-white/5 hover:border-cyan-400/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className="px-2 py-0.5 rounded-md text-xs font-display font-bold"
                style={{ background: `${exp.color}15`, color: exp.color }}
              >
                {exp.type}
              </span>
            </div>
            <h3 className="font-display font-extrabold text-white text-xl mb-1">{exp.role}</h3>
            <div className="flex items-center gap-1">
              <HiBriefcase className="text-cyan-400" size={14} />
              <span className="text-cyan-400 font-display font-semibold">{exp.company}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-right">
            <div className="flex items-center gap-1.5 text-white/40 text-xs">
              <HiCalendar size={12} />
              <span className="font-body">{exp.duration}</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/40 text-xs">
              <HiLocationMarker size={12} />
              <span className="font-body">{exp.location}</span>
            </div>
          </div>
        </div>

        <p className="text-white/50 font-body text-sm leading-relaxed mb-6">{exp.description}</p>

        {/* Achievements */}
        <div className="mb-6 space-y-2.5">
          {exp.achievements.map((ach, i) => (
            <div key={i} className="flex items-start gap-3">
              <HiCheckCircle className="text-cyan-400 shrink-0 mt-0.5" size={15} />
              <p className="text-white/60 text-sm font-body leading-relaxed">{ach}</p>
            </div>
          ))}
        </div>

        {/* Tech used */}
        <div className="flex flex-wrap gap-2">
          {exp.tech.map(t => (
            <span
              key={t}
              className="px-3 py-1 rounded-full text-sm font-display font-semibold text-white/80  border border-white/30"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function OpenToWork() {
  const ref = useScrollReveal()
  return (
    <div ref={ref} className="reveal relative pl-20 md:pl-24">
      {/* Timeline dot */}
      <div className="absolute left-3 md:left-4 top-6 w-6 h-6 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-white/20 animate-pulse" />
      </div>

      <div className="glass rounded-2xl p-6 border border-dashed border-white/10">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="font-display font-bold text-white">Open to new opportunities</span>
        </div>
        <p className="text-white/40 text-sm font-body mt-1 ml-5">
          Currently looking for a full-time Software Developer role or internship. Let's build something amazing together.
        </p>
      </div>
    </div>
  )
}