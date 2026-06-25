import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { personal } from '@/data/portfolio'

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 16px',
  borderRadius: '12px',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.08)',
  color: '#f0f0f8',
  fontSize: '14px',
  fontFamily: 'Inter, sans-serif',
  outline: 'none',
  transition: 'border-color 0.2s ease',
}

const socials = [
  {
    label: 'LinkedIn', handle: 'surya-karthikeya-varma', color: '#0A66C2',
    href: personal.linkedin,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
      </svg>
    ),
  },
  {
    label: 'GitHub', handle: 'Surya090604', color: '#f0f0f8',
    href: personal.github,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
      </svg>
    ),
  },
  {
    label: 'Email', handle: 'karthikeya7890@gmail.com', color: '#ea4335',
    href: 'mailto:' + personal.email,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    await new Promise(r => setTimeout(r, 1500))
    setStatus('sent')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className="relative py-32 px-6 md:px-12 lg:px-24">
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[600px] h-64 opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #4f8ef7, transparent 70%)', filter: 'blur(60px)' }} />
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.p className="section-label mb-4 text-center"
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
          Contact
        </motion.p>
        <motion.h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-center" style={{ color: '#f0f0f8' }}
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
          Let's Build Something
        </motion.h2>
        <motion.p className="text-base mb-16 max-w-xl mx-auto text-center" style={{ color: '#6b6b7a' }}
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.15 }}>
          Open to full-time roles, research collaborations, and interesting projects. Let's talk.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: socials */}
          <motion.div className="space-y-6"
            initial={{ opacity: 0, x: -30, filter: 'blur(6px)' }}
            animate={inView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}>
              <p className="text-xl font-semibold mb-2" style={{ color: '#f0f0f8' }}>Reach out directly</p>
              <p className="text-sm" style={{ color: '#6b6b7a' }}>I typically respond within 24 hours.</p>
            </motion.div>

            <div className="space-y-3">
              {socials.map((s, si) => (
                <motion.a key={s.label} href={s.href}
                  target={s.label !== 'Email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl group relative overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.38 + si * 0.1, duration: 0.5 }}
                  whileHover={{ x: 3, borderColor: s.color + '35' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = s.color + '06')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)')}>
                  <motion.div className="absolute inset-0 pointer-events-none"
                    initial={{ x: '-100%', opacity: 0 }}
                    whileHover={{ x: '100%', opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    style={{ background: 'linear-gradient(90deg, transparent, ' + s.color + '12, transparent)' }} />
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 relative z-10"
                    style={{ background: s.color + '15', color: s.color }}>
                    {s.icon}
                  </div>
                  <div className="relative z-10">
                    <p className="text-sm font-medium" style={{ color: '#f0f0f8' }}>{s.label}</p>
                    <p className="text-xs" style={{ color: '#4a4a5a' }}>{s.handle}</p>
                  </div>
                  <motion.div className="ml-auto relative z-10" whileHover={{ x: 3 }} transition={{ duration: 0.2 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2a2a3a" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </motion.div>
                </motion.a>
              ))}
            </div>

            <motion.div className="p-5 rounded-2xl"
              style={{ background: 'rgba(79,142,247,0.04)', border: '1px solid rgba(79,142,247,0.1)' }}
              initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.65 }}>
              <p className="text-sm font-medium mb-2" style={{ color: '#60a5fa' }}>Currently open to</p>
              <div className="flex flex-wrap gap-2">
                {['Full-time roles', 'Research collaboration', 'AI/ML projects', 'Cloud architecture'].map(t => (
                  <span key={t} className="px-2.5 py-1 rounded-lg text-xs"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: '#8b8b9a' }}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30, filter: 'blur(6px)' }}
            animate={inView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}>
            <AnimatePresence mode="wait">
              {status === 'sent' ? (
                <motion.div key="success"
                  className="h-full flex flex-col items-center justify-center text-center p-12 rounded-3xl"
                  style={{ background: 'rgba(52,211,153,0.04)', border: '1px solid rgba(52,211,153,0.15)' }}
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-xl font-semibold mb-2" style={{ color: '#34d399' }}>Message sent!</h3>
                  <p className="text-sm" style={{ color: '#6b6b7a' }}>I'll get back to you within 24 hours.</p>
                  <button onClick={() => setStatus('idle')} className="mt-6 text-sm" style={{ color: '#4a4a5a' }}>
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-4 relative"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <motion.div className="absolute inset-0 pointer-events-none rounded-2xl"
                    initial={{ x: '-100%', opacity: 0.5 }}
                    animate={{ x: '150%', opacity: 0 }}
                    transition={{ duration: 0.9, delay: 0.4, ease: 'easeOut' }}
                    style={{ background: 'linear-gradient(90deg, transparent, rgba(79,142,247,0.06), transparent)' }} />

                  <div className="grid grid-cols-2 gap-4">
                    <motion.div initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.45 }}>
                      <label className="block text-xs mb-1.5" style={{ color: '#4a4a5a' }}>Name</label>
                      <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name"
                        style={inputStyle}
                        onFocus={e => (e.target.style.borderColor = 'rgba(79,142,247,0.4)')}
                        onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.52 }}>
                      <label className="block text-xs mb-1.5" style={{ color: '#4a4a5a' }}>Email</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.com"
                        style={inputStyle}
                        onFocus={e => (e.target.style.borderColor = 'rgba(79,142,247,0.4)')}
                        onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
                    </motion.div>
                  </div>

                  <motion.div initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.58 }}>
                    <label className="block text-xs mb-1.5" style={{ color: '#4a4a5a' }}>Subject</label>
                    <input name="subject" value={form.subject} onChange={handleChange} required placeholder="What's this about?"
                      style={inputStyle}
                      onFocus={e => (e.target.style.borderColor = 'rgba(79,142,247,0.4)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
                  </motion.div>

                  <motion.div initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.64 }}>
                    <label className="block text-xs mb-1.5" style={{ color: '#4a4a5a' }}>Message</label>
                    <textarea name="message" value={form.message} onChange={handleChange} required rows={5}
                      placeholder="Tell me about the opportunity or project..."
                      style={{ ...inputStyle, resize: 'vertical' }}
                      onFocus={e => (e.target.style.borderColor = 'rgba(79,142,247,0.4)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
                  </motion.div>

                  <motion.button type="submit" disabled={status === 'sending'}
                    className="btn-primary w-full justify-center"
                    style={{ opacity: status === 'sending' ? 0.7 : 1 }}
                    initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7 }}
                    whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                    {status === 'sending' ? (
                      <>
                        <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 12a9 9 0 11-6.219-8.56"/>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="22" y1="2" x2="11" y2="13"/>
                          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                        </svg>
                        Send Message
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
