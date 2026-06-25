import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import MagneticButton from '@/components/ui/MagneticButton'
import { personal } from '@/data/portfolio'

const ROLES = [
  'Data & AI Engineer',
  'ML Systems Builder',
  'Cloud Architect',
  'Security Researcher',
  'IEEE Published Author',
]

function TypewriterRole() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [phase, setPhase] = useState<'typing' | 'pause' | 'erasing'>('typing')

  useEffect(() => {
    const role = ROLES[roleIdx]
    let timeout: ReturnType<typeof setTimeout>
    if (phase === 'typing') {
      if (displayed.length < role.length) {
        timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 50)
      } else {
        timeout = setTimeout(() => setPhase('pause'), 2000)
      }
    } else if (phase === 'pause') {
      timeout = setTimeout(() => setPhase('erasing'), 300)
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 28)
      } else {
        setRoleIdx((roleIdx + 1) % ROLES.length); setPhase('typing')
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, phase, roleIdx])

  return (
    <span>
      {displayed}
      <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }} style={{ color: '#4f8ef7' }}>|</motion.span>
    </span>
  )
}

function FloatingBadge({ children, style, delay = 0, color = '#4f8ef7' }: {
  children: React.ReactNode; style?: React.CSSProperties; delay?: number; color?: string
}) {
  return (
    <motion.div
      className="absolute px-3 py-1.5 rounded-xl text-xs font-medium pointer-events-none select-none hidden md:block"
      style={{ background: color + '12', border: '1px solid ' + color + '28', color, backdropFilter: 'blur(8px)', ...style }}
      initial={{ opacity: 0, scale: 0.8, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3 + delay, repeat: Infinity, ease: 'easeInOut', delay: delay * 0.5 }}>
        {children}
      </motion.div>
    </motion.div>
  )
}

// HUD corner element
function HUDCorner({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) {
  const isTop = pos.startsWith('t'), isLeft = pos.endsWith('l')
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        top: isTop ? 32 : undefined, bottom: !isTop ? 32 : undefined,
        left: isLeft ? 32 : undefined, right: !isLeft ? 32 : undefined,
        width: 40, height: 40,
        borderTop: isTop ? '1px solid rgba(79,142,247,0.35)' : undefined,
        borderBottom: !isTop ? '1px solid rgba(79,142,247,0.35)' : undefined,
        borderLeft: isLeft ? '1px solid rgba(79,142,247,0.35)' : undefined,
        borderRight: !isLeft ? '1px solid rgba(79,142,247,0.35)' : undefined,
      }}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.5 }}
    />
  )
}

function SystemStatus() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const iv = setInterval(() => setTick(t => t + 1), 1800)
    return () => clearInterval(iv)
  }, [])
  const metrics = [
    { label: 'CPU', value: (42 + Math.sin(tick) * 8).toFixed(0) + '%' },
    { label: 'MEM', value: (67 + Math.cos(tick * 0.7) * 5).toFixed(0) + '%' },
    { label: 'NET', value: 'OK' },
  ]
  return (
    <motion.div
      className="hidden lg:flex items-center gap-4"
      style={{ position: 'absolute', bottom: 40, right: 40 }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.6 }}
    >
      {metrics.map(m => (
        <div key={m.label} style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.12em', marginBottom: 2 }}>{m.label}</div>
          <div style={{ fontFamily: 'monospace', fontSize: 10, color: 'rgba(79,142,247,0.55)', letterSpacing: '0.1em' }}>{m.value}</div>
        </div>
      ))}
    </motion.div>
  )
}

function CoordDisplay() {
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const h = (e: MouseEvent) => setCoords({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', h)
    return () => window.removeEventListener('mousemove', h)
  }, [])
  return (
    <motion.div
      className="hidden lg:block"
      style={{ position: 'absolute', bottom: 40, left: 40, fontFamily: 'monospace', fontSize: 9, color: 'rgba(255,255,255,0.18)', letterSpacing: '0.12em' }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.6 }}
    >
      X:{String(coords.x).padStart(4, '0')} Y:{String(coords.y).padStart(4, '0')}
    </motion.div>
  )
}

export default function Hero({ onInterviewOpen }: { onInterviewOpen?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 })
  const orb1X = useTransform(springX, v => v * 0.4)
  const orb1Y = useTransform(springY, v => v * 0.4)
  const orb2X = useTransform(springX, v => v * -0.25)
  const orb2Y = useTransform(springY, v => v * -0.25)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      mouseX.set((e.clientX - rect.left - rect.width / 2) / rect.width * 100)
      mouseY.set((e.clientY - rect.top - rect.height / 2) / rect.height * 100)
    }
    el.addEventListener('mousemove', handleMove)
    return () => el.removeEventListener('mousemove', handleMove)
  }, [mouseX, mouseY])

  return (
    <section id="home" ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 md:px-12 lg:px-24">

      {/* HUD corners */}
      <HUDCorner pos="tl" /><HUDCorner pos="tr" /><HUDCorner pos="bl" /><HUDCorner pos="br" />
      <CoordDisplay />
      <SystemStatus />

      {/* Reactive glow orbs */}
      <motion.div className="absolute w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(79,142,247,0.13) 0%, transparent 70%)', filter: 'blur(60px)', x: orb1X, y: orb1Y, top: '50%', left: '50%', translateX: '-50%', translateY: '-50%' }} />
      <motion.div className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)', filter: 'blur(80px)', x: orb2X, y: orb2Y, top: '50%', left: '50%', translateX: '-50%', translateY: '-50%' }} />

      {/* Floating badges */}
      <FloatingBadge style={{ top: '22%', left: '7%' }} delay={1.2} color="#4f8ef7">🧠 Neural Networks</FloatingBadge>
      <FloatingBadge style={{ top: '30%', right: '6%' }} delay={1.5} color="#8b5cf6">☁️ Cloud Architecture</FloatingBadge>
      <FloatingBadge style={{ bottom: '28%', left: '5%' }} delay={1.8} color="#22d3ee">🔐 Cyber Security</FloatingBadge>
      <FloatingBadge style={{ bottom: '22%', right: '7%' }} delay={2.0} color="#34d399">📄 IEEE Published</FloatingBadge>

      {/* Scanning line effect */}
      <motion.div
        className="absolute left-0 right-0 pointer-events-none"
        style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(79,142,247,0.15), transparent)', zIndex: 2 }}
        animate={{ top: ['0%', '100%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear', repeatDelay: 4 }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* System booting badge */}
        <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
          style={{ background: 'rgba(79,142,247,0.08)', border: '1px solid rgba(79,142,247,0.2)', backdropFilter: 'blur(8px)' }}
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="w-2 h-2 rounded-full" style={{ background: '#22d3ee' }}
            animate={{ opacity: [1, 0.3, 1], scale: [1, 1.4, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
          <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#60a5fa', letterSpacing: '0.12em' }}>
            BITS PILANI · AI &amp; CLOUD ENGINEER · ONLINE
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 leading-none"
          initial={{ opacity: 0, y: 40, filter: 'blur(20px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
          <span style={{
            background: 'linear-gradient(135deg, #f0f0f8 0%, #c4c4d0 35%, #f0f0f8 55%, #a78bfa 80%, #60a5fa 100%)',
            backgroundSize: '200% auto', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            animation: 'shimmerText 6s linear infinite',
          }}>
            Surya Karthikeya
          </span>
          <br />
          <span style={{ color: '#f0f0f8' }}>Varma</span>
        </motion.h1>

        {/* Typewriter role */}
        <motion.p className="text-xl md:text-3xl font-light mb-6 h-9" style={{ color: '#8b8b9a' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.4 }}>
          <TypewriterRole />
        </motion.p>

        {/* Bio */}
        <motion.p className="text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed" style={{ color: '#6b6b7a' }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}>
          Building production AI systems, cloud infrastructure, and security frameworks.
          IEEE-published researcher from BITS Pilani — Google Cloud Certified.
        </motion.p>

        {/* CTA buttons */}
        <motion.div className="flex flex-wrap items-center justify-center gap-4 mb-20"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}>
          <MagneticButton strength={0.4}>
            <motion.button
              onClick={() => onInterviewOpen?.()}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'linear-gradient(135deg,rgba(139,92,246,0.2),rgba(79,142,247,0.2))',
                border: '1px solid rgba(139,92,246,0.4)',
                borderRadius: 14,
                padding: '14px 28px',
                fontWeight: 700,
                fontSize: 14,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                color: '#c4b5fd',
                boxShadow: '0 0 30px rgba(139,92,246,0.2), 0 0 60px rgba(139,92,246,0.08)',
                position: 'relative',
                overflow: 'hidden',
              }}>
              <motion.div
                style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(139,92,246,0.15),rgba(79,142,247,0.15))', opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
              />
              <motion.span animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 3 }}>🤖</motion.span>
              <span style={{ position: 'relative' }}>Interview Me</span>
              <motion.div
                style={{ position: 'absolute', top: 0, left: '-100%', width: '60%', height: '100%',
                  background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)',
                  skewX: '-20deg' }}
                animate={{ left: ['-100%', '200%'] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 4 }}
              />
            </motion.button>
          </MagneticButton>

          <MagneticButton strength={0.4}>
            <a href="#projects"
              className="relative inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-sm overflow-hidden group"
              style={{ background: 'linear-gradient(135deg, #3b82f6, #6d28d9)', color: '#ffffff', boxShadow: '0 0 30px rgba(79,142,247,0.35)' }}
              onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}>
              <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.15), transparent)' }} />
              <span className="relative">View Projects</span>
              <svg className="relative" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </a>
          </MagneticButton>

          <MagneticButton strength={0.4}>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#c4c4d0' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(79,142,247,0.35)'; (e.currentTarget as HTMLElement).style.color = '#60a5fa' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; (e.currentTarget as HTMLElement).style.color = '#c4c4d0' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
              Resume
            </a>
          </MagneticButton>

          <MagneticButton strength={0.4}>
            <a href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#c4c4d0' }}
              onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(139,92,246,0.35)'; (e.currentTarget as HTMLElement).style.color = '#a78bfa' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; (e.currentTarget as HTMLElement).style.color = '#c4c4d0' }}>
              Let&apos;s Talk
            </a>
          </MagneticButton>
        </motion.div>

        {/* Quick stats */}
        <motion.div className="flex flex-wrap items-center justify-center gap-8"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.9 }}>
          {[
            { value: '3+', label: 'Years Building' },
            { value: 'IEEE', label: 'Published' },
            { value: 'GCP', label: 'Certified' },
            { value: '10+', label: 'Projects' },
          ].map((stat, i) => (
            <motion.div key={stat.label} className="text-center"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95 + i * 0.08, duration: 0.5 }}>
              <p className="text-2xl font-black mb-0.5"
                style={{ background: 'linear-gradient(135deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {stat.value}
              </p>
              <p style={{ fontSize: 10, color: '#2a2a3a', fontFamily: 'monospace', letterSpacing: '0.12em' }}>{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.6 }}>
        <p style={{ fontSize: 9, color: '#2a2a3a', letterSpacing: '0.2em', fontFamily: 'monospace' }}>SCROLL</p>
        <motion.div className="w-px h-12 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <motion.div className="w-full rounded-full" style={{ background: 'linear-gradient(180deg, #4f8ef7, transparent)', height: '50%' }}
            animate={{ y: ['0%', '200%'] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }} />
        </motion.div>
        <motion.svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2a2a3a" strokeWidth="2"
          animate={{ y: [0, 4, 0] }} transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}>
          <polyline points="6 9 12 15 18 9" />
        </motion.svg>
      </motion.div>
    </section>
  )
}
