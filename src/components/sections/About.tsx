import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { about, personal } from '@/data/portfolio'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}
const fromLeft = {
  hidden: { opacity: 0, x: -36, filter: 'blur(6px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
}
const fromRight = {
  hidden: { opacity: 0, x: 36, filter: 'blur(6px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.08 } },
}

const stats = [
  { label: 'Education', value: 'BITS Pilani', sub: 'Hyderabad Campus' },
  { label: 'Degree', value: 'B.Tech', sub: 'Mechanical Engineering' },
  { label: 'Graduation', value: '2026', sub: 'Expected May' },
  { label: 'Published', value: 'IEEE', sub: 'ICNGN 2025' },
]

const INTERESTS = [
  'Artificial Intelligence','Generative AI','Machine Learning',
  'Cloud Computing','Cyber Security','Backend Engineering',
  'Data Engineering','LLMs & NLP',
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-32 px-6 md:px-12 lg:px-24">
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          <motion.p className="section-label mb-4" variants={itemVariants}>About Me</motion.p>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-16 leading-tight"
            style={{ color: '#f0f0f8' }}
            variants={itemVariants}>
            {about.headline}
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: Story — slides in from left */}
            <motion.div className="space-y-6" variants={fromLeft}>
              {about.story.map((paragraph, i) => (
                <p key={i} className="text-base md:text-lg leading-relaxed"
                  style={{ color: i === 0 ? '#c4c4d0' : '#8b8b9a' }}>
                  {paragraph}
                </p>
              ))}
              <div className="pt-4">
                <p className="text-xs font-semibold mb-3" style={{ color: '#4a4a5a', letterSpacing: '0.1em' }}>
                  TECHNICAL INTERESTS
                </p>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map((interest, i) => (
                    <motion.span
                      key={interest}
                      className="skill-tag"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.4 + i * 0.05, duration: 0.3 }}
                      whileHover={{ color: '#a78bfa', borderColor: 'rgba(139,92,246,0.3)', y: -2 }}>
                      {interest}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: Stats + education — slides in from right */}
            <motion.div className="space-y-8" variants={fromRight}>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="p-5 rounded-2xl"
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.25 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ borderColor: 'rgba(79,142,247,0.2)', y: -2 }}>
                    <p className="text-xs mb-1" style={{ color: '#4a4a5a', letterSpacing: '0.05em' }}>{stat.label}</p>
                    <p className="text-lg font-bold" style={{ color: '#f0f0f8' }}>{stat.value}</p>
                    <p className="text-sm" style={{ color: '#6b6b7a' }}>{stat.sub}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="p-6 rounded-2xl"
                style={{ background: 'rgba(79,142,247,0.04)', border: '1px solid rgba(79,142,247,0.12)' }}
                variants={itemVariants}
                whileHover={{ borderColor: 'rgba(79,142,247,0.22)' }}>
                <div className="flex items-start gap-4">
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-lg"
                    style={{ background: 'rgba(79,142,247,0.1)' }}
                    animate={{ boxShadow: ['0 0 0 0 rgba(79,142,247,0)', '0 0 15px 4px rgba(79,142,247,0.15)', '0 0 0 0 rgba(79,142,247,0)'] }}
                    transition={{ duration: 3, repeat: Infinity }}>
                    🎓
                  </motion.div>
                  <div>
                    <p className="font-semibold mb-0.5" style={{ color: '#f0f0f8' }}>BITS Pilani, Hyderabad Campus</p>
                    <p className="text-sm mb-1" style={{ color: '#60a5fa' }}>B.Tech — Mechanical Engineering</p>
                    <p className="text-xs" style={{ color: '#6b6b7a' }}>Sep 2022 – May 2026 · Hyderabad, India</p>
                    <p className="text-xs mt-2" style={{ color: '#4a4a5a' }}>
                      One of India's premier technical institutes. Pursuing interdisciplinary research in AI, cloud computing, and security alongside core engineering.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div className="flex gap-3" variants={itemVariants}>
                {[
                  { href: personal.linkedin, label: 'LinkedIn', hoverColor: '#60a5fa', borderHover: 'rgba(79,142,247,0.3)', icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  )},
                  { href: personal.github, label: 'GitHub', hoverColor: '#a78bfa', borderHover: 'rgba(139,92,246,0.3)', icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  )},
                ].map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all duration-200"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', color: '#8b8b9a' }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = link.borderHover
                      ;(e.currentTarget as HTMLElement).style.color = link.hoverColor
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)'
                      ;(e.currentTarget as HTMLElement).style.color = '#8b8b9a'
                    }}>
                    {link.icon}
                    {link.label}
                  </a>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
