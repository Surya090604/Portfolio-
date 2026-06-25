import { useEffect, useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'

interface Trail {
  x: number; y: number; id: number; opacity: number; size: number; hue: number
}

let trailId = 0

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -200, y: -200 })
  const [dotPos, setDotPos] = useState({ x: -200, y: -200 })
  const [hovering, setHovering] = useState(false)
  const [clicking, setClicking] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [cursorType, setCursorType] = useState<'default' | 'link' | 'text'>('default')
  const [trail, setTrail] = useState<Trail[]>([])
  const rafRef = useRef<number>(0)
  const targetPos = useRef({ x: -200, y: -200 })
  const trailTimerRef = useRef<number>(0)

  const addTrail = useCallback((x: number, y: number) => {
    const id = ++trailId
    const hue = 215 + Math.random() * 55
    const size = 2 + Math.random() * 3
    setTrail(prev => [...prev.slice(-18), { x, y, id, opacity: 1, size, hue }])
    setTimeout(() => {
      setTrail(prev => prev.filter(t => t.id !== id))
    }, 500)
  }, [])

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    document.documentElement.style.cursor = 'none'

    const onMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY }
      setDotPos({ x: e.clientX, y: e.clientY })

      // Throttle trail
      if (Date.now() - trailTimerRef.current > 35) {
        addTrail(e.clientX, e.clientY)
        trailTimerRef.current = Date.now()
      }

      const target = e.target as HTMLElement
      if (target.tagName === 'A' || target.closest('a') || target.tagName === 'BUTTON' || target.closest('button')) {
        setCursorType('link'); setHovering(true)
      } else if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        setCursorType('text'); setHovering(false)
      } else {
        setCursorType('default'); setHovering(false)
      }
    }

    const animate = () => {
      setPos(prev => ({
        x: prev.x + (targetPos.current.x - prev.x) * 0.14,
        y: prev.y + (targetPos.current.y - prev.y) * 0.14,
      }))
      rafRef.current = requestAnimationFrame(animate)
    }

    const onMouseDown = () => setClicking(true)
    const onMouseUp = () => setClicking(false)
    const onLeave = () => setHidden(true)
    const onEnter = () => setHidden(false)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      document.documentElement.style.cursor = ''
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      cancelAnimationFrame(rafRef.current)
    }
  }, [addTrail])

  const ringSize = clicking ? 24 : hovering ? 48 : cursorType === 'text' ? 4 : 34
  const ringColor = cursorType === 'link' ? 'rgba(139,92,246,0.85)' : clicking ? 'rgba(79,142,247,1)' : 'rgba(255,255,255,0.45)'

  return (
    <>
      {/* Trail particles */}
      {trail.map((t, i) => (
        <div key={t.id} className="fixed pointer-events-none" style={{
          left: t.x, top: t.y, zIndex: 99996,
          width: t.size, height: t.size, marginLeft: -t.size / 2, marginTop: -t.size / 2,
          borderRadius: '50%',
          background: `hsla(${t.hue}, 80%, 70%, ${(i / trail.length) * 0.4})`,
          filter: 'blur(1px)',
          transform: `scale(${i / trail.length})`,
          transition: 'opacity 0.5s ease',
        }} />
      ))}

      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99997]"
        style={{ width: ringSize, height: ringSize, x: pos.x - ringSize / 2, y: pos.y - ringSize / 2, opacity: hidden ? 0 : 1 }}
        animate={{ width: ringSize, height: ringSize, opacity: hidden ? 0 : 1 }}
        transition={{ width: { duration: 0.2 }, height: { duration: 0.2 }, opacity: { duration: 0.15 } }}
      >
        <div style={{
          width: '100%', height: '100%', borderRadius: '50%',
          border: `1.5px solid ${ringColor}`,
          transition: 'border-color 0.2s ease',
          boxShadow: cursorType === 'link' ? '0 0 12px rgba(139,92,246,0.3)' : clicking ? '0 0 16px rgba(79,142,247,0.5)' : 'none',
        }} />
      </motion.div>

      {/* Inner dot */}
      <div className="fixed top-0 left-0 pointer-events-none z-[99999]"
        style={{
          width: cursorType === 'text' ? 2 : 5,
          height: cursorType === 'text' ? 16 : 5,
          borderRadius: cursorType === 'text' ? 1 : '50%',
          background: cursorType === 'link' ? 'linear-gradient(135deg, #4f8ef7, #8b5cf6)' : 'rgba(255,255,255,0.9)',
          transform: `translate(${dotPos.x - (cursorType === 'text' ? 1 : 2.5)}px, ${dotPos.y - (cursorType === 'text' ? 8 : 2.5)}px)`,
          opacity: hidden ? 0 : 1,
          transition: 'background 0.2s ease, opacity 0.15s ease, width 0.15s ease, height 0.15s ease',
          boxShadow: cursorType === 'link' ? '0 0 8px rgba(79,142,247,0.6)' : 'none',
        }}
      />

      {/* Click ripple */}
      {clicking && (
        <motion.div
          className="fixed pointer-events-none z-[99998]"
          style={{ borderRadius: '50%', border: '1px solid rgba(79,142,247,0.6)', top: dotPos.y, left: dotPos.x }}
          initial={{ width: 0, height: 0, x: 0, y: 0, opacity: 0.8 }}
          animate={{ width: 40, height: 40, x: -20, y: -20, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      )}
    </>
  )
}
