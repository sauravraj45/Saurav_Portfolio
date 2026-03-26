import { useState, useEffect, useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiGit,
} from "react-icons/si";
import { FaCss3Alt, FaJava, FaCode,FaDatabase } from "react-icons/fa";

const skills = [
  { name: 'Java', icon: FaJava, level: 75, color: '#ED8B00', category: 'Language' },
  { name: 'JavaScript', icon: SiJavascript, level: 80, color: '#F7DF1E', category: 'Language' },
  { name: 'React.js', icon: SiReact, level: 70, color: '#61DAFB', category: 'Development' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, level: 85, color: '#06B6D4', category: 'Development' },
  { name: 'DSA', icon: FaCode, level: 75, color: '#7C3AED', category: 'CS Fundamentals' },
  { name: 'OOPs', icon: FaCode, level: 90, color: '#22C55E', category: 'CS Fundamentals' },
  { name: 'MySQL', icon: FaDatabase, level: 85, color: '#00758F', category: 'Language' },
  { name: 'Git & GitHub', icon: SiGit, level: 80, color: '#F05032', category: 'Tools' },
  { name: 'HTML5', icon: SiHtml5, level: 90, color: '#E34F26', category: 'Development' },
  { name: 'CSS3', icon: FaCss3Alt, level: 85, color: '#1572B6', category: 'Development' },
]

const categories = ['All', 'Language', 'CS Fundamentals','Development', 'Tools']

export default function Skills() {
  const headerRef = useScrollReveal()
  const [activeCategory, setActiveCategory] = useState('All')
  const filtered = activeCategory === 'All' ? skills : skills.filter(s => s.category === activeCategory)

  return (
    <section id="skills" className="py-28 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 w-80 h-80 rounded-full bg-cyan-400/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="reveal text-center mb-12">
          <span className="text-base font-display font-semibold tracking-[0.3em] uppercase text-violet-400 mb-3 block">What I Know</span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-violet-500 to-pink-500 mx-auto mb-8" />

          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-display font-semibold tracking-wide transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-cyan-400 to-violet-500 text-white shadow-lg'
                    : 'glass border border-white/50 text-white/50 hover:text-white/80 hover:border-white/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skills grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillCard({ skill, delay }) {
  const ref = useScrollReveal()
  const barRef = useRef(null)
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setTimeout(() => setAnimated(true), delay)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    if (barRef.current) observer.observe(barRef.current)
    return () => observer.disconnect()
  }, [animated, delay])

  const Icon = skill.icon

  return (
    <div
      ref={ref}
      className="reveal glass glass-hover rounded-2xl p-6 border border-white/5 group"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Icon + name */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
          style={{ background: `${skill.color}18`, border: `1px solid ${skill.color}30` }}
        >
          <Icon size={22} style={{ color: skill.color }} />
        </div>
        <div>
          <div className="font-display font-bold text-white text-sm">{skill.name}</div>
          <div className="text-white/30 text-xs">{skill.category}</div>
        </div>
      </div>

      {/* Progress */}
      <div ref={barRef}>
        <div className="flex justify-between items-center mb-2">
          <span className="text-white/40 text-xs font-body">Proficiency</span>
          <span className="font-display font-bold text-sm" style={{ color: skill.color }}>
            {skill.level}%
          </span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{
              width: animated ? `${skill.level}%` : '0%',
              background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})`,
              boxShadow: `0 0 8px ${skill.color}60`,
            }}
          />
        </div>
      </div>
    </div>
  )
}