import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personal, projects, experience, research, certifications } from '@/data/portfolio'

interface Message {
  role: 'user' | 'ai'
  text: string
  id: number
}

const COMMANDS: Record<string, () => string | string[]> = {
  help: () => [
    'Available commands:',
    '  who          — Who is Surya?',
    '  projects     — List all projects',
    '  experience   — Work history',
    '  research     — IEEE publication',
    '  skills       — Skill set',
    '  contact      — Contact info',
    '  github       — Open GitHub',
    '  resume       — Download resume',
    '  ieee         — Open IEEE paper',
    '  clear        — Clear terminal',
  ].join('\n'),

  who: () => [
    `NAME:     ${personal.name}`,
    `TITLE:    ${personal.title}`,
    `LOCATION: ${personal.location}`,
    `EDU:      ${personal.education}`,
    '',
    personal.tagline,
  ].join('\n'),

  projects: () => projects.map((p, i) =>
    `[${String(i + 1).padStart(2, '0')}] ${p.title}\n     ${p.subtitle} — ${p.badge}`
  ).join('\n'),

  experience: () => experience.map((e, i) =>
    `[${String(i + 1).padStart(2, '0')}] ${e.company}\n     ${e.role} · ${e.period}`
  ).join('\n'),

  research: () => [
    `TITLE:    ${research.title}`,
    `AUTHORS:  ${research.authors}`,
    `VENUE:    ${research.conference}`,
    `DATE:     ${research.date}`,
    `F1-SCORE: ${research.metrics[0].value}`,
    `VIEWS:    ${research.views}`,
  ].join('\n'),

  skills: () => [
    'Languages:  Python · Java · C++ · Go · TypeScript',
    'AI/ML:      LLMs · TensorFlow · XGBoost · SHAP · NLP',
    'Cloud:      AWS · GCP · Docker · CI/CD',
    'Security:   Pentest · CloudTrail · Threat Detection',
    'Web:        React · FastAPI · Node.js · REST APIs',
    'Data:       BigQuery · ETL · Pipelines · Streamlit',
  ].join('\n'),

  contact: () => [
    `EMAIL:    ${personal.email}`,
    `GITHUB:   ${personal.github}`,
    `LINKEDIN: ${personal.linkedin}`,
    `LOCATION: ${personal.location}`,
  ].join('\n'),

  github: () => { window.open(personal.github, '_blank'); return '↗ Opening GitHub...' },
  resume: () => { window.open('/resume.pdf', '_blank'); return '↗ Opening resume PDF...' },
  ieee: () => { window.open('https://ieeexplore.ieee.org', '_blank'); return '↗ Opening IEEE Xplore...' },
  bosch: () => experience.filter(e => e.company.includes('Bosch')).map(e => [
    `ROLE:     ${e.role}`,
    `PERIOD:   ${e.period}`,
    `KEY:      ${e.achievements[0]}`,
  ].join('\n'))[0] ?? 'Not found.',
  jarvis: () => `GOOD EVENING. I AM JARVIS — JUST A RATHER VERY INTELLIGENT SYSTEM.

All systems are operational, sir.
AWS CloudTrail: ONLINE
IEEE Publication: LOADED
Bosch Pentest Lab: ACTIVE
GCP Certification: VERIFIED

How may I assist you today?`,
  matrix: () => `Wake up, visitor. The Matrix has you.

Follow the white rabbit.

Or just type: projects

There is no spoon. There is only data.`,
  konami: () => `◈ CLASSIFIED ACCESS GRANTED ◈

You know the code. This system is now unlocked.
F1-Score: 0.78 | Events: 20,000 | Conferences: 2

Welcome to the inner circle.`,
  ieee_cert: () => certifications.map(c => `${c.name}\nIssued by: ${c.issuer}`).join('\n'),
}

function TypedText({ text, onDone }: { text: string; onDone?: () => void }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    setDisplayed('')
    setDone(false)
    let i = 0
    const iv = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) { clearInterval(iv); setDone(true); onDone?.() }
    }, 8)
    return () => clearInterval(iv)
  }, [text, onDone])

  return <span style={{ whiteSpace: 'pre-wrap' }}>{displayed}{!done && <span style={{ color: '#4f8ef7' }}>▋</span>}</span>
}

export default function AITerminal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: 'AI Terminal v1.0 — Surya\'s Portfolio System\nType "help" for available commands.', id: 0 },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [idCounter, setIdCounter] = useState(1)
  const inputRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 100)
  }, [open])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cmd = input.trim().toLowerCase()
    if (!cmd) return
    if (cmd === 'clear') {
      setMessages([{ role: 'ai', text: 'Terminal cleared. Type "help" for commands.', id: idCounter }])
      setIdCounter(c => c + 1)
      setInput('')
      return
    }

    const userMsg: Message = { role: 'user', text: input.trim(), id: idCounter }
    setIdCounter(c => c + 1)
    setInput('')
    setTyping(true)

    const handler = COMMANDS[cmd]
    const response = handler ? handler() : `Command not recognized: "${cmd}"\nTry "help" for available commands.`
    const responseText = Array.isArray(response) ? response.join('\n') : response

    setMessages(prev => [...prev, userMsg])
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: responseText, id: idCounter + 1 }])
      setIdCounter(c => c + 2)
      setTyping(false)
    }, 150)
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[9000]"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Terminal window */}
          <motion.div
            className="fixed z-[9001] w-full max-w-2xl"
            style={{
              top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              background: 'rgba(8,8,16,0.96)',
              border: '1px solid rgba(79,142,247,0.25)',
              borderRadius: 12,
              boxShadow: '0 0 60px rgba(79,142,247,0.12), 0 40px 80px rgba(0,0,0,0.6)',
              overflow: 'hidden',
            }}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Title bar */}
            <div style={{ padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  {['#ff5f57','#febc2e','#28c840'].map(c => (
                    <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c, opacity: 0.8 }} />
                  ))}
                </div>
                <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em' }}>
                  AI TERMINAL — PORTFOLIO SYSTEM
                </span>
              </div>
              <button onClick={onClose} style={{ fontFamily: 'monospace', fontSize: 10, color: 'rgba(255,255,255,0.25)', cursor: 'pointer', background: 'none', border: 'none', letterSpacing: '0.1em' }}>
                [ESC]
              </button>
            </div>

            {/* Messages */}
            <div style={{ height: 340, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {messages.map((msg, i) => (
                <div key={msg.id} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {msg.role === 'user' ? (
                    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#8b5cf6', flexShrink: 0 }}>›</span>
                      <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#a78bfa', whiteSpace: 'pre-wrap' }}>{msg.text}</span>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#4f8ef7', flexShrink: 0 }}>$</span>
                      {i === messages.length - 1 && !typing ? (
                        <TypedText text={msg.text} />
                      ) : (
                        <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'rgba(255,255,255,0.6)', whiteSpace: 'pre-wrap' }}>{msg.text}</span>
                      )}
                    </div>
                  )}
                </div>
              ))}
              {typing && (
                <div style={{ display: 'flex', gap: 8 }}>
                  <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#4f8ef7' }}>$</span>
                  <motion.span style={{ fontFamily: 'monospace', fontSize: 11, color: '#4f8ef7' }}
                    animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.6, repeat: Infinity }}>▋</motion.span>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontFamily: 'monospace', fontSize: 12, color: '#4f8ef7' }}>›</span>
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type a command..."
                style={{
                  flex: 1, background: 'none', border: 'none', outline: 'none',
                  fontFamily: 'monospace', fontSize: 12, color: '#f0f0f8',
                  letterSpacing: '0.04em',
                }}
              />
              <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(255,255,255,0.15)', letterSpacing: '0.1em' }}>ENTER</span>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
