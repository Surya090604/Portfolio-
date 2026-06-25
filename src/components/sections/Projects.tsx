import { useRef, useState, useEffect } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import { projects } from '@/data/portfolio'
import MagneticButton from '@/components/ui/MagneticButton'
import ProjectModal from '@/components/ui/ProjectModal'

function TiltCard({ children, className, style, accentColor, onClick }: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties; accentColor?: string; onClick?: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 25 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 25 })
  const glowX = useTransform(x, [-0.5, 0.5], ['0%', '100%'])
  const glowY = useTransform(y, [-0.5, 0.5], ['0%', '100%'])

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current!.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.div ref={ref} className={className}
      style={{ ...style, rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      onMouseMove={handleMove} onMouseLeave={handleLeave} onClick={onClick}
      whileHover={{ boxShadow: '0 30px 80px rgba(0,0,0,0.55)' }} transition={{ duration: 0.3 }}>
      <motion.div className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background: useTransform([glowX, glowY],
            ([gx, gy]) => 'radial-gradient(circle at ' + gx + ' ' + gy + ', ' + (accentColor ?? 'rgba(79,142,247,0.06)') + ', transparent 60%)'),
          zIndex: 0,
        }} />
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </motion.div>
  )
}

function TechTag({ label, accentColor, delay }: { label: string; accentColor: string; delay: number }) {
  return (
    <motion.span className="skill-tag"
      initial={{ opacity: 0, scale: 0.8, y: 4 }} animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.3, ease: 'easeOut' }}
      whileHover={{ color: accentColor, borderColor: accentColor + '50', background: accentColor + '10', y: -2 }}>
      {label}
    </motion.span>
  )
}

function MissionUnlockBadge({ accentColor }: { accentColor: string }) {
  const [shown, setShown] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setShown(false), 1800)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center z-20 rounded-2xl overflow-hidden pointer-events-none"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div style={{ position: 'absolute', inset: 0, background: `${accentColor}08` }} />
          <motion.div
            style={{
              border: `1px solid ${accentColor}60`, borderRadius: 8, padding: '6px 14px',
              background: `${accentColor}12`, backdropFilter: 'blur(8px)',
            }}
            initial={{ scale: 0.7, y: 10, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, y: -10, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <span style={{ fontFamily: 'monospace', fontSize: 10, color: accentColor, letterSpacing: '0.25em' }}>
              ◈ MISSION UNLOCKED ◈
            </span>
          </motion.div>
          <motion.div
            style={{ position: 'absolute', left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${accentColor}80, transparent)` }}
            initial={{ top: '0%' }} animate={{ top: '100%' }}
            transition={{ duration: 0.8, ease: 'linear' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ProjectCard({ project, i, inView, onSelect }: { project: typeof projects[0]; i: number; inView: boolean; onSelect: (p: typeof projects[0]) => void }) {
  const hasEnteredRef = useRef(false)
  const [showUnlock, setShowUnlock] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const cardInView = useInView(cardRef, { once: true, margin: '-60px' })

  useEffect(() => {
    if (cardInView && !hasEnteredRef.current) {
      hasEnteredRef.current = true
      setTimeout(() => setShowUnlock(true), 300 + i * 120)
    }
  }, [cardInView, i])

  return (
    <motion.div ref={cardRef}
      initial={{ opacity: 0, y: 50, scale: 0.96, rotateX: 6 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : {}}
      transition={{ duration: 0.75, delay: 0.15 + i * 0.14, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1200 }}>
      <TiltCard
        accentColor={project.accentColor + '18'} onClick={() => onSelect(project)}
        className="h-full rounded-2xl overflow-hidden relative"
        style={{ background: 'rgba(13,13,22,0.85)', border: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer' }}>
        {showUnlock && <MissionUnlockBadge accentColor={project.accentColor} />}
        <div className="h-px" style={{ background: 'linear-gradient(90deg, ' + project.accentColor + ', transparent)' }} />
        <div className="p-7">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-lg text-xs font-semibold"
                style={{ background: project.accentColor + '15', color: project.accentColor, border: '1px solid ' + project.accentColor + '30' }}>
                {project.badge}
              </span>
              <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(255,255,255,0.18)', letterSpacing: '0.1em' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            {project.github && (
              <MagneticButton strength={0.25}>
                <a href={project.github} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center rounded-lg"
                  style={{ background: 'rgba(255,255,255,0.04)', color: '#4a4a5a' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#f0f0f8')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#4a4a5a')}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              </MagneticButton>
            )}
          </div>
          <h3 className="text-xl font-bold mb-1 leading-snug" style={{ color: '#f0f0f8' }}>{project.title}</h3>
          <p className="text-sm mb-4" style={{ color: '#4a4a5a' }}>{project.subtitle}</p>
          <p className="text-sm leading-relaxed mb-5" style={{ color: '#8b8b9a' }}>{project.description}</p>
          {'metrics' in project && project.metrics && (
            <div className="grid grid-cols-3 gap-3 mb-5 p-4 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
              {project.metrics.slice(0, 3).map(m => (
                <div key={m.label} className="text-center">
                  <p className="text-lg font-bold" style={{ color: project.accentColor }}>{m.value}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#3a3a4a' }}>{m.label}</p>
                </div>
              ))}
            </div>
          )}
          <div className="space-y-2.5 mb-5">
            {[{ label: 'Problem', text: project.problem, color: '#fb7185' }, { label: 'Solution', text: project.solution, color: '#34d399' }].map(({ label, text, color }) => (
              <div key={label} className="flex gap-3">
                <span className="text-xs font-bold shrink-0 mt-0.5 w-14" style={{ color, fontFamily: 'monospace', letterSpacing: '0.05em' }}>{label}</span>
                <p className="text-xs leading-relaxed" style={{ color: '#5a5a6a' }}>{text}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t, ti) => <TechTag key={t} label={t} accentColor={project.accentColor} delay={ti * 0.04} />)}
          </div>
        </div>
      </TiltCard>
    </motion.div>
  )
}

function SmallCard({ project, i, inView }: { project: typeof projects[0]; i: number; inView: boolean }) {
  return (
    <motion.div key={project.id}
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: 0.4 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}>
      <TiltCard accentColor={project.accentColor + '12'} className="h-full p-6 rounded-2xl"
        style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <span className="inline-block px-2.5 py-1 rounded-md text-xs font-medium mb-2"
              style={{ background: project.accentColor + '12', color: project.accentColor }}>{project.badge}</span>
            <h3 className="text-base font-semibold" style={{ color: '#f0f0f8' }}>{project.title}</h3>
            <p className="text-xs mt-0.5" style={{ color: '#4a4a5a' }}>{project.subtitle}</p>
          </div>
          <div className="flex gap-2 shrink-0">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="w-7 h-7 flex items-center justify-center rounded-lg"
                style={{ background: 'rgba(255,255,255,0.04)', color: '#4a4a5a' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#f0f0f8')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#4a4a5a')}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            )}
            {'demo' in project && project.demo && (
              <a href={project.demo as string} target="_blank" rel="noopener noreferrer"
                className="w-7 h-7 flex items-center justify-center rounded-lg"
                style={{ background: 'rgba(255,255,255,0.04)', color: '#4a4a5a' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#f0f0f8')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#4a4a5a')}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            )}
          </div>
        </div>
        <p className="text-xs leading-relaxed mb-4" style={{ color: '#5a5a6a' }}>{project.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((t, ti) => <TechTag key={t} label={t} accentColor={project.accentColor} delay={ti * 0.03} />)}
        </div>
      </TiltCard>
    </motion.div>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const featured = projects.filter(p => p.featured)
  const others = projects.filter(p => !p.featured)

  return (
    <section id="projects" className="relative py-32 px-6 md:px-12 lg:px-24">
      <div className="absolute right-0 bottom-0 w-96 h-96 opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #4f8ef7, transparent 70%)', filter: 'blur(80px)' }} />
      <div className="max-w-6xl mx-auto" ref={ref}>
        <div className="flex items-center gap-4 mb-4">
          <motion.p className="section-label"
            initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5 }}>
            Projects
          </motion.p>
          <motion.span
            style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(79,142,247,0.5)', letterSpacing: '0.2em' }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}>
            PROJECT ARCHIVE
          </motion.span>
        </div>
        <motion.h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" style={{ color: '#f0f0f8' }}
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>
          Things I Have Built
        </motion.h2>
        <motion.p className="text-base mb-16 max-w-xl" style={{ color: '#6b6b7a' }}
          initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.18 }}>
          From IEEE-published research to production web platforms and healthcare ML systems.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {featured.map((project, i) => <ProjectCard key={project.id} project={project} i={i} inView={inView} onSelect={setSelectedProject} />)}
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {others.map((project, i) => <SmallCard key={project.id} project={project} i={i} inView={inView} />)}
        </div>
      </div>
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
