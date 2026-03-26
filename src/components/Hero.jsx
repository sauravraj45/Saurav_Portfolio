import { useEffect, useRef } from 'react'
import { HiDownload, HiArrowRight } from 'react-icons/hi'
import { FaGithub, FaLinkedinIn, FaCode } from 'react-icons/fa'
import { SiLeetcode } from "react-icons/si";

export default function Hero() {
  const titleRef = useRef(null)

  useEffect(() => {
    const words = ['Software Developer']
    let wordIndex = 0
    let charIndex = 0
    let isDeleting = false
    let timer

    const type = () => {
      const current = words[wordIndex]
      if (titleRef.current) {
        titleRef.current.textContent = isDeleting
          ? current.substring(0, charIndex--)
          : current.substring(0, charIndex++)

        if (!isDeleting && charIndex > current.length) {
          isDeleting = true
          timer = setTimeout(type, 1800)
          return
        }
        if (isDeleting && charIndex < 0) {
          isDeleting = false
          wordIndex = (wordIndex + 1) % words.length
          timer = setTimeout(type, 500)
          return
        }
        timer = setTimeout(type, isDeleting ? 60 : 80)
      }
    }

    timer = setTimeout(type, 800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden grid-bg">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-cyan-400/8 blur-[120px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-violet-600/8 blur-[120px]" />
        <div className="absolute top-3/4 left-1/2 w-64 h-64 rounded-full bg-pink-500/6 blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left content */}

          <div className="order-2 lg:order-1" style={{ animationDelay: '0.1s' }}>

            <h1 className="font-display text-5xl sm:text-5xl lg:text-5xl font-bold leading-[1.05] mb-4 animate-slide-up mt-5">
              Hi, I'm{' '}
              <span className="block text-gradient mt-1 text-7xl ">Saurav Raj</span>
            </h1>

            <div className="flex items-center gap-3 h-10">
              <span className="text-xl sm:text-2xl font-body font-light text-white/60">
                I'm a{' '}
              </span>
              <span
                ref={titleRef}
                className="text-xl sm:text-2xl font-display font-semibold text-cyan-400 border-r-2 border-cyan-400 pr-1"
                style={{ minWidth: '200px' }}
              />
            </div>

            <p className="text-white/70 font-body text-lg leading-relaxed mb-10 max-w-xl">
              Building modern, high-performance web applications with React while strengthening problem-solving skills through Data Structures & Algorithms. Passionate about turning complex problems into clean, intuitive solutions.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-20 mb-10">
              <a
                href="#contact"
                onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-primary text-white flex items-center gap-2 group"
              >
                Hire Me
                <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://drive.google.com/file/d/1ZvC3PjYxW1iIweJ51YPj2Oxj5Q20407E/view"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex items-center gap-2"
              >
                <HiDownload />
                Resume
              </a>
            </div>

            {/* Socials */}

            <div className="flex items-center gap-4">
              <span className="text-white/50 text-sm uppercase tracking-widest font-display">Find me</span>
              <div className="w-7 h-px bg-white/30" />
              {[
                { icon: FaLinkedinIn, href: 'https://linkedin.com/in/saurav-raj-8b16962a1', label: 'LinkedIn' },
                { icon: SiLeetcode, href: 'https://leetcode.com/u/sauravraj045/', label: 'LeetCode' },
                { icon: FaCode, href: 'https://codolio.com/profile/sauravra9525', label: 'Codolio' },
                { icon: FaGithub, href: 'https://github.com/sauravraj45', label: 'GitHub' },
      
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/50 hover:text-cyan-400 hover:border-cyan-400/40 border border-white/10 transition-all duration-300 hover:scale-110"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Profile visual */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Spinning ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-cyan-400/20 animate-spin-slow" style={{ margin: '-20px' }} />

              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full" style={{
                margin: '-4px',
                background: 'conic-gradient(from 0deg, #00D4FF, #7C3AED, #EC4899, #00D4FF)',
                padding: '2px',
                borderRadius: '50%',
              }}>
                <div className="w-full h-full rounded-full bg-night" />
              </div>

              {/* Avatar container */}
              <div className="relative w-70 h-70 sm:w-80 sm:h-80 rounded-full overflow-hidden glass border-2 border-white/10 animate-float">
                 <img
                    src="/mypic.jpg" 
                    alt="Saurav Raj"
                     className="w-full h-full object-cover"
                  />
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}