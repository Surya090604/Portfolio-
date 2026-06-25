import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SYSTEM_PROMPT, getDemoResponse } from '@/data/knowledgeBase'
import { personal, experience, projects, research, certifications, achievements, skills } from '@/data/portfolio'

/* ─── Types ─────────────────────────────────────────────── */
interface Msg { id: string; role: 'user' | 'assistant'; content: string; mode?: Mode; ts: number }
type Mode = 'project' | 'experience' | 'research' | 'skills' | 'default'
type Phase = 'closed' | 'booting' | 'ready'

/* ─── Mode detection ─────────────────────────────────────── */
function detectMode(text: string): Mode {
  const t = text.toLowerCase()
  if (t.includes('ieee') || t.includes('paper') || t.includes('publication') || t.includes('research') || t.includes('conference') || t.includes('cloudtrail')) return 'research'
  if (t.includes('bosch') || t.includes('yashoda') || t.includes('hospital') || t.includes('intern') || t.includes('experience') || t.includes('students union') || t.includes('leadership')) return 'experience'
  if (t.includes('project') || t.includes('built') || t.includes('breast cancer') || t.includes('suits') || t.includes('portal')) return 'project'
  if (t.includes('skill') || t.includes('python') || t.includes('react') || t.includes('aws') || t.includes('technology') || t.includes('stack') || t.includes('machine learning') || t.includes(' ml')) return 'skills'
  return 'default'
}

/* ─── Neural Canvas background ──────────────────────────── */
function NeuralCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let W = canvas.width = canvas.offsetWidth
    let H = canvas.height = canvas.offsetHeight

    const nodes = Array.from({ length: 55 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 2.5 + 0.5, hue: 215 + Math.random() * 60,
    }))

    let raf: number, frame = 0
    const draw = () => {
      frame++
      ctx.clearRect(0, 0, W, H)
      // Connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 130) {
            const alpha = (1 - d / 130) * 0.18
            const hue = (nodes[i].hue + nodes[j].hue) / 2
            ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `hsla(${hue},80%,65%,${alpha})`; ctx.lineWidth = 0.7; ctx.stroke()
          }
        }
      }
      // Nodes
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy
        if (n.x < 0 || n.x > W) n.vx *= -1
        if (n.y < 0 || n.y > H) n.vy *= -1
        const pulse = 0.6 + 0.4 * Math.sin(frame * 0.02 + n.hue)
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${n.hue},90%,72%,${0.4 + 0.3 * pulse})`; ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    const onResize = () => {
      W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight
    }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [])

  return <canvas ref={ref} className="absolute inset-0 w-full h-full" style={{ opacity: 0.45 }} />
}

/* ─── Waveform ───────────────────────────────────────────── */
function Waveform({ active }: { active: boolean }) {
  const BARS = 24
  return (
    <div className="flex items-center gap-0.5" style={{ height: 32 }}>
      {Array.from({ length: BARS }).map((_, i) => (
        <motion.div key={i}
          style={{ width: 2.5, borderRadius: 2, background: 'linear-gradient(180deg,#818cf8,#4f8ef7)' }}
          animate={active ? {
            height: [4, Math.random() * 24 + 8, 4],
            opacity: [0.4, 1, 0.4],
          } : { height: 3, opacity: 0.25 }}
          transition={active ? {
            duration: 0.4 + Math.random() * 0.3,
            repeat: Infinity,
            delay: i * 0.04,
            ease: 'easeInOut',
          } : { duration: 0.3 }}
        />
      ))}
    </div>
  )
}

/* ─── AI Orb ─────────────────────────────────────────────── */
function AIOrb({ thinking, speaking }: { thinking: boolean; speaking: boolean }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 80, height: 80 }}>
      {/* Outer rings */}
      {[1.6, 1.4, 1.2].map((scale, i) => (
        <motion.div key={i} className="absolute rounded-full"
          style={{ width: 80 * scale, height: 80 * scale, border: `1px solid rgba(79,142,247,${0.12 - i * 0.03})` }}
          animate={{ rotate: [0, 360], scale: [1, 1.02, 1] }}
          transition={{ rotate: { duration: 8 + i * 4, repeat: Infinity, ease: 'linear' }, scale: { duration: 2, repeat: Infinity } }} />
      ))}
      {/* Thinking / Speaking pulse */}
      {(thinking || speaking) && (
        <motion.div className="absolute rounded-full"
          style={{ width: 80, height: 80, background: 'radial-gradient(circle,rgba(79,142,247,0.3),transparent)' }}
          animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 1.2, repeat: Infinity }} />
      )}
      {/* Core */}
      <div className="relative z-10 rounded-full flex items-center justify-center"
        style={{ width: 70, height: 70, background: 'radial-gradient(circle at 35% 35%, #818cf8, #4f8ef7 50%, #1e1b4b)',
          boxShadow: '0 0 40px rgba(79,142,247,0.4), 0 0 80px rgba(79,142,247,0.15)' }}>
        {thinking ? (
          <motion.div style={{ display: 'flex', gap: 3 }}>
            {[0, 1, 2].map(i => (
              <motion.div key={i} style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,255,255,0.9)' }}
                animate={{ y: [0, -6, 0] }} transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }} />
            ))}
          </motion.div>
        ) : (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="14" r="6" fill="rgba(255,255,255,0.9)" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
              <line key={deg} x1="14" y1="14"
                x2={14 + Math.cos(deg * Math.PI / 180) * 12} y2={14 + Math.sin(deg * Math.PI / 180) * 12}
                stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            ))}
          </svg>
        )}
      </div>
    </div>
  )
}

/* ─── Context Panels ─────────────────────────────────────── */
function ProjectPanel() {
  const featured = projects.filter(p => p.featured)
  return (
    <div className="flex flex-col gap-3">
      <div style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(79,142,247,0.6)', letterSpacing: '0.3em', marginBottom: 4 }}>MISSION ARCHIVE</div>
      {featured.map(p => (
        <motion.div key={p.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 * p.id }}
          style={{ padding: '12px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.03)',
            border: `1px solid ${p.accentColor}25`, position: 'relative', overflow: 'hidden' }}>
          <motion.div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: p.accentColor,
            borderRadius: '2px 0 0 2px' }} animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity }} />
          <div style={{ paddingLeft: 8 }}>
            <div style={{ fontFamily: 'monospace', fontSize: 10, color: p.accentColor, letterSpacing: '0.05em', marginBottom: 3 }}>{p.badge}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.85)', fontWeight: 600, marginBottom: 4 }}>{p.title}</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', lineHeight: 1.5 }}>{p.description.slice(0, 80)}...</div>
            <div className="flex flex-wrap gap-1 mt-2">
              {p.tech.slice(0, 3).map(t => (
                <span key={t} style={{ fontSize: 8, padding: '2px 6px', borderRadius: 4, fontFamily: 'monospace',
                  background: `${p.accentColor}12`, border: `1px solid ${p.accentColor}22`, color: `${p.accentColor}CC` }}>{t}</span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function ExperiencePanel() {
  return (
    <div className="flex flex-col gap-2">
      <div style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(139,92,246,0.6)', letterSpacing: '0.3em', marginBottom: 4 }}>MISSION HISTORY</div>
      {experience.slice(0, 3).map((e, i) => (
        <motion.div key={e.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 * i }}
          style={{ padding: '10px 12px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(139,92,246,0.15)', display: 'flex', gap: 10 }}>
          <div style={{ flexShrink: 0, width: 2, background: 'linear-gradient(180deg,#8b5cf6,transparent)', borderRadius: 2 }} />
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.85)', marginBottom: 2 }}>{e.company}</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{e.role}</div>
            <div style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(139,92,246,0.5)', marginTop: 3, letterSpacing: '0.05em' }}>{e.period}</div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function ResearchPanel() {
  return (
    <div className="flex flex-col gap-3">
      <div style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(34,211,238,0.6)', letterSpacing: '0.3em', marginBottom: 4 }}>IEEE RESEARCH LAB</div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        style={{ padding: '14px', borderRadius: 12, background: 'rgba(34,211,238,0.04)', border: '1px solid rgba(34,211,238,0.18)', position: 'relative', overflow: 'hidden' }}>
        <motion.div style={{ position: 'absolute', left: 0, right: 0, height: 1, background: 'linear-gradient(90deg,transparent,rgba(34,211,238,0.5),transparent)' }}
          animate={{ top: ['0%', '100%'] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }} />
        <div style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(34,211,238,0.5)', letterSpacing: '0.2em', marginBottom: 6 }}>IEEE ICNGN 2025 • SINGAPORE</div>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.88)', lineHeight: 1.4, marginBottom: 8 }}>{research.title}</div>
        <div className="grid grid-cols-2 gap-2">
          {research.metrics.map(m => (
            <div key={m.label} style={{ textAlign: 'center', padding: '6px 4px', borderRadius: 8, background: 'rgba(34,211,238,0.06)', border: '1px solid rgba(34,211,238,0.1)' }}>
              <div style={{ fontFamily: 'monospace', fontSize: 13, fontWeight: 700, color: '#22d3ee' }}>{m.value}</div>
              <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>{m.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {research.conferences_presented.map(c => (
          <span key={c} style={{ fontSize: 9, padding: '3px 8px', borderRadius: 6, fontFamily: 'monospace',
            background: 'rgba(34,211,238,0.07)', border: '1px solid rgba(34,211,238,0.15)', color: 'rgba(34,211,238,0.7)' }}>{c}</span>
        ))}
      </div>
    </div>
  )
}

function SkillsPanel() {
  const groups = Object.entries(skills)
  return (
    <div className="flex flex-col gap-3">
      <div style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(251,146,60,0.6)', letterSpacing: '0.3em', marginBottom: 4 }}>CAPABILITY MATRIX</div>
      {groups.slice(0, 4).map(([group, items], i) => (
        <motion.div key={group} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
          <div style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(251,146,60,0.55)', letterSpacing: '0.2em', marginBottom: 4 }}>{group.toUpperCase()}</div>
          <div className="flex flex-wrap gap-1">
            {items.slice(0, 5).map(s => (
              <motion.span key={s} whileHover={{ scale: 1.05 }}
                style={{ fontSize: 9, padding: '2px 7px', borderRadius: 5, fontFamily: 'monospace',
                  background: 'rgba(251,146,60,0.07)', border: '1px solid rgba(251,146,60,0.18)', color: 'rgba(251,146,60,0.8)' }}>{s}</motion.span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function AchievementsPanel() {
  return (
    <div className="flex flex-col gap-3">
      <div style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(167,139,250,0.6)', letterSpacing: '0.3em', marginBottom: 4 }}>ACHIEVEMENTS</div>
      <div className="grid grid-cols-2 gap-2">
        {achievements.map((a, i) => (
          <motion.div key={a.label} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.06 }}
            style={{ padding: '10px 8px', borderRadius: 10, textAlign: 'center', background: 'rgba(167,139,250,0.05)', border: '1px solid rgba(167,139,250,0.14)' }}>
            <div style={{ fontSize: 10, marginBottom: 2 }}>{a.icon}</div>
            <div style={{ fontFamily: 'monospace', fontSize: 14, fontWeight: 800, color: '#a78bfa' }}>{a.value}{a.suffix}</div>
            <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.35)', marginTop: 1, lineHeight: 1.3 }}>{a.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/* ─── Typewriter text ────────────────────────────────────── */
function TypewriterText({ text, onDone }: { text: string; onDone?: () => void }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)
  const tRef = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    setDisplayed(''); setDone(false)
    let i = 0
    const tick = () => {
      if (i >= text.length) { setDone(true); onDone?.(); return }
      setDisplayed(text.slice(0, ++i))
      tRef.current = setTimeout(tick, i < 3 ? 60 : 10)
    }
    tRef.current = setTimeout(tick, 120)
    return () => clearTimeout(tRef.current)
  }, [text, onDone])

  return (
    <span style={{ whiteSpace: 'pre-wrap' }}>
      {displayed}
      {!done && <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.5, repeat: Infinity }} style={{ display: 'inline-block', width: 6, height: 12, background: '#4f8ef7', borderRadius: 1, marginLeft: 1, verticalAlign: 'middle' }} />}
    </span>
  )
}

/* ─── Message bubble ─────────────────────────────────────── */
function MsgBubble({ msg, isLatest, onTypewriterDone }: { msg: Msg; isLatest: boolean; onTypewriterDone?: () => void }) {
  const isAI = msg.role === 'assistant'
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 ${isAI ? 'items-start' : 'items-start flex-row-reverse'}`}>
      {isAI && (
        <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
          style={{ background: 'radial-gradient(circle,#818cf8,#4f8ef7)', boxShadow: '0 0 12px rgba(79,142,247,0.4)' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(255,255,255,0.9)' }} />
        </div>
      )}
      <div style={{ maxWidth: '80%', padding: '10px 14px', borderRadius: isAI ? '4px 14px 14px 14px' : '14px 4px 14px 14px',
        background: isAI ? 'rgba(79,142,247,0.07)' : 'rgba(255,255,255,0.05)',
        border: isAI ? '1px solid rgba(79,142,247,0.18)' : '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(8px)' }}>
        <div style={{ fontSize: 13, color: isAI ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.75)', lineHeight: 1.65 }}>
          {isAI && isLatest
            ? <TypewriterText text={msg.content} onDone={onTypewriterDone} />
            : <span style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</span>}
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Quick Chips ────────────────────────────────────────── */
const CHIPS = [
  { label: 'About Me', q: 'Tell me about yourself' },
  { label: 'Bosch Internship', q: 'Tell me about your Bosch internship' },
  { label: 'IEEE Research', q: 'Tell me about your IEEE paper' },
  { label: 'Projects', q: 'What projects have you built?' },
  { label: 'Skills', q: 'What are your technical skills?' },
  { label: 'Machine Learning', q: 'Tell me about your machine learning experience' },
  { label: 'Cloud', q: 'What cloud platforms have you worked with?' },
  { label: 'Security', q: 'Tell me about your cyber security work' },
  { label: 'Leadership', q: 'Tell me about your leadership experience' },
  { label: 'Education', q: 'Tell me about your education' },
  { label: 'Why hire?', q: 'Why should we hire Surya?' },
  { label: 'Contact', q: 'How can I contact Surya?' },
]

/* ─── Boot Sequence ──────────────────────────────────────── */
const BOOT_LINES = [
  'INITIALIZING SURYA AI SYSTEM v2.1...',
  'LOADING KNOWLEDGE BASE: 4 PROJECTS | 3 INTERNSHIPS | 1 IEEE PAPER',
  'CALIBRATING RESPONSE ENGINE...',
  'CONNECTING TO PORTFOLIO MATRIX...',
  'NEURAL INTERFACE: READY',
]

function BootScreen({ onDone }: { onDone: () => void }) {
  const [lines, setLines] = useState<string[]>([])
  const [bar, setBar] = useState(0)

  useEffect(() => {
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => {
        setLines(prev => [...prev, line])
        setBar(Math.round(((i + 1) / BOOT_LINES.length) * 100))
        if (i === BOOT_LINES.length - 1) setTimeout(onDone, 500)
      }, i * 340)
    })
  }, [onDone])

  return (
    <motion.div className="absolute inset-0 flex flex-col items-center justify-center z-10"
      style={{ background: 'rgba(4,4,12,0.98)' }}
      exit={{ opacity: 0, scale: 1.03 }} transition={{ duration: 0.5 }}>
      <NeuralCanvas />
      <div className="relative z-10 w-full max-w-sm px-8">
        <div className="mb-8 text-center">
          <motion.div style={{ fontFamily: 'monospace', fontSize: 10, color: 'rgba(79,142,247,0.5)', letterSpacing: '0.4em', marginBottom: 10 }}
            animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }}>
            ◈ SURYA AI ◈
          </motion.div>
          <AIOrb thinking={false} speaking={false} />
        </div>
        <div style={{ minHeight: 120 }}>
          {lines.map((l, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
              style={{ fontFamily: 'monospace', fontSize: 10, color: i === lines.length - 1 ? '#4f8ef7' : 'rgba(255,255,255,0.35)',
                letterSpacing: '0.05em', lineHeight: 2.2 }}>
              <span style={{ color: 'rgba(79,142,247,0.4)', marginRight: 8 }}>›</span>{l}
            </motion.div>
          ))}
        </div>
        <div className="mt-6">
          <div style={{ height: 1.5, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
            <motion.div style={{ height: '100%', background: 'linear-gradient(90deg,#4f8ef7,#818cf8)', borderRadius: 2 }}
              animate={{ width: `${bar}%` }} transition={{ duration: 0.3 }} />
          </div>
          <div style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(79,142,247,0.35)', textAlign: 'right', marginTop: 4 }}>{bar}%</div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Main InterviewRoom ─────────────────────────────────── */
interface Props { open: boolean; onClose: () => void }

export default function InterviewRoom({ open, onClose }: Props) {
  const [phase, setPhase] = useState<Phase>('closed')
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [mode, setMode] = useState<Mode>('default')
  const [demoMode, setDemoMode] = useState(false)
  const msgEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const OPENING = `Hello. I'm Surya's AI assistant — trained on his projects, research, internships, and technical experience.

Ask me anything. I can tell you about his IEEE research, his Bosch internship, his projects, his skills — or anything else you'd want to know before scheduling an interview.`

  useEffect(() => {
    if (open && phase === 'closed') { setPhase('booting'); setMsgs([]) }
    if (!open) setPhase('closed')
  }, [open, phase])

  const handleBootDone = useCallback(() => {
    setPhase('ready')
    const id = crypto.randomUUID()
    setTimeout(() => {
      setMsgs([{ id, role: 'assistant', content: OPENING, mode: 'default', ts: Date.now() }])
      setSpeaking(true)
    }, 300)
  }, [OPENING])

  const handleTypewriterDone = useCallback(() => setSpeaking(false), [])

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || thinking) return
    const userMsg: Msg = { id: crypto.randomUUID(), role: 'user', content: text.trim(), ts: Date.now() }
    setMsgs(prev => [...prev, userMsg])
    setInput('')
    setThinking(true)
    setSpeaking(false)

    const detectedMode = detectMode(text)
    setMode(detectedMode)

    try {
      const convHistory = [...msgs, userMsg].map(m => ({ role: m.role, content: m.content }))
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: convHistory, systemPrompt: SYSTEM_PROMPT }),
      })
      const data = await res.json() as { text?: string; demo?: boolean; error?: string }

      let responseText: string
      if (data.demo || !data.text) {
        setDemoMode(true)
        responseText = getDemoResponse(text)
      } else {
        responseText = data.text
      }

      setThinking(false)
      setSpeaking(true)
      const aiMode = detectMode(text + ' ' + responseText)
      setMode(aiMode)
      setMsgs(prev => [...prev, { id: crypto.randomUUID(), role: 'assistant', content: responseText, mode: aiMode, ts: Date.now() }])
    } catch {
      setDemoMode(true)
      const fallback = getDemoResponse(text)
      setThinking(false)
      setSpeaking(true)
      setMode(detectMode(text))
      setMsgs(prev => [...prev, { id: crypto.randomUUID(), role: 'assistant', content: fallback, mode: detectMode(text), ts: Date.now() }])
    }
  }, [msgs, thinking])

  useEffect(() => { msgEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs])
  useEffect(() => { if (phase === 'ready') setTimeout(() => inputRef.current?.focus(), 400) }, [phase])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && open) onClose() }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const latestAiIdx = msgs.reduce((acc, m, i) => m.role === 'assistant' ? i : acc, -1)

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[2000] flex flex-col"
          style={{ background: 'rgba(3,3,10,0.97)', backdropFilter: 'blur(24px)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}>

          {/* Background */}
          <NeuralCanvas />

          {/* Corner decorations */}
          {[
            { top: 12, left: 12, borderTop: '1.5px solid rgba(79,142,247,0.35)', borderLeft: '1.5px solid rgba(79,142,247,0.35)' },
            { top: 12, right: 12, borderTop: '1.5px solid rgba(79,142,247,0.35)', borderRight: '1.5px solid rgba(79,142,247,0.35)' },
            { bottom: 12, left: 12, borderBottom: '1.5px solid rgba(79,142,247,0.35)', borderLeft: '1.5px solid rgba(79,142,247,0.35)' },
            { bottom: 12, right: 12, borderBottom: '1.5px solid rgba(79,142,247,0.35)', borderRight: '1.5px solid rgba(79,142,247,0.35)' },
          ].map((s, i) => (
            <div key={i} style={{ position: 'absolute', width: 20, height: 20, ...s as React.CSSProperties }} />
          ))}

          {/* Boot sequence */}
          <AnimatePresence>
            {phase === 'booting' && <BootScreen onDone={handleBootDone} />}
          </AnimatePresence>

          {/* Main UI */}
          <AnimatePresence>
            {phase === 'ready' && (
              <motion.div className="relative z-10 flex flex-col h-full"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>

                {/* Top bar */}
                <div className="flex items-center justify-between px-6 py-3 flex-shrink-0"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(8,8,20,0.6)', backdropFilter: 'blur(12px)' }}>
                  <div className="flex items-center gap-4">
                    <div style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(79,142,247,0.5)', letterSpacing: '0.35em' }}>◈ SURYA AI</div>
                    <div className="hidden md:flex items-center gap-1.5">
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399', boxShadow: '0 0 8px #34d399' }} />
                      <span style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(52,211,153,0.7)', letterSpacing: '0.2em' }}>
                        {demoMode ? 'DEMO MODE' : 'ONLINE'}
                      </span>
                    </div>
                    {demoMode && (
                      <span style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(251,146,60,0.6)', letterSpacing: '0.1em',
                        padding: '2px 6px', border: '1px solid rgba(251,146,60,0.2)', borderRadius: 4 }}>
                        Add ANTHROPIC_API_KEY for live AI
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="hidden md:flex items-center gap-2" style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(255,255,255,0.2)' }}>
                      <span>ESC</span><span style={{ color: 'rgba(255,255,255,0.1)' }}>to close</span>
                    </div>
                    <button onClick={onClose}
                      className="flex items-center justify-center rounded-lg"
                      style={{ width: 30, height: 30, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                        color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontFamily: 'monospace', fontSize: 11 }}>✕</button>
                  </div>
                </div>

                {/* Body */}
                <div className="flex-1 flex overflow-hidden">
                  {/* Left: AI Entity panel (desktop only) */}
                  <div className="hidden lg:flex flex-col items-center gap-6 py-8 px-6 flex-shrink-0"
                    style={{ width: 200, borderRight: '1px solid rgba(255,255,255,0.04)', background: 'rgba(8,8,20,0.4)' }}>
                    <AIOrb thinking={thinking} speaking={speaking} />
                    <Waveform active={speaking} />
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontFamily: 'monospace', fontSize: 9, letterSpacing: '0.3em',
                        color: thinking ? '#f59e0b' : speaking ? '#4f8ef7' : '#34d399' }}>
                        {thinking ? 'THINKING' : speaking ? 'SPEAKING' : 'LISTENING'}
                      </div>
                    </div>
                    <div className="w-full" style={{ borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: 16 }}>
                      <div style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(255,255,255,0.18)', letterSpacing: '0.15em', marginBottom: 10 }}>KNOWLEDGE BASE</div>
                      {[
                        { label: 'Projects', value: '4' },
                        { label: 'Internships', value: '3' },
                        { label: 'Publications', value: '1 IEEE' },
                        { label: 'Certifications', value: '1 GCP' },
                        { label: 'Conferences', value: '2 Intl.' },
                      ].map(s => (
                        <div key={s.label} className="flex justify-between items-center mb-2">
                          <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)' }}>{s.label}</span>
                          <span style={{ fontFamily: 'monospace', fontSize: 9, color: '#4f8ef7' }}>{s.value}</span>
                        </div>
                      ))}
                    </div>
                    <a href={personal.github} target="_blank" rel="noopener noreferrer"
                      className="w-full text-center py-2 rounded-lg text-xs"
                      style={{ fontFamily: 'monospace', fontSize: 9, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.35)',
                        border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}>
                      ↗ GITHUB
                    </a>
                  </div>

                  {/* Center: Chat */}
                  <div className="flex-1 flex flex-col min-w-0">
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto px-5 md:px-8 py-6" style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(79,142,247,0.2) transparent' }}>
                      <div className="flex flex-col gap-5 max-w-2xl mx-auto">
                        {msgs.map((m, i) => (
                          <MsgBubble key={m.id} msg={m} isLatest={i === latestAiIdx}
                            onTypewriterDone={i === latestAiIdx ? handleTypewriterDone : undefined} />
                        ))}
                        {thinking && (
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 items-start">
                            <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
                              style={{ background: 'radial-gradient(circle,#818cf8,#4f8ef7)' }}>
                              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(255,255,255,0.9)' }} />
                            </div>
                            <div style={{ padding: '12px 16px', borderRadius: '4px 14px 14px 14px', background: 'rgba(79,142,247,0.07)', border: '1px solid rgba(79,142,247,0.18)' }}>
                              <div style={{ display: 'flex', gap: 4 }}>
                                {[0, 1, 2].map(i => (
                                  <motion.div key={i} style={{ width: 5, height: 5, borderRadius: '50%', background: '#4f8ef7' }}
                                    animate={{ y: [0, -5, 0] }} transition={{ duration: 0.5, delay: i * 0.12, repeat: Infinity }} />
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                        <div ref={msgEndRef} />
                      </div>
                    </div>

                    {/* Input */}
                    <div className="flex-shrink-0 px-5 md:px-8 py-4"
                      style={{ borderTop: '1px solid rgba(255,255,255,0.04)', background: 'rgba(8,8,20,0.6)', backdropFilter: 'blur(12px)' }}>
                      <div className="max-w-2xl mx-auto">
                        <div className="flex gap-3 items-center">
                          <div className="flex-1 relative">
                            <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)}
                              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input) } }}
                              placeholder="Ask me anything about Surya..."
                              className="w-full outline-none"
                              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(79,142,247,0.18)',
                                borderRadius: 12, padding: '12px 16px', fontSize: 13, color: 'rgba(255,255,255,0.85)',
                                fontFamily: 'inherit', transition: 'border-color 0.2s' }}
                              onFocus={e => { e.currentTarget.style.borderColor = 'rgba(79,142,247,0.45)' }}
                              onBlur={e => { e.currentTarget.style.borderColor = 'rgba(79,142,247,0.18)' }}
                            />
                          </div>
                          <motion.button onClick={() => sendMessage(input)}
                            disabled={thinking || !input.trim()}
                            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                            style={{ width: 42, height: 42, borderRadius: 11, border: 'none', cursor: thinking || !input.trim() ? 'not-allowed' : 'pointer',
                              background: thinking || !input.trim() ? 'rgba(79,142,247,0.15)' : 'linear-gradient(135deg,#4f8ef7,#818cf8)',
                              color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                              boxShadow: thinking || !input.trim() ? 'none' : '0 0 20px rgba(79,142,247,0.3)' }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                            </svg>
                          </motion.button>
                        </div>
                        <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.18)', marginTop: 6, fontFamily: 'monospace', letterSpacing: '0.08em' }}>
                          ENTER to send · ESC to close
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Context Panel (desktop) */}
                  <AnimatePresence mode="wait">
                    <motion.div key={mode}
                      className="hidden lg:block overflow-y-auto py-8 px-4 flex-shrink-0"
                      style={{ width: 240, borderLeft: '1px solid rgba(255,255,255,0.04)', background: 'rgba(8,8,20,0.4)', scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.08) transparent' }}
                      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.35 }}>
                      {mode === 'project' && <ProjectPanel />}
                      {mode === 'experience' && <ExperiencePanel />}
                      {mode === 'research' && <ResearchPanel />}
                      {mode === 'skills' && <SkillsPanel />}
                      {mode === 'default' && <AchievementsPanel />}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Quick Chips */}
                <div className="flex-shrink-0 px-5 py-3"
                  style={{ borderTop: '1px solid rgba(255,255,255,0.04)', background: 'rgba(8,8,20,0.5)' }}>
                  <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
                    {CHIPS.map(c => (
                      <motion.button key={c.label} onClick={() => sendMessage(c.q)}
                        whileHover={{ scale: 1.04, borderColor: 'rgba(79,142,247,0.45)' }}
                        whileTap={{ scale: 0.97 }}
                        style={{ flexShrink: 0, padding: '5px 12px', borderRadius: 20, cursor: 'pointer',
                          background: 'rgba(79,142,247,0.06)', border: '1px solid rgba(79,142,247,0.18)',
                          color: 'rgba(255,255,255,0.55)', fontSize: 11, fontFamily: 'monospace',
                          letterSpacing: '0.04em', whiteSpace: 'nowrap', transition: 'all 0.2s' }}>
                        {c.label}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
