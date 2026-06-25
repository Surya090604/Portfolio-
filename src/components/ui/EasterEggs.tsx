import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Konami: ↑↑↓↓←→←→BA
const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']

interface Secret {
  id: number
  title: string
  sub: string
  color: string
}

let _sid = 0

export default function EasterEggs({ onActivateClassified }: { onActivateClassified?: () => void }) {
  const [konami, setKonami] = useState<string[]>([])
  const [secret, setSecret] = useState<Secret | null>(null)

  const triggerSecret = (title: string, sub: string, color: string) => {
    const id = ++_sid
    setSecret({ id, title, sub, color })
    setTimeout(() => setSecret(prev => prev?.id === id ? null : prev), 4000)
  }

  // Konami code
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      setKonami(prev => {
        const next = [...prev, e.key].slice(-KONAMI.length)
        if (next.join(',') === KONAMI.join(',')) {
          triggerSecret('⚡ CLASSIFIED MODE ACTIVATED', 'You found the Konami Code. Impressive.', '#f472b6')
          onActivateClassified?.()
        }
        return next
      })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onActivateClassified])

  // Secret: type "jarvis" anywhere (not in input)
  useEffect(() => {
    let buf = ''
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'TEXTAREA') return
      buf = (buf + e.key).slice(-6).toLowerCase()
      if (buf === 'jarvis') {
        triggerSecret('🤖 JARVIS MODE', 'Good evening. Systems are at your disposal.', '#60a5fa')
        buf = ''
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Secret: type "matrix" anywhere
  useEffect(() => {
    let buf = ''
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'TEXTAREA') return
      buf = (buf + e.key).slice(-6).toLowerCase()
      if (buf === 'matrix') {
        triggerSecret('🟢 MATRIX MODE', 'There is no spoon. There is only data.', '#34d399')
        buf = ''
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Triple-click anywhere = secret
  useEffect(() => {
    let clicks = 0, timer: ReturnType<typeof setTimeout>
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a') || target.closest('button') || target.closest('input')) return
      clicks++
      clearTimeout(timer)
      if (clicks >= 5) {
        clicks = 0
        triggerSecret('✦ IEEE RESEARCHER DETECTED', 'Accessing classified CloudTrail anomaly engine...', '#a78bfa')
      } else {
        timer = setTimeout(() => { clicks = 0 }, 600)
      }
    }
    window.addEventListener('click', onClick)
    return () => window.removeEventListener('click', onClick)
  }, [])

  return (
    <AnimatePresence>
      {secret && (
        <motion.div
          key={secret.id}
          className="fixed z-[9000] pointer-events-none"
          style={{ top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '100vw', height: '100vh',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Screen flash */}
          <motion.div style={{ position: 'absolute', inset: 0, background: `${secret.color}08` }}
            initial={{ opacity: 0 }} animate={{ opacity: [0,1,0.5,0] }} transition={{ duration: 1 }}/>

          {/* Announcement card */}
          <motion.div
            style={{
              position: 'relative', background: 'rgba(4,4,12,0.96)',
              border: `1px solid ${secret.color}50`,
              borderRadius: 16, padding: '24px 40px',
              backdropFilter: 'blur(20px)',
              boxShadow: `0 0 60px ${secret.color}20, 0 0 120px ${secret.color}08`,
              textAlign: 'center',
            }}
            initial={{ scale: 0.7, y: 20 }} animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Corner decorations */}
            {[{top:0,left:0},{top:0,right:0},{bottom:0,right:0},{bottom:0,left:0}].map((pos,i)=>(
              <div key={i} style={{
                position:'absolute',width:12,height:12,...pos as React.CSSProperties,
                borderTop:i<2?`1px solid ${secret.color}60`:undefined,
                borderBottom:i>=2?`1px solid ${secret.color}60`:undefined,
                borderLeft:(i===0||i===3)?`1px solid ${secret.color}60`:undefined,
                borderRight:(i===1||i===2)?`1px solid ${secret.color}60`:undefined,
              }}/>
            ))}

            <motion.div style={{ fontFamily:'monospace', fontSize:9, color:`${secret.color}80`,
              letterSpacing:'0.35em', marginBottom:10 }}
              animate={{ opacity:[0.6,1,0.6] }} transition={{ duration:1,repeat:2 }}>
              ◈ SECRET DISCOVERED ◈
            </motion.div>
            <div style={{ fontFamily:'monospace', fontSize:16, fontWeight:700,
              color:'rgba(255,255,255,0.92)', marginBottom:8, letterSpacing:'0.05em' }}>
              {secret.title}
            </div>
            <div style={{ fontSize:12, color:'rgba(255,255,255,0.45)', fontFamily:'monospace',
              letterSpacing:'0.06em' }}>
              {secret.sub}
            </div>

            {/* Scan sweep */}
            <motion.div style={{ position:'absolute',left:0,right:0,height:1,
              background:`linear-gradient(90deg,transparent,${secret.color}80,transparent)` }}
              animate={{ top:['0%','100%'] }} transition={{ duration:1.2,ease:'linear' }}/>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
