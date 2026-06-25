import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navItems, personal } from '@/data/portfolio'
import { useScrollDirection } from '@/hooks/useScrollDirection'

interface Props {
  onCommandOpen: () => void
}

export default function Navbar({ onCommandOpen }: Props) {
  const { scrollDir, scrollY } = useScrollDirection()
  const [activeSection, setActiveSection] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  const visible = scrollDir === 'up' || scrollY < 60
  const scrolled = scrollY > 40

  useEffect(() => {
    const sections = navItems.map(n => n.href.slice(1))
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (href: string) => {
    const id = href.slice(1)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  const isMac = navigator.platform.toUpperCase().includes('MAC')

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.header
            className="fixed top-0 left-0 right-0 z-[100] flex justify-center pt-4 px-4"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav
              className="flex items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-300"
              style={{
                background: scrolled
                  ? 'rgba(8,8,16,0.8)'
                  : 'rgba(8,8,16,0.4)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: scrolled
                  ? '1px solid rgba(255,255,255,0.08)'
                  : '1px solid rgba(255,255,255,0.05)',
                boxShadow: scrolled
                  ? '0 8px 32px rgba(0,0,0,0.4)'
                  : 'none',
              }}
            >
              {/* Logo */}
              <a
                href="#home"
                onClick={e => { e.preventDefault(); scrollTo('#home') }}
                className="flex items-center gap-2 mr-4 shrink-0"
              >
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                  style={{
                    background: 'linear-gradient(135deg, #4f8ef7, #8b5cf6)',
                  }}
                >
                  SK
                </div>
              </a>

              {/* Desktop nav */}
              <div className="hidden md:flex items-center gap-0.5">
                {navItems.slice(0, 7).map(item => {
                  const id = item.href.slice(1)
                  const active = activeSection === id
                  return (
                    <button
                      key={item.href}
                      onClick={() => scrollTo(item.href)}
                      className="relative px-3 py-1.5 text-xs font-medium rounded-xl transition-colors duration-200"
                      style={{
                        color: active ? '#f0f0f8' : '#6b6b7a',
                      }}
                    >
                      {active && (
                        <motion.span
                          className="absolute inset-0 rounded-xl"
                          style={{ background: 'rgba(255,255,255,0.06)' }}
                          layoutId="navActive"
                          transition={{ duration: 0.2, ease: 'easeOut' }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Right actions */}
              <div className="flex items-center gap-2 ml-3">
                {/* Command palette button */}
                <button
                  onClick={onCommandOpen}
                  className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs transition-colors"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    color: '#4a4a5a',
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                  </svg>
                  <span>{isMac ? '⌘K' : 'Ctrl+K'}</span>
                </button>

                {/* GitHub */}
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center rounded-xl transition-colors"
                  style={{ color: '#4a4a5a' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#f0f0f8')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#4a4a5a')}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>

                {/* Resume */}
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold"
                  style={{
                    background: 'linear-gradient(135deg, #4f8ef7, #8b5cf6)',
                    color: 'white',
                  }}
                >
                  Resume
                </a>

                {/* Mobile menu */}
                <button
                  className="md:hidden w-8 h-8 flex items-center justify-center rounded-xl"
                  style={{ color: '#8b8b9a' }}
                  onClick={() => setMobileOpen(!mobileOpen)}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {mobileOpen ? (
                      <path d="M18 6 6 18M6 6l12 12" />
                    ) : (
                      <>
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <line x1="3" y1="12" x2="21" y2="12" />
                        <line x1="3" y1="18" x2="21" y2="18" />
                      </>
                    )}
                  </svg>
                </button>
              </div>
            </nav>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[99] pt-20 px-4 md:hidden"
            style={{ background: 'rgba(8,8,16,0.97)', backdropFilter: 'blur(24px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <nav className="flex flex-col gap-1 pt-4">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.href}
                  onClick={() => scrollTo(item.href)}
                  className="text-left px-4 py-3.5 rounded-xl text-base font-medium transition-colors"
                  style={{ color: activeSection === item.href.slice(1) ? '#f0f0f8' : '#6b6b7a' }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  {item.label}
                </motion.button>
              ))}
              <div className="mt-6 flex flex-col gap-3 px-4">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  className="btn-primary w-full justify-center"
                >
                  Download Resume
                </a>
                <a
                  href={personal.github}
                  target="_blank"
                  className="btn-secondary w-full justify-center"
                >
                  GitHub
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
