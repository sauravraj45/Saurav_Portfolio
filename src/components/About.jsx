import { useScrollReveal } from '../hooks/useScrollReveal'
import { HiAcademicCap, HiLightBulb, HiCode } from 'react-icons/hi'

const details = [
  {
    icon: HiAcademicCap,
    title: 'Education',
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/10 border-cyan-400/20',
    items: [
      { main: 'B.Tech – Computer Science & Engineering', sub: 'Graduation: 2027' },
    ],
  },
  {
    icon: HiCode,
    title: 'Specialization',
    color: 'text-violet-400',
    bg: 'bg-violet-400/10 border-violet-400/20',
    items: [
      { main: 'Software Developer', sub: 'JavaScript, React.js, Tailwind CSS , Node.js' },
      { main: 'Data Structures & Algorithms', sub: 'Java – Competitive Programming' },
    ],
  },
  {
    icon: HiLightBulb,
    title: 'Career Objective',
    color: 'text-pink-400',
    bg: 'bg-pink-400/10 border-pink-400/20',
    items: [
      { main: 'Grow as a Software Developer'},
      {sub: 'Building modern applications while improving problem-solving skills.'},
    ],
  },
]

export default function About() {
  const ref = useScrollReveal()

  return (
    <section id="about" className="py-28 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 w-72 h-72 rounded-full bg-violet-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div ref={ref} className="reveal text-center mb-16">
          <span className="text-base font-display font-semibold tracking-[0.3em] uppercase text-cyan-400 mb-3 block">Who I Am</span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Bio */}
          <Bio />

          {/* Right: Detail cards */}
          <div className="space-y-4">
            {details.map((d, i) => (
              <DetailCard key={d.title} detail={d} delay={i * 150} />
            ))}
          </div>
        </div>

        
      </div>
    </section>
  )
}

function Bio() {
  const ref = useScrollReveal()
  return (
   <div ref={ref} className="reveal">

  <p className="text-white/60 font-body text-lg leading-relaxed mb-5">
    I'm <span className="text-white font-medium">Saurav Raj</span>, a passionate Software Developer and B.Tech CSE student who enjoys building modern, high-performance web applications with a strong focus on user experience and clean design.
  </p>

  <p className="text-white/50 font-body text-lg leading-relaxed mb-5">
    My journey started with curiosity about how the web works, and it quickly grew into a strong interest in development. Today, I build responsive and scalable applications using <span className="text-cyan-400">React.js</span>, design sleek interfaces with <span className="text-cyan-400">Tailwind CSS</span>, and explore backend fundamentals with <span className="text-cyan-400">Node.js</span>.
  </p>

  <p className="text-white/50 font-body text-lg leading-relaxed">
    Alongside development, I actively practice <span className="text-violet-400">competitive programming</span> and strengthen my problem-solving skills through <span className="text-violet-400">Data Structures & Algorithms</span>. I enjoy tackling challenging problems and continuously improving my logical thinking and efficiency.
  </p>

  <div className="mt-8 flex flex-wrap gap-3">
    {[ 'Java','JavaScript','React.js', 'Tailwind CSS', 'Node.js'].map(tag => (
      <span
        key={tag}
        className="px-4 py-2 text-xs font-display font-semibold tracking-wide rounded-full 
        bg-white/5 border border-white/30 text-white/60 hover:text-cyan-400 transition"
      >
        {tag}
      </span>
    ))}
  </div>

</div>
  )
}

function DetailCard({ detail, delay }) {
  const ref = useScrollReveal()
  const Icon = detail.icon
  return (
    <div
      ref={ref}
      className="reveal glass glass-hover rounded-2xl p-5 border border-white/5"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${detail.bg}`}>
          <Icon className={detail.color} size={18} />
        </div>
        <div className="flex-1">
          <h3 className="font-display font-bold text-white text-sm mb-2">{detail.title}</h3>
          {detail.items.map((item, i) => (
            <div key={i} className={i > 0 ? 'mt-2' : ''}>
              <div className="text-white/80 text-base font-medium">{item.main}</div>
              <div className="text-white/40 text-sm mt-0.5">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}