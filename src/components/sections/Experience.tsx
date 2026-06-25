import { useState, useRef } from 'react'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { experience } from '@/data/portfolio'

const TYPE_ICON: Record<string, string> = { Internship: '◈', Leadership: '★', Freelance: '◆' }
const TYPE_HUE: Record<string, number> = { Internship: 215, Leadership: 270, Freelance: 35 }

const STATUS_LABELS: Record<string, string> = {
  Internship: 'MISSION COMPLETE',
  Leadership: 'MISSION COMPLETE',
  Freelance: 'MISSION COMPLETE',
}

export default function Experience() {
  const [expanded, setExpanded] = useState<number | null>(1)
  const sectionRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 85%', 'end 30%'] })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="experience" className="relative py-32 px-6 md:px-12 lg:px-24">
      <div className="absolute right-0 top-0 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.12), transparent 70%)', filter: 'blur(80px)', opacity: 0.08 }} />
      <div className="max-w-4xl mx-auto" ref={sectionRef}>
        <div className="flex items-center gap-4 mb-4">
          <motion.p className="section-label"
            initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5 }}>
            Experience
          </motion.p>
          <motion.span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(139,92,246,0.5)', letterSpacing: '0.2em' }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}>
            MISSION HISTORY
          </motion.span>
        </div>
        <motion.h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" style={{ color: '#f0f0f8' }}
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>
          Where I&apos;ve Worked
        </motion.h2>
        <motion.p className="text-base mb-16" style={{ color: '#6b6b7a' }}
          initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }}>
          Research internships, leadership roles, and freelance work across AI, security, and web development.
        </motion.p>

        <div className="relative" ref={timelineRef}>
          {/* Growing timeline line */}
          <div className="absolute left-5 top-5 bottom-5 w-px overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)' }}>
            <motion.div className="absolute top-0 left-0 w-full origin-top"
              style={{ height: '100%', background: 'linear-gradient(180deg, rgba(79,142,247,0.7) 0%, rgba(139,92,246,0.4) 60%, transparent 100%)', scaleY: lineScaleY }} />
          </div>

          <div className="space-y-5">
            {experience.map((exp, i) => {
              const isExpanded = expanded === exp.id
              const hue = TYPE_HUE[exp.type] ?? 215
              return (
                <motion.div key={exp.id} className="relative pl-14"
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.65, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}>

                  {/* Timeline node */}
                  <div className="absolute left-0 top-5">
                    <motion.div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold z-10"
                      style={{
                        background: `linear-gradient(135deg, hsl(${hue},75%,55%), hsl(${hue + 40},75%,55%))`,
                        color: 'rgba(255,255,255,0.9)',
                        fontFamily: 'monospace',
                      }}
                      animate={isExpanded ? {
                        boxShadow: [`0 0 0 0 hsla(${hue},80%,60%,0.4)`, `0 0 0 12px hsla(${hue},80%,60%,0)`, `0 0 0 0 hsla(${hue},80%,60%,0)`]
                      } : { boxShadow: 'none' }}
                      transition={{ duration: 1.6, repeat: isExpanded ? Infinity : 0 }}>
                      {TYPE_ICON[exp.type] ?? '◈'}
                    </motion.div>
                  </div>

                  {/* Card */}
                  <motion.div className="rounded-2xl overflow-hidden cursor-pointer"
                    style={{
                      background: isExpanded ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)',
                      border: '1px solid ' + (isExpanded ? `hsla(${hue},60%,55%,0.25)` : 'rgba(255,255,255,0.06)'),
                    }}
                    onClick={() => setExpanded(isExpanded ? null : exp.id)}
                    whileHover={{ borderColor: `hsla(${hue},60%,55%,0.3)`, y: -2 }}
                    transition={{ duration: 0.2 }}>

                    <motion.div className="h-px"
                      style={{ background: `linear-gradient(90deg, hsl(${hue},75%,55%), transparent)` }}
                      animate={{ opacity: isExpanded ? 1 : 0 }} transition={{ duration: 0.3 }} />

                    <div className="p-5 flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="px-2 py-0.5 rounded-md text-xs font-medium"
                            style={{ background: `hsla(${hue},70%,55%,0.12)`, color: `hsl(${hue},80%,72%)` }}>
                            {exp.type}
                          </span>
                          {/* Mission complete badge */}
                          <span className="px-2 py-0.5 rounded-md text-xs font-medium"
                            style={{ background: 'rgba(52,211,153,0.08)', color: 'rgba(52,211,153,0.7)', border: '1px solid rgba(52,211,153,0.15)', fontFamily: 'monospace', letterSpacing: '0.08em', fontSize: 9 }}>
                            {STATUS_LABELS[exp.type]}
                          </span>
                          <span className="text-xs font-mono" style={{ color: '#3a3a4a' }}>{exp.period}</span>
                        </div>
                        <h3 className="text-base font-semibold mb-0.5" style={{ color: '#f0f0f8' }}>{exp.company}</h3>
                        <p className="text-sm" style={{ color: '#8b8b9a' }}>{exp.role}</p>
                      </div>
                      <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0 mt-1">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3a3a4a" strokeWidth="2">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </motion.div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden">
                          <div className="px-5 pb-6 pt-0 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                            <p className="text-sm mb-5 pt-4 leading-relaxed" style={{ color: '#8b8b9a' }}>{exp.description}</p>
                            <div className="space-y-2.5 mb-5">
                              {exp.achievements.map((ach, j) => (
                                <motion.div key={j} className="flex items-start gap-3"
                                  initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: j * 0.06, duration: 0.4 }}>
                                  <motion.div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                                    style={{ background: `hsl(${hue},70%,60%)` }}
                                    animate={{ opacity: [0.5, 1, 0.5] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: j * 0.3 }} />
                                  <p className="text-sm leading-relaxed" style={{ color: '#8b8b9a' }}>{ach}</p>
                                </motion.div>
                              ))}
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {exp.tech.map((t, ti) => (
                                <motion.span key={t} className="skill-tag"
                                  initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: ti * 0.04 + 0.1, duration: 0.3 }}
                                  whileHover={{ color: `hsl(${hue},80%,72%)`, borderColor: `hsla(${hue},60%,55%,0.3)`, background: `hsla(${hue},60%,55%,0.08)` }}>
                                  {t}
                                </motion.span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
