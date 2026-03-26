import { useState, useEffect } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)

      const sections = navLinks.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClick = (href) => {
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
    className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 
    backdrop-blur-lg border-b border-white/20
    ${
    scrolled
      ? "bg-[#0D1117]/100 py-5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
      : "bg-[#0D1117]/100 py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={e => { e.preventDefault(); handleClick('#home') }}
          className="font-display font-extrabold text-xl tracking-tight"
        >
          <span className="text-gradient">SR</span>
          
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={e => { e.preventDefault(); handleClick(link.href) }}
                className={`relative px-4 py-2 text-lg font-body font-medium transition-all duration-300 rounded-full ${
                  active === link.href.slice(1)
                    ? 'text-white'
                    : 'text-white/50 hover:text-white/90'
                }`}
              >
                {active === link.href.slice(1) && (
                  <span className="absolute inset-0 rounded-full bg-white/5 border border-white/50" />
                )}
                <span className="relative">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>


        {/* Mobile menu button */}
        <button
          className="md:hidden text-white/70 hover:text-white transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="glass border-t border-white/5 px-6 py-4 flex flex-col gap-1">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={e => { e.preventDefault(); handleClick(link.href) }}
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                active === link.href.slice(1)
                  ? 'text-cyan-400 bg-cyan-400/10'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}