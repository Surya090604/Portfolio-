import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { achievements } from '@/data/portfolio'

function CountUp({ target, suffix = '', duration = 1600 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const started = useRef(false)
  const nodeRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(nodeRef, { once: true })
  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    const start = performance.now()
    const step = (ts: number) => {
      const p = Math.min((ts - start) / duration, 1)
      const e = 1 - Math.pow(1 - p, 3)
      setCount(Math.floor(e * target))
      if (p < 1) requestAnimationFrame(step)
      else setCount(target)
    }
    requestAnimationFrame(step)
  }, [inView, target, duration])
  return <span ref={nodeRef}>{count}{suffix}</span>
}

const highlights = [
  { icon: '🎓', title: 'BITS Pilani', subtitle: 'Hyderabad Campus', color: '#4f8ef7',
    description: "One of India's most prestigious technical universities — pursuing B.Tech while conducting research in AI and cloud security." },
  { icon: '🔬', title: 'Bosch WILP', subtitle: 'Pentest Lab Internship', color: '#8b5cf6',
    description: 'Designed a hybrid ML-LLM security framework at one of Germany\'s largest multinational engineering corporations.' },
  { icon: '📄', title: 'IEEE Publication', subtitle: 'ICNGN 2025, Singapore', color: '#22d3ee',
    description: 'Peer-reviewed and published in IEEE — presented at two international conferences across Singapore and India.' },
  { icon: '☁️', title: 'Google Cloud', subtitle: 'Professional Data Engineer', color: '#34d399',
    description: 'Industry-recognized professional certification in cloud data engineering, BigQuery, and scalable data pipelines.' },
]

export default function Achievements() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="achievements" className="relative py-32 px-6 md:px-12 lg:px-24">
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 w-[700px] h-48 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.15), transparent 70%)', filter: 'blur(40px)' }}
      />
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.p className="section-label mb-4 text-center"
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
          Achievements
        </motion.p>
        <motion.h2
          className="text-4xl md:text-5xl font-bold tracking-tight mb-16 text-center"
          style={{ color: '#f0f0f8' }}
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
          By the Numbers
        </motion.h2>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-20">
          {achievements.map((a, i) => (
            <motion.div key={a.label}
              className="p-5 rounded-2xl text-center relative overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
              initial={{ opacity: 0, y: 28, scale: 0.88 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, borderColor: 'rgba(79,142,247,0.25)', boxShadow: '0 16px 40px rgba(79,142,247,0.08)' }}>
              <motion.div className="text-2xl mb-2"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}>
                {a.icon}
              </motion.div>
              <div className="text-3xl font-black mb-1"
                style={{ background: 'linear-gradient(135deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                <CountUp target={a.value} suffix={a.suffix} duration={1600} />
              </div>
              <p className="text-xs" style={{ color: '#4a4a5a', lineHeight: 1.4 }}>{a.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Highlights */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((h, i) => (
            <motion.div key={h.title}
              className="group p-6 rounded-2xl relative overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, borderColor: h.color + '35', boxShadow: '0 20px 50px rgba(0,0,0,0.3), 0 0 20px ' + h.color + '12' }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{ background: 'radial-gradient(circle at 30% 30%, ' + h.color + '06, transparent 60%)' }} />
              <motion.div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 relative z-10"
                style={{ background: h.color + '15' }}
                animate={{ boxShadow: ['0 0 0 0 ' + h.color + '00', '0 0 15px 3px ' + h.color + '20', '0 0 0 0 ' + h.color + '00'] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
                whileHover={{ scale: 1.1, rotate: 5 }}>
                {h.icon}
              </motion.div>
              <h3 className="font-semibold mb-0.5 relative z-10" style={{ color: '#f0f0f8' }}>{h.title}</h3>
              <p className="text-xs mb-3 relative z-10" style={{ color: h.color }}>{h.subtitle}</p>
              <p className="text-xs leading-relaxed relative z-10" style={{ color: '#6b6b7a' }}>{h.description}</p>
              <motion.div className="absolute bottom-0 left-0 h-px"
                style={{ background: 'linear-gradient(90deg, ' + h.color + ', transparent)' }}
                initial={{ width: 0 }} whileHover={{ width: '100%' }} transition={{ duration: 0.4 }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
