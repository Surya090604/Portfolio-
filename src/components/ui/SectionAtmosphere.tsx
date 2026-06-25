import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ZoneEvent {
  id: number
  zone: string
  label: string
  color: string
}

const ZONE_MAP: Record<string, { label: string; color: string; code: string }> = {
  home:           { label: 'AI CORE',          color: '#4f8ef7', code: '01' },
  about:          { label: 'ENGINEER PROFILE',  color: '#60a5fa', code: '02' },
  experience:     { label: 'MISSION HISTORY',   color: '#a78bfa', code: '03' },
  projects:       { label: 'PROJECT ARCHIVE',   color: '#4f8ef7', code: '04' },
  research:       { label: 'RESEARCH LAB',      color: '#c084fc', code: '05' },
  skills:         { label: 'SKILL MATRIX',      color: '#22d3ee', code: '06' },
  certifications: { label: 'CREDENTIALS',       color: '#34d399', code: '07' },
  achievements:   { label: 'ACHIEVEMENT LOG',   color: '#fbbf24', code: '08' },
  contact:        { label: 'MISSION TERMINAL',  color: '#f472b6', code: '09' },
}

let _evId = 0

export default function SectionAtmosphere() {
  const [event, setEvent] = useState<ZoneEvent | null>(null)
  const [edgeColor, setEdgeColor] = useState<string | null>(null)
  const shownRef = useRef<Set<string>>(new Set())

  useEffect(() => {
    const sections = Object.keys(ZONE_MAP)
    const observers: IntersectionObserver[] = []

    sections.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return

      const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting || shownRef.current.has(id)) return
          // Only trigger after initial load
          if (id === 'home') return
          shownRef.current.add(id)

          const info = ZONE_MAP[id]
          if (!info) return

          // Edge flash
          setEdgeColor(info.color)
          setTimeout(() => setEdgeColor(null), 900)

          // Zone announcement
          const evId = ++_evId
          setEvent({ id: evId, zone: info.code, label: info.label, color: info.color })
          setTimeout(() => setEvent(prev => prev?.id === evId ? null : prev), 2200)
        })
      }, { threshold: 0.25 })

      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [])

  return (
    <>
      {/* Screen edge color bleed */}
      <AnimatePresence>
        {edgeColor && (
          <motion.div
            key={edgeColor + Date.now()}
            className="fixed inset-0 pointer-events-none z-[150]"
            style={{
              background: `radial-gradient(ellipse at center, transparent 50%, ${edgeColor}18 100%)`,
              boxShadow: `inset 0 0 80px ${edgeColor}22, inset 0 0 120px ${edgeColor}10`,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
        )}
      </AnimatePresence>

      {/* Zone announcement — top center */}
      <AnimatePresence>
        {event && (
          <motion.div
            key={event.id}
            className="fixed top-8 left-1/2 z-[400] pointer-events-none"
            style={{ transform: 'translateX(-50%)' }}
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: 'rgba(8,8,20,0.88)',
              border: `1px solid ${event.color}30`,
              borderRadius: 10,
              padding: '8px 18px',
              backdropFilter: 'blur(20px)',
              boxShadow: `0 0 30px ${event.color}12`,
            }}>
              {/* Scanning line */}
              <motion.div style={{ width: 3, height: 24, background: event.color, borderRadius: 2 }}
                animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 0.5, repeat: 3 }} />

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 1 }}>
                  <span style={{ fontFamily: 'monospace', fontSize: 8, color: `${event.color}99`, letterSpacing: '0.3em' }}>
                    ZONE-{event.zone}
                  </span>
                  <div style={{ width: 20, height: 1, background: `${event.color}40` }} />
                  <span style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.15em' }}>
                    ENTERING
                  </span>
                </div>
                <span style={{ fontFamily: 'monospace', fontSize: 12, color: 'rgba(255,255,255,0.85)', letterSpacing: '0.2em', fontWeight: 600 }}>
                  {event.label}
                </span>
              </div>

              {/* Right indicator */}
              <motion.div
                style={{ width: 6, height: 6, borderRadius: '50%', background: event.color }}
                animate={{ opacity: [1, 0.2, 1], scale: [1, 1.4, 1] }}
                transition={{ duration: 0.5, repeat: 3 }}
              />
            </div>

            {/* Scan sweep under the announcement */}
            <motion.div style={{
              position: 'absolute', bottom: -1, left: 0, right: 0, height: 1,
              background: `linear-gradient(90deg, transparent, ${event.color}60, transparent)`,
            }}
              initial={{ scaleX: 0, opacity: 1 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
