import { useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { research } from '@/data/portfolio'
import MagneticButton from '@/components/ui/MagneticButton'

function HoloCard({ children, style, className }: {
  children: React.ReactNode
  style?: React.CSSProperties
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 20 })
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 20 })
  const glowX = useTransform(rawX, [-0.5, 0.5], ['0%', '100%'])
  const glowY = useTransform(rawY, [-0.5, 0.5], ['0%', '100%'])

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ ...style, rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1200 }}
      onMouseMove={e => {
        const r = ref.current!.getBoundingClientRect()
        rawX.set((e.clientX - r.left) / r.width - 0.5)
        rawY.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onMouseLeave={() => { rawX.set(0); rawY.set(0) }}
    >
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background: useTransform(
            [glowX, glowY],
            ([gx, gy]) => 'radial-gradient(circle at ' + gx + ' ' + gy + ', rgba(139,92,246,0.08), rgba(79,142,247,0.04) 40%, transparent 70%)'
          ),
          zIndex: 0,
        }}
      />
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </motion.div>
  )
}

export default function Research() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const pub = research

  return (
    <section id="research" className="relative py-32 px-6 md:px-12 lg:px-24">
      <div
        className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.12), transparent 65%)', filter: 'blur(80px)' }}
      />
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.p className="section-label mb-4"
          initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5 }}>
          Research
        </motion.p>
        <motion.h2
          className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          style={{ color: '#f0f0f8' }}
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>
          Published Research
        </motion.h2>
        <motion.p className="text-base mb-16 max-w-xl" style={{ color: '#6b6b7a' }}
          initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.18 }}>
          Peer-reviewed work at the intersection of AI and cybersecurity, presented at international IEEE conferences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
            <HoloCard
              className="rounded-2xl overflow-hidden"
              style={{
                background: 'rgba(13,13,22,0.9)',
                border: '1px solid rgba(139,92,246,0.15)',
                boxShadow: '0 24px 80px rgba(0,0,0,0.5), 0 0 60px rgba(139,92,246,0.06)',
              }}>
              <div className="h-px" style={{ background: 'linear-gradient(90deg, #4f8ef7 0%, #8b5cf6 50%, transparent 100%)' }} />
              <div className="p-8 md:p-10">

                {/* Conference badges */}
                <motion.div className="flex flex-wrap gap-2 mb-6"
                  initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.35 }}>
                  {pub.conferences_presented.map((conf, i) => (
                    <motion.span key={conf}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                      style={{
                        background: i === 0 ? 'rgba(79,142,247,0.1)' : 'rgba(139,92,246,0.1)',
                        border: i === 0 ? '1px solid rgba(79,142,247,0.25)' : '1px solid rgba(139,92,246,0.25)',
                        color: i === 0 ? '#60a5fa' : '#a78bfa',
                      }}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.4 + i * 0.08, duration: 0.4 }}
                      whileHover={{ scale: 1.04 }}>
                      {conf}
                    </motion.span>
                  ))}
                  <motion.span className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                    style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', color: '#4ade80' }}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.56, duration: 0.4 }}>
                    Peer Reviewed
                  </motion.span>
                </motion.div>

                {/* Title */}
                <motion.h3
                  className="text-xl md:text-2xl font-bold mb-3 leading-snug"
                  style={{ color: '#f0f0f8' }}
                  initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3, duration: 0.6 }}>
                  {pub.title}
                </motion.h3>

                {/* Authors */}
                <motion.p className="text-sm mb-6 font-medium" style={{ color: '#4f8ef7' }}
                  initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.38 }}>
                  {pub.authors} <span style={{ color: '#5a5a6a' }}>· {pub.conferenceFullName}</span>
                </motion.p>

                {/* Abstract */}
                <motion.p className="text-sm leading-relaxed mb-8" style={{ color: '#6b6b7a' }}
                  initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.45 }}>
                  {pub.abstract}
                </motion.p>

                {/* Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-5 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
                  {pub.metrics.map((m, i) => (
                    <motion.div key={m.label} className="text-center"
                      initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.5 + i * 0.08 }}>
                      <p className="text-2xl font-black mb-1"
                        style={{ background: 'linear-gradient(135deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        {m.value}
                      </p>
                      <p className="text-xs" style={{ color: '#3a3a4a' }}>{m.label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Contributions */}
                <motion.div className="mb-8"
                  initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.6 }}>
                  <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#3a3a4a' }}>
                    Key Contributions
                  </p>
                  <div className="space-y-3">
                    {pub.contributions.map((c, i) => (
                      <motion.div key={i} className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -16 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.62 + i * 0.07 }}>
                        <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
                          style={{ background: 'rgba(139,92,246,0.15)', color: '#a78bfa' }}>
                          {i + 1}
                        </span>
                        <p className="text-sm leading-relaxed" style={{ color: '#6b6b7a' }}>{c}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* CTA */}
                <motion.div className="flex flex-wrap gap-3"
                  initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.75 }}>
                  <MagneticButton>
                    <a href={pub.ieee_url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                        <polyline points="15 3 21 3 21 9"/>
                        <line x1="10" y1="14" x2="21" y2="3"/>
                      </svg>
                      IEEE Xplore
                    </a>
                  </MagneticButton>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm"
                    style={{ background: 'rgba(255,255,255,0.03)', color: '#4a4a5a', border: '1px solid rgba(255,255,255,0.06)' }}>
                    {pub.location}
                  </span>
                </motion.div>
              </div>
            </HoloCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
