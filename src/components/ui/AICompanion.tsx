import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Notification {
  id: number
  text: string
  type: 'info' | 'unlock' | 'warning' | 'success'
}

const SECTION_MESSAGES: Record<string, { text: string; type: Notification['type'] }[]> = {
  home: [
    { text: 'Neural systems online.', type: 'success' },
    { text: 'Welcome, visitor. AI core initialized.', type: 'info' },
  ],
  about: [
    { text: 'Engineer profile loaded.', type: 'unlock' },
    { text: 'BITS Pilani credentials verified.', type: 'success' },
  ],
  experience: [
    { text: 'Mission history accessed.', type: 'unlock' },
    { text: 'Bosch WILP Pentest Lab detected.', type: 'info' },
    { text: 'Mission log decrypted.', type: 'warning' },
  ],
  projects: [
    { text: 'Project archive unlocked.', type: 'unlock' },
    { text: 'Opening project database...', type: 'info' },
    { text: 'ML-LLM framework detected. IEEE-verified.', type: 'success' },
  ],
  research: [
    { text: 'Research lab connected.', type: 'unlock' },
    { text: 'IEEE publication loaded. DOI verified.', type: 'success' },
    { text: 'CloudTrail anomaly engine online.', type: 'info' },
  ],
  skills: [
    { text: 'Skill matrix initializing...', type: 'info' },
    { text: '30+ skill nodes active. Hover to explore.', type: 'unlock' },
  ],
  certifications: [
    { text: 'Credential verification in progress...', type: 'info' },
    { text: 'GCP Professional certification confirmed.', type: 'success' },
  ],
  achievements: [
    { text: 'Achievement log accessed.', type: 'unlock' },
    { text: '66+ IEEE full-text views recorded.', type: 'success' },
  ],
  contact: [
    { text: 'Communication channels open.', type: 'info' },
    { text: 'Transmit when ready.', type: 'success' },
  ],
}

const IDLE_MESSAGES = [
  { text: 'All systems nominal.', type: 'info' as const },
  { text: 'Monitoring neural pathways...', type: 'info' as const },
  { text: 'Cloud infrastructure stable.', type: 'info' as const },
  { text: 'Security protocols active.', type: 'info' as const },
  { text: 'ML inference engine idle.', type: 'info' as const },
]

const TYPE_COLORS: Record<Notification['type'], string> = {
  info:    '#4f8ef7',
  unlock:  '#a78bfa',
  warning: '#fbbf24',
  success: '#34d399',
}

const TYPE_ICONS: Record<Notification['type'], string> = {
  info:    '◈',
  unlock:  '✦',
  warning: '⚠',
  success: '◉',
}

let _notifId = 0

export default function AICompanion({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isExpanded, setIsExpanded] = useState(false)
  const [status, setStatus] = useState('ONLINE')
  const [pulse, setPulse] = useState(false)
  const shownSections = useRef<Set<string>>(new Set())
  const msgQueue = useRef<{ text: string; type: Notification['type'] }[]>([])
  const processing = useRef(false)

  const pushNotif = useCallback((text: string, type: Notification['type']) => {
    const id = ++_notifId
    setNotifications(prev => [...prev.slice(-3), { id, text, type }])
    setPulse(true)
    setTimeout(() => setPulse(false), 600)
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 4500)
  }, [])

  const processQueue = useCallback(() => {
    if (processing.current || msgQueue.current.length === 0) return
    processing.current = true
    const msg = msgQueue.current.shift()!
    pushNotif(msg.text, msg.type)
    setTimeout(() => {
      processing.current = false
      processQueue()
    }, 900)
  }, [pushNotif])

  const queueMessages = useCallback((msgs: { text: string; type: Notification['type'] }[]) => {
    msgQueue.current.push(...msgs)
    processQueue()
  }, [processQueue])

  // Section observer
  useEffect(() => {
    const sections = ['home', 'about', 'experience', 'projects', 'research', 'skills', 'certifications', 'achievements', 'contact']
    const observers: IntersectionObserver[] = []

    sections.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !shownSections.current.has(id)) {
            shownSections.current.add(id)
            const msgs = SECTION_MESSAGES[id]
            if (msgs) {
              setTimeout(() => queueMessages(msgs), id === 'home' ? 2000 : 400)
            }
          }
        })
      }, { threshold: 0.3 })
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [queueMessages])

  // Idle messages every 25s
  useEffect(() => {
    const iv = setInterval(() => {
      if (notifications.length === 0 && msgQueue.current.length === 0) {
        const msg = IDLE_MESSAGES[Math.floor(Math.random() * IDLE_MESSAGES.length)]
        pushNotif(msg.text, msg.type)
      }
    }, 25000)
    return () => clearInterval(iv)
  }, [notifications.length, pushNotif])

  // Blinking status
  useEffect(() => {
    const statuses = ['ONLINE', 'PROCESSING', 'ONLINE', 'SCANNING', 'ONLINE']
    let i = 0
    const iv = setInterval(() => {
      i = (i + 1) % statuses.length
      setStatus(statuses[i])
    }, 8000)
    return () => clearInterval(iv)
  }, [])

  return (
    <div className="fixed bottom-6 left-6 z-[300] flex flex-col-reverse items-start gap-3">
      {/* Notification stack */}
      <AnimatePresence>
        {notifications.map(notif => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: -30, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: 'rgba(8,8,20,0.92)',
              border: `1px solid ${TYPE_COLORS[notif.type]}30`,
              borderLeft: `2px solid ${TYPE_COLORS[notif.type]}`,
              borderRadius: 8,
              padding: '8px 12px',
              backdropFilter: 'blur(16px)',
              boxShadow: `0 0 20px ${TYPE_COLORS[notif.type]}10`,
              maxWidth: 260,
              cursor: 'default',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ color: TYPE_COLORS[notif.type], fontSize: 10 }}>
                {TYPE_ICONS[notif.type]}
              </span>
              <span style={{
                fontFamily: 'monospace', fontSize: 10.5,
                color: 'rgba(255,255,255,0.75)', letterSpacing: '0.04em',
                lineHeight: 1.4,
              }}>
                {notif.text}
              </span>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Companion orb */}
      <motion.div
        style={{ position: 'relative', width: 52, height: 52, cursor: 'pointer' }}
        onClick={() => onOpenTerminal()}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
      >
        {/* Outer radar rings */}
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            style={{
              position: 'absolute',
              borderRadius: '50%',
              border: '1px solid rgba(79,142,247,0.3)',
              top: '50%', left: '50%',
            }}
            animate={{
              width: [52, 100 + i * 20],
              height: [52, 100 + i * 20],
              x: ['-50%'],
              y: ['-50%'],
              opacity: [0.6, 0],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: 'easeOut',
            }}
          />
        ))}

        {/* Pulse ring on notification */}
        <AnimatePresence>
          {pulse && (
            <motion.div
              style={{
                position: 'absolute', borderRadius: '50%',
                border: '2px solid #4f8ef7',
                top: '50%', left: '50%',
              }}
              initial={{ width: 52, height: 52, x: '-50%', y: '-50%', opacity: 1 }}
              animate={{ width: 90, height: 90, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            />
          )}
        </AnimatePresence>

        {/* Core orb */}
        <motion.div
          style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 35%, rgba(139,92,246,0.9), rgba(79,142,247,0.7))',
            border: '1px solid rgba(139,92,246,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(79,142,247,0.4), inset 0 0 20px rgba(139,92,246,0.2)',
          }}
          animate={{
            boxShadow: [
              '0 0 20px rgba(79,142,247,0.4), inset 0 0 20px rgba(139,92,246,0.2)',
              '0 0 35px rgba(79,142,247,0.65), inset 0 0 25px rgba(139,92,246,0.3)',
              '0 0 20px rgba(79,142,247,0.4), inset 0 0 20px rgba(139,92,246,0.2)',
            ]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* AI symbol */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="3" fill="rgba(255,255,255,0.9)" />
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M5.64 5.64l2.83 2.83M15.54 15.54l2.83 2.83M5.64 18.36l2.83-2.83M15.54 8.46l2.83-2.83" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeLinecap="round" />
          </svg>
        </motion.div>

        {/* Status dot */}
        <div style={{
          position: 'absolute', bottom: 1, right: 1,
          width: 10, height: 10, borderRadius: '50%',
          background: status === 'ONLINE' ? '#34d399' : status === 'SCANNING' ? '#fbbf24' : '#60a5fa',
          border: '2px solid rgba(8,8,20,0.9)',
          boxShadow: `0 0 6px ${status === 'ONLINE' ? '#34d399' : '#fbbf24'}`,
        }}>
          <motion.div
            style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'inherit' }}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>

      {/* Status label */}
      <motion.div
        style={{ marginTop: -8, paddingLeft: 4 }}
        animate={{ opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <span style={{
          fontFamily: 'monospace', fontSize: 7.5,
          color: 'rgba(79,142,247,0.6)', letterSpacing: '0.2em',
        }}>
          AI // {status}
        </span>
      </motion.div>
    </div>
  )
}
