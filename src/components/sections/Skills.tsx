import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SkillsNetwork from './SkillsNetwork'

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="relative py-32 px-6 md:px-12 lg:px-24">
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 opacity-8 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #4f8ef7, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.p
          className="section-label mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Technical Skills
        </motion.p>

        <motion.h2
          className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          style={{ color: '#f0f0f8' }}
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          What I Work With
        </motion.h2>

        <motion.p
          className="text-base mb-12 max-w-xl"
          style={{ color: '#6b6b7a' }}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          An interconnected toolkit spanning AI, cloud infrastructure, security, and full-stack
          engineering. Hover any node to explore skill relationships.
        </motion.p>

        {/* Interactive neural graph */}
        <motion.div
          className="rounded-3xl overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.015)',
            border: '1px solid rgba(255,255,255,0.05)',
          }}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="pt-6 pb-4 px-6">
            <SkillsNetwork />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
