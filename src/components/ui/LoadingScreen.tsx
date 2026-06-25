import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  onComplete: () => void
}

const BOOT_SEQUENCE = [
  { msg: 'BIOS POST... OK', delay: 0 },
  { msg: 'Initializing neural substrate...', delay: 280 },
  { msg: 'Loading transformer weights [████████░░] 82%', delay: 520 },
  { msg: 'Loading transformer weights [██████████] 100%', delay: 680 },
  { msg: 'Mounting cloud interfaces... AWS ✓  GCP ✓', delay: 860 },
  { msg: 'Deploying security protocols... ACTIVE', delay: 1020 },
  { msg: 'Compiling inference engine... OK', delay: 1200 },
  { msg: 'Connecting data pipelines... OK', delay: 1360 },
  { msg: 'IEEE publication verified... [DOI: 10.1109/...]', delay: 1520 },
  { msg: 'SYSTEM READY — Welcome, Visitor.', delay: 1720 },
]

const HEX_CHARS = '0123456789ABCDEF'
function rh(len = 1) {
  return Array.from({ length: len }, () => HEX_CHARS[Math.floor(Math.random() * 16)]).join('')
}

function HexStream() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const cols = Math.floor(canvas.width / 22)
    const drops: number[] = Array(cols).fill(0).map(() => Math.random() * -80)
    const speeds: number[] = Array(cols).fill(0).map(() => 0.3 + Math.random() * 0.5)
    const bright: number[] = Array(cols).fill(0).map(() => 0.3 + Math.random() * 0.7)
    let raf: number
    const draw = () => {
      ctx.fillStyle = 'rgba(8,8,16,0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.font = '11px monospace'
      for (let i = 0; i < cols; i++) {
        if (Math.random() > 0.96) {
          const y = drops[i] * 22
          ctx.fillStyle = `rgba(79,142,247,${bright[i] * 0.3})`
          ctx.fillText(rh(), i * 22, y)
          ctx.fillStyle = `rgba(139,92,246,${bright[i] * 0.6})`
          ctx.fillText(rh(), i * 22, y - 22)
          drops[i] += speeds[i]
          if (drops[i] * 22 > canvas.height && Math.random() > 0.97) drops[i] = -Math.random() * 40
        }
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.35, pointerEvents: 'none' }} />
}

function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    canvas.width = 360; canvas.height = 360
    const CX = 180, CY = 180
    type N = { x: number; y: number; tx: number; ty: number; opacity: number; hue: number; r: number; born: number; pulse: number }
    const nodes: N[] = [{ x: CX, y: CY, tx: CX, ty: CY, opacity: 0, hue: 225, r: 5, born: 0, pulse: 0 }]
    const rings = [{ count: 6, radius: 55, delay: 10 }, { count: 10, radius: 100, delay: 24 }, { count: 14, radius: 145, delay: 42 }, { count: 8, radius: 170, delay: 60 }]
    let ni = 1
    for (const ring of rings) {
      for (let i = 0; i < ring.count; i++) {
        const angle = (i / ring.count) * Math.PI * 2 - Math.PI / 2
        nodes.push({ x: CX, y: CY, tx: CX + Math.cos(angle) * ring.radius, ty: CY + Math.sin(angle) * ring.radius, opacity: 0, hue: 210 + (i / ring.count) * 80, r: ni < 7 ? 3.5 : ni < 17 ? 2.5 : 2, born: ring.delay + i * 2.5, pulse: Math.random() * Math.PI * 2 })
        ni++
      }
    }
    let frame = 0; let raf: number
    const draw = () => {
      ctx.clearRect(0, 0, 360, 360); frame++
      for (const n of nodes) {
        if (frame < n.born) continue
        const t = Math.min((frame - n.born) / 22, 1)
        const e = 1 - Math.pow(1 - t, 3)
        n.x = CX + (n.tx - CX) * e; n.y = CY + (n.ty - CY) * e
        n.opacity = Math.min((frame - n.born) / 12, 1); n.pulse += 0.035
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          if (a.opacity < 0.05 || b.opacity < 0.05) continue
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d > 95) continue
          const alpha = Math.min(a.opacity, b.opacity) * (1 - d / 95) * 0.45
          const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
          g.addColorStop(0, `hsla(${a.hue},80%,65%,${alpha})`); g.addColorStop(1, `hsla(${b.hue},80%,65%,${alpha})`)
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = g; ctx.lineWidth = 0.8; ctx.stroke()
        }
      }
      for (const n of nodes) {
        if (n.opacity < 0.01) continue
        const pf = 1 + Math.sin(n.pulse) * 0.25
        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 8 * pf)
        g.addColorStop(0, `hsla(${n.hue},85%,70%,${n.opacity * 0.5})`); g.addColorStop(0.5, `hsla(${n.hue},80%,65%,${n.opacity * 0.15})`); g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 8 * pf, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill()
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fillStyle = `hsla(${n.hue},90%,85%,${n.opacity})`; ctx.fill()
      }
      const cg = ctx.createRadialGradient(CX, CY, 0, CX, CY, 30)
      cg.addColorStop(0, `rgba(79,142,247,${0.2 + Math.sin(frame * 0.03) * 0.1})`); cg.addColorStop(1, 'rgba(79,142,247,0)')
      ctx.beginPath(); ctx.arc(CX, CY, 30, 0, Math.PI * 2); ctx.fillStyle = cg; ctx.fill()
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <canvas ref={canvasRef} width={360} height={360} style={{ width: 220, height: 220, opacity: 0.95 }} />
}

export default function LoadingScreen({ onComplete }: Props) {
  const [progress, setProgress] = useState(0)
  const [visibleLines, setVisibleLines] = useState<number[]>([])
  const [visible, setVisible] = useState(true)
  const [phase, setPhase] = useState<'boot' | 'ready'>('boot')
  const [scanY, setScanY] = useState(0)

  useEffect(() => {
    let pos = 0
    const iv = setInterval(() => { pos = (pos + 1.5) % 100; setScanY(pos) }, 16)
    return () => clearInterval(iv)
  }, [])

  useEffect(() => {
    const progressSteps = [10, 22, 38, 52, 64, 75, 84, 91, 97, 100]
    const timers: ReturnType<typeof setTimeout>[] = []
    BOOT_SEQUENCE.forEach((item, i) => {
      timers.push(setTimeout(() => { setVisibleLines(prev => [...prev, i]); setProgress(progressSteps[i]) }, item.delay))
    })
    timers.push(setTimeout(() => {
      setPhase('ready')
      setTimeout(() => {
        setVisible(false)
        setTimeout(onComplete, 350)
      }, 1100)
    }, 2100))
    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: '#080810' }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(12px)' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <HexStream />

          {/* Scanline */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
            <div style={{
              position: 'absolute', left: 0, right: 0, height: '2px',
              background: 'linear-gradient(90deg, transparent, rgba(79,142,247,0.3), rgba(139,92,246,0.4), rgba(79,142,247,0.3), transparent)',
              top: `${scanY}%`, transition: 'none',
            }} />
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: 'linear-gradient(rgba(79,142,247,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(79,142,247,0.018) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }} />
          </div>

          {/* Corner brackets */}
          {[
            { top: 20, left: 20, borderTop: '1.5px solid rgba(79,142,247,0.5)', borderLeft: '1.5px solid rgba(79,142,247,0.5)' },
            { top: 20, right: 20, borderTop: '1.5px solid rgba(79,142,247,0.5)', borderRight: '1.5px solid rgba(79,142,247,0.5)' },
            { bottom: 20, right: 20, borderBottom: '1.5px solid rgba(79,142,247,0.5)', borderRight: '1.5px solid rgba(79,142,247,0.5)' },
            { bottom: 20, left: 20, borderBottom: '1.5px solid rgba(79,142,247,0.5)', borderLeft: '1.5px solid rgba(79,142,247,0.5)' },
          ].map((s, i) => (
            <div key={i} style={{ position: 'absolute', width: 24, height: 24, zIndex: 2, ...s as React.CSSProperties }} />
          ))}

          {/* Top bar */}
          <div style={{ position: 'absolute', top: 16, left: 52, right: 52, display: 'flex', justifyContent: 'space-between', zIndex: 2 }}>
            <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(79,142,247,0.5)', letterSpacing: '0.2em' }}>SYS::INIT v2.1.0</span>
            <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(139,92,246,0.5)', letterSpacing: '0.1em' }}>{rh(4)}-{rh(4)}-{rh(4)}</span>
          </div>

          {/* Main content */}
          <div style={{ position: 'relative', zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
            <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
              <NeuralCanvas />
            </motion.div>

            <motion.div className="text-center" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.5 }}>
              <p style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.4em', color: 'rgba(79,142,247,0.7)', textTransform: 'uppercase', marginBottom: 4 }}>AI ENGINEERING LAB</p>
              <p style={{ fontFamily: 'monospace', fontSize: 8, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.2)' }}>SURYA KARTHIKEYA VARMA // BITS PILANI</p>
            </motion.div>

            <motion.div
              style={{ width: 360, background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(79,142,247,0.12)', borderRadius: 8, padding: '10px 14px', minHeight: 100, backdropFilter: 'blur(8px)' }}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }}
            >
              {BOOT_SEQUENCE.map((item, i) => (
                <AnimatePresence key={i}>
                  {visibleLines.includes(i) && (
                    <motion.div initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.18 }}
                      style={{ fontFamily: 'monospace', fontSize: 9.5, color: i === BOOT_SEQUENCE.length - 1 ? '#60a5fa' : 'rgba(255,255,255,0.4)', lineHeight: 1.9, letterSpacing: '0.04em' }}>
                      <span style={{ color: 'rgba(79,142,247,0.4)', marginRight: 8 }}>›</span>{item.msg}
                    </motion.div>
                  )}
                </AnimatePresence>
              ))}
            </motion.div>

            <div style={{ width: 280 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                <span style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.15em' }}>INITIALIZING</span>
                <span style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(79,142,247,0.7)', letterSpacing: '0.1em' }}>{progress}%</span>
              </div>
              <div style={{ height: 2, background: 'rgba(255,255,255,0.06)', borderRadius: 1, overflow: 'hidden' }}>
                <motion.div style={{ height: '100%', borderRadius: 1, background: 'linear-gradient(90deg, #4f8ef7, #8b5cf6)', boxShadow: '0 0 8px rgba(79,142,247,0.8)' }}
                  animate={{ width: progress + '%' }} transition={{ duration: 0.25, ease: 'easeOut' }} />
              </div>
            </div>

            <AnimatePresence>
              {phase === 'ready' && (
                <motion.p
                  initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  style={{ fontFamily: 'monospace', fontSize: 12, letterSpacing: '0.5em', color: '#4f8ef7', textTransform: 'uppercase', fontWeight: 600 }}
                >
                  ◈ SYSTEM READY ◈
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom bar */}
          <div style={{ position: 'absolute', bottom: 16, left: 52, right: 52, display: 'flex', justifyContent: 'space-between', zIndex: 2 }}>
            <span style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(255,255,255,0.12)', letterSpacing: '0.1em' }}>NODE: HYD-LAB-01 // IEEE-VERIFIED</span>
            <span style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(255,255,255,0.12)', letterSpacing: '0.1em' }}>GCP-CERTIFIED // BITS-PILANI</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
