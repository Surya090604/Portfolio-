import { motion } from 'framer-motion'
import { personal } from '@/data/portfolio'

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative py-12 px-6 md:px-12 lg:px-24 border-t"
      style={{ borderColor: 'rgba(255,255,255,0.05)' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
            style={{ background: 'linear-gradient(135deg, #4f8ef7, #8b5cf6)' }}
          >
            SK
          </div>
          <div>
            <p className="text-sm font-medium" style={{ color: '#f0f0f8' }}>
              {personal.name}
            </p>
            <p className="text-xs" style={{ color: '#2a2a3a' }}>
              © {year} · All rights reserved
            </p>
          </div>
        </div>

        {/* Center links */}
        <div className="flex items-center gap-6">
          {[
            { label: 'GitHub', href: personal.github },
            { label: 'LinkedIn', href: personal.linkedin },
            { label: 'Email', href: `mailto:${personal.email}` },
          ].map(l => (
            <a
              key={l.label}
              href={l.href}
              target={l.label !== 'Email' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="text-xs transition-colors duration-200"
              style={{ color: '#2a2a3a' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#6b6b7a')}
              onMouseLeave={e => (e.currentTarget.style.color = '#2a2a3a')}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Back to top */}
        <motion.button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-xs px-4 py-2 rounded-xl transition-all"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
            color: '#4a4a5a',
          }}
          whileHover={{ y: -2, color: '#8b8b9a' }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }} />
          </svg>
          Back to top
        </motion.button>
      </div>
    </footer>
  )
}
