import { useState, useRef, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { certifications } from '@/data/portfolio'

function AchievementUnlock({ color, onDone }: { color: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2000)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none rounded-3xl overflow-hidden"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
    >
      <div style={{ position: 'absolute', inset: 0, background: `${color}06` }} />

      {/* Expanding rings */}
      {[0, 0.2, 0.4].map((delay, i) => (
        <motion.div key={i} className="absolute"
          style={{ border: `1px solid ${color}40`, borderRadius: '50%' }}
          initial={{ width: 20, height: 20, opacity: 0.8 }}
          animate={{ width: 200, height: 200, opacity: 0 }}
          transition={{ duration: 1.2, delay, ease: 'easeOut' }}
        />
      ))}

      <motion.div
        style={{ background: `${color}15`, border: `1px solid ${color}50`, borderRadius: 10, padding: '8px 16px', backdropFilter: 'blur(8px)' }}
        initial={{ scale: 0.6, y: 10, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.8, y: -10, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <span style={{ fontFamily: 'monospace', fontSize: 10, color, letterSpacing: '0.3em', fontWeight: 600 }}>
          ✦ ACHIEVEMENT UNLOCKED ✦
        </span>
      </motion.div>

      {/* Scanline */}
      <motion.div
        style={{ position: 'absolute', left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${color}80, transparent)` }}
        initial={{ top: '0%' }} animate={{ top: '100%' }}
        transition={{ duration: 0.9, ease: 'linear' }}
      />
    </motion.div>
  )
}

export default function Certifications() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [unlockedIdx, setUnlockedIdx] = useState<number | null>(null)
  const [shownUnlocks, setShownUnlocks] = useState<Set<number>>(new Set())

  return (
    <section id="certifications" className="relative py-32 px-6 md:px-12 lg:px-24">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #22d3ee, transparent 70%)', filter: 'blur(80px)' }} />
      <div className="max-w-5xl mx-auto" ref={ref}>
        <div className="flex items-center gap-4 mb-4">
          <motion.p className="section-label"
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
            Certifications
          </motion.p>
          <motion.span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(34,211,153,0.5)', letterSpacing: '0.2em' }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}>
            CREDENTIALS
          </motion.span>
        </div>
        <motion.h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" style={{ color: '#f0f0f8' }}
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
          Professional Credentials
        </motion.h2>
        <motion.p className="text-base mb-16 max-w-xl" style={{ color: '#6b6b7a' }}
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.15 }}>
          Industry-recognized certifications validating expertise in cloud and data engineering.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, i) => (
            <motion.div key={cert.id}
              className="group relative p-8 rounded-3xl overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)' }}
              initial={{ opacity: 0, scale: 0.92, y: 24, filter: 'blur(8px)' }}
              animate={inView ? { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, borderColor: 'rgba(34,211,238,0.3)', boxShadow: '0 24px 60px rgba(0,0,0,0.4), 0 0 40px rgba(34,211,238,0.08)' }}
              onHoverStart={() => {
                if (!shownUnlocks.has(i)) {
                  setUnlockedIdx(i)
                  setShownUnlocks(prev => new Set([...prev, i]))
                }
              }}
            >
              <AnimatePresence>
                {unlockedIdx === i && (
                  <AchievementUnlock key={i} color="#22d3ee" onDone={() => setUnlockedIdx(null)} />
                )}
              </AnimatePresence>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'linear-gradient(135deg, rgba(34,211,238,0.03), transparent)' }} />

              {/* Scan line on hover */}
              <motion.div
                className="absolute left-0 right-0 h-px pointer-events-none opacity-0 group-hover:opacity-100"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.5), transparent)' }}
                animate={{ top: ['0%', '100%'] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
              />

              <div className="relative mb-6">
                <motion.div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black relative"
                  style={{ background: 'linear-gradient(135deg, #4285F4, #34A853)', boxShadow: '0 8px 30px rgba(66,133,244,0.3)' }}
                  animate={{ boxShadow: ['0 8px 30px rgba(66,133,244,0.3)', '0 8px 44px rgba(66,133,244,0.55)', '0 8px 30px rgba(66,133,244,0.3)'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  whileHover={{ scale: 1.08, rotate: -3 }}>
                  G
                  {/* Achievement star */}
                  <motion.div
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                    style={{ background: '#fbbf24', boxShadow: '0 0 8px rgba(251,191,36,0.5)' }}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
                    ★
                  </motion.div>
                </motion.div>
              </div>

              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 rounded-md text-xs font-medium"
                    style={{ background: 'rgba(34,211,238,0.1)', color: '#22d3ee', border: '1px solid rgba(34,211,238,0.2)' }}>
                    Professional
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-xs"
                    style={{ fontFamily: 'monospace', fontSize: 9, background: 'rgba(52,211,153,0.08)', color: 'rgba(52,211,153,0.7)', letterSpacing: '0.1em' }}>
                    VERIFIED
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-1" style={{ color: '#f0f0f8' }}>{cert.name}</h3>
                <p className="text-sm mb-4" style={{ color: '#6b6b7a' }}>Issued by {cert.issuer}</p>
                <p className="text-sm leading-relaxed mb-5" style={{ color: '#5a5a6a' }}>{cert.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {cert.skills.map(s => (
                    <span key={s} className="skill-tag" style={{ fontSize: 11 }}>{s}</span>
                  ))}
                </div>
                <a href={cert.verify} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium group/link"
                  style={{ color: '#22d3ee' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = '0.8'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = '1'}>
                  <span>Verify Credential</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
