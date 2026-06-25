import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { commandItems, personal } from '@/data/portfolio'

interface Props {
  open: boolean
  onClose: () => void
}

export default function CommandPalette({ open, onClose }: Props) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = commandItems.filter(
    item =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase())
  )

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelected(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  const handleAction = (action: string) => {
    onClose()
    switch (action) {
      case 'github':
        window.open(personal.github, '_blank')
        break
      case 'linkedin':
        window.open(personal.linkedin, '_blank')
        break
      case 'email':
        window.location.href = `mailto:${personal.email}`
        break
      case 'ieee':
        window.open('https://ieeexplore.ieee.org', '_blank')
        break
      case 'resume':
        window.open('/resume.pdf', '_blank')
        break
      case 'projects':
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
        break
      case 'about':
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        break
      case 'experience':
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
        break
      case 'skills':
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
        break
      case 'contact':
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        break
    }
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelected(s => (s + 1) % filtered.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelected(s => (s - 1 + filtered.length) % filtered.length)
    } else if (e.key === 'Enter' && filtered[selected]) {
      handleAction(filtered[selected].action)
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[9990] flex items-start justify-center pt-[15vh]"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-xl mx-4 rounded-2xl overflow-hidden shadow-2xl"
            style={{
              background: 'rgba(19,19,31,0.95)',
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(40px)',
            }}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={e => e.stopPropagation()}
          >
            {/* Search input */}
            <div
              className="flex items-center gap-3 px-4 py-4 border-b"
              style={{ borderColor: 'rgba(255,255,255,0.08)' }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(139,92,246,0.7)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={e => { setQuery(e.target.value); setSelected(0) }}
                onKeyDown={handleKey}
                placeholder="Search commands..."
                className="flex-1 bg-transparent text-sm outline-none placeholder-gray-600"
                style={{ color: '#f0f0f8', fontSize: '14px' }}
              />
              <kbd
                className="text-xs px-2 py-1 rounded"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  color: '#4a4a5a',
                  fontSize: '11px',
                  fontFamily: 'JetBrains Mono, monospace',
                }}
              >
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="py-2 max-h-80 overflow-y-auto">
              {filtered.length === 0 ? (
                <p className="px-4 py-6 text-center text-sm" style={{ color: '#4a4a5a' }}>
                  No results found
                </p>
              ) : (
                filtered.map((item, i) => (
                  <button
                    key={item.action}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors"
                    style={{
                      background:
                        i === selected
                          ? 'rgba(79,142,247,0.1)'
                          : 'transparent',
                      borderLeft:
                        i === selected
                          ? '2px solid rgba(79,142,247,0.6)'
                          : '2px solid transparent',
                    }}
                    onMouseEnter={() => setSelected(i)}
                    onClick={() => handleAction(item.action)}
                  >
                    <span className="text-xl w-7 text-center">{item.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium" style={{ color: '#f0f0f8' }}>
                        {item.label}
                      </p>
                      <p className="text-xs truncate" style={{ color: '#4a4a5a' }}>
                        {item.description}
                      </p>
                    </div>
                    {i === selected && (
                      <kbd
                        className="text-xs px-2 py-1 rounded shrink-0"
                        style={{
                          background: 'rgba(79,142,247,0.15)',
                          color: '#60a5fa',
                          fontSize: '10px',
                          fontFamily: 'JetBrains Mono, monospace',
                        }}
                      >
                        ↵
                      </kbd>
                    )}
                  </button>
                ))
              )}
            </div>

            {/* Footer */}
            <div
              className="flex items-center gap-4 px-4 py-3 border-t"
              style={{ borderColor: 'rgba(255,255,255,0.06)' }}
            >
              <div className="flex items-center gap-1.5">
                <kbd className="text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.05)', color: '#4a4a5a', fontSize: '10px', fontFamily: 'monospace' }}>↑</kbd>
                <kbd className="text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.05)', color: '#4a4a5a', fontSize: '10px', fontFamily: 'monospace' }}>↓</kbd>
                <span className="text-xs" style={{ color: '#4a4a5a' }}>Navigate</span>
              </div>
              <div className="flex items-center gap-1.5">
                <kbd className="text-xs px-1.5 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.05)', color: '#4a4a5a', fontSize: '10px', fontFamily: 'monospace' }}>↵</kbd>
                <span className="text-xs" style={{ color: '#4a4a5a' }}>Select</span>
              </div>
              <div className="ml-auto text-xs" style={{ color: '#2a2a3a' }}>
                Surya's Portfolio
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
