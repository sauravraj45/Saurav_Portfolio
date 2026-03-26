import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { HiMail, HiLocationMarker, HiPhone, HiPaperAirplane } from 'react-icons/hi'
import { FaGithub, FaLinkedinIn, FaCode } from 'react-icons/fa'
import { SiLeetcode } from "react-icons/si";

const socialLinks = [
  { icon: FaLinkedinIn, href: 'https://linkedin.com/in/saurav-raj-8b16962a1', label: 'LinkedIn' },
  { icon: SiLeetcode, href: 'https://leetcode.com/u/sauravraj045/', label: 'LeetCode' },
  { icon: FaCode, href: 'https://codolio.com/profile/sauravra9525', label: 'Codolio' },
  { icon: FaGithub, href: 'https://github.com/sauravraj45', label: 'GitHub' },
]

const contactInfo = [
  { icon: HiMail, label: 'Email', value: 'sauravraj14122006@gmail.com', color: '#00D4FF' },
  { icon: HiLocationMarker, label: 'Location', value: 'India', color: '#7C3AED' },
  { icon: HiPhone, label: 'Availability', value: 'Open for Job & Internship', color: '#EC4899' },
]

export default function Contact() {
  const headerRef = useScrollReveal()
  const leftRef = useScrollReveal()
  const rightRef = useScrollReveal()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email is invalid'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setSending(true)
    // Simulate API call
    await new Promise(r => setTimeout(r, 1800))
    setSending(false)
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors(p => ({ ...p, [e.target.name]: '' }))
  }

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-violet-600/6 blur-[130px]" />
        <div className="absolute top-0 right-1/4 w-72 h-72 rounded-full bg-cyan-400/5 blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="reveal text-center mb-16">
          <span className="text-base font-display font-semibold tracking-[0.3em] uppercase text-violet-400 mb-3 block">Let's Work Together</span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-violet-500 to-pink-500 mx-auto mb-4" />
          <p className="text-white/40 font-body max-w-md mx-auto">
            Have a project in mind or want to chat? I'm always open to new opportunities. Drop me a line!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact info */}
          <div ref={leftRef} className="reveal space-y-6">
            <div>
              <h3 className="font-display font-bold text-white text-xl mb-2">Let's create something remarkable</h3>
              <p className="text-white/40 font-body text-sm leading-relaxed">
                Whether you have a project, a question, or just want to say hi — my inbox is always open.
              </p>
            </div>

            <div className="space-y-3">
              {contactInfo.map(info => {
                const Icon = info.icon
                return (
                  <div key={info.label} className="flex items-center gap-4 glass rounded-xl p-4 border border-white/5">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: `${info.color}15`, border: `1px solid ${info.color}25` }}
                    >
                      <Icon style={{ color: info.color }} size={17} />
                    </div>
                    <div>
                      <div className="text-white/30 text-xs font-display uppercase tracking-wider">{info.label}</div>
                      <div className="text-white/80 text-sm font-body mt-0.5">{info.value}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Social links */}
            <div>
              <div className="text-white/30 text-xs font-display uppercase tracking-widest mb-4">Follow me</div>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="w-12 h-12 glass rounded-xl flex items-center justify-center border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 group"
                  >
                    <Icon size={18} className="text-white/40 group-hover:text-white transition-colors" style={{ '--hover-color': color }} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div ref={rightRef} className="reveal">
            <div className="glass rounded-2xl p-8 border border-white/5">
              {sent ? (
                <SuccessMessage onReset={() => setSent(false)} />
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <InputField
                    label="Your Name"
                    name="name"
                    type="text"
                    placeholder="Saurav Raj"
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                  />
                  <InputField
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="hello@example.com"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                  />
                  <div>
                    <label className="block text-xs font-display font-semibold text-white/50 uppercase tracking-wider mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or just say hello..."
                      rows={5}
                      className={`w-full bg-white/3 border rounded-xl px-4 py-3 text-white/80 text-sm font-body placeholder-white/20 resize-none outline-none transition-all duration-300 focus:border-cyan-400/50 focus:bg-white/5 ${
                        errors.message ? 'border-red-400/50' : 'border-white/10'
                      }`}
                    />
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full btn-primary text-white flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {sending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <HiPaperAirplane className="rotate-90" size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function InputField({ label, name, type, placeholder, value, onChange, error }) {
  return (
    <div>
      <label className="block text-xs font-display font-semibold text-white/50 uppercase tracking-wider mb-2">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full bg-white/3 border rounded-xl px-4 py-3 text-white/80 text-sm font-body placeholder-white/20 outline-none transition-all duration-300 focus:border-cyan-400/50 focus:bg-white/5 ${
          error ? 'border-red-400/50' : 'border-white/10'
        }`}
      />
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  )
}

function SuccessMessage({ onReset }) {
  return (
    <div className="text-center py-8">
      <div className="w-16 h-16 rounded-full bg-green-400/15 border border-green-400/30 flex items-center justify-center mx-auto mb-4">
        <HiPaperAirplane className="text-green-400 rotate-90" size={28} />
      </div>
      <h3 className="font-display font-bold text-white text-xl mb-2">Message Sent! 🎉</h3>
      <p className="text-white/40 text-sm font-body mb-6">
        Thanks for reaching out! I'll get back to you within 24 hours.
      </p>
      <button
        onClick={onReset}
        className="btn-outline text-sm"
      >
        Send Another
      </button>
    </div>
  )
}