import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ZONES = [
  { id: 'home',           label: 'AI CORE',              code: 'ZONE-01', color: '#4f8ef7' },
  { id: 'about',          label: 'ENGINEER PROFILE',     code: 'ZONE-02', color: '#60a5fa' },
  { id: 'experience',     label: 'MISSION HISTORY',      code: 'ZONE-03', color: '#8b5cf6' },
  { id: 'projects',       label: 'PROJECT ARCHIVE',      code: 'ZONE-04', color: '#4f8ef7' },
  { id: 'research',       label: 'RESEARCH LAB',         code: 'ZONE-05', color: '#a78bfa' },
  { id: 'skills',         label: 'SKILL MATRIX',         code: 'ZONE-06', color: '#22d3ee' },
  { id: 'certifications', label: 'CREDENTIALS',          code: 'ZONE-07', color: '#34d399' },
  { id: 'achievements',   label: 'ACHIEVEMENT LOG',      code: 'ZONE-08', color: '#fbbf24' },
  { id: 'contact',        label: 'MISSION TERMINAL',     code: 'ZONE-09', color: '#f472b6' },
]

function useActiveSection() {
  const [active, setActive] = useState('home')
  const [scrollPct, setScrollPct] = useState(0)

  useEffect(() => {
    const update = () => {
      // Scroll percentage
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrollPct(max > 0 ? Math.round((window.scrollY / max) * 100) : 0)

      // Active section
      const ids = ZONES.map(z => z.id)
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          setActive(ids[i]); return
        }
      }
      setActive('home')
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  return { active, scrollPct }
}

export default function SectionHUD() {
  const { active, scrollPct } = useActiveSection()
  const zone = ZONES.find(z => z.id === active) ?? ZONES[0]
  const zoneIdx = ZONES.findIndex(z => z.id === active)

  return (
    <>
      {/* Left side: zone indicator */}
      <motion.div
        className="fixed left-6 top-1/2 -translate-y-1/2 z-[200] hidden lg:flex flex-col items-center gap-3"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        {/* Zone dots */}
        {ZONES.map((z, i) => {
          const isActive = z.id === active
          return (
            <button
              key={z.id}
              onClick={() => document.getElementById(z.id)?.scrollIntoView({ behavior: 'smooth' })}
              title={z.label}
              style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <motion.div
                animate={{
                  width: isActive ? 6 : 3,
                  height: isActive ? 6 : 3,
                  background: isActive ? z.color : 'rgba(255,255,255,0.15)',
                  boxShadow: isActive ? `0 0 8px ${z.color}` : 'none',
                }}
                transition={{ duration: 0.3 }}
                style={{ borderRadius: '50%' }}
              />
              {isActive && (
                <motion.div
                  style={{ position: 'absolute', borderRadius: '50%', border: `1px solid ${z.color}`, opacity: 0.4 }}
                  animate={{ width: [8, 16, 8], height: [8, 16, 8], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
            </button>
          )
        })}
      </motion.div>

      {/* Right side: zone label + progress */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          className="fixed right-6 top-1/2 -translate-y-1/2 z-[200] hidden lg:flex flex-col items-end gap-1"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 16 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <span style={{ fontFamily: 'monospace', fontSize: 8, color: zone.color, letterSpacing: '0.25em', opacity: 0.7 }}>
            {zone.code}
          </span>
          <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.12em' }}>
            {zone.label}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
            <div style={{ width: 40, height: 2, background: 'rgba(255,255,255,0.06)', borderRadius: 1, overflow: 'hidden' }}>
              <motion.div
                style={{ height: '100%', background: zone.color, borderRadius: 1 }}
                animate={{ width: scrollPct + '%' }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <span style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(255,255,255,0.18)', letterSpacing: '0.1em' }}>
              {scrollPct}%
            </span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Bottom center: zone transition flash */}
      <AnimatePresence>
        <motion.div
          key={active + '-flash'}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg"
          style={{ background: 'rgba(8,8,16,0.7)', border: `1px solid ${zone.color}20`, backdropFilter: 'blur(8px)' }}
          initial={{ opacity: 0, y: 8, scale: 0.95 }}
          animate={{ opacity: 0.6, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.35 }}
        >
          <div style={{ width: 4, height: 4, borderRadius: '50%', background: zone.color }} />
          <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.18em' }}>
            {zone.code} — {zone.label}
          </span>
        </motion.div>
      </AnimatePresence>
    </>
  )
}
