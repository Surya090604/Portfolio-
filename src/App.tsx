import { useState, useEffect, useCallback } from 'react'
import Lenis from 'lenis'

import AIBackground from '@/components/ui/AIBackground'
import LoadingScreen from '@/components/ui/LoadingScreen'
import CustomCursor from '@/components/ui/CustomCursor'
import CommandPalette from '@/components/ui/CommandPalette'
import SectionHUD from '@/components/ui/SectionHUD'
import AITerminal from '@/components/ui/AITerminal'
import AICompanion from '@/components/ui/AICompanion'
import SectionAtmosphere from '@/components/ui/SectionAtmosphere'
import EasterEggs from '@/components/ui/EasterEggs'
import InterviewRoom from '@/components/ui/InterviewRoom'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Experience from '@/components/sections/Experience'
import Projects from '@/components/sections/Projects'
import Research from '@/components/sections/Research'
import Skills from '@/components/sections/Skills'
import Certifications from '@/components/sections/Certifications'
import Achievements from '@/components/sections/Achievements'
import GitHubSection from '@/components/sections/GitHubSection'
import Contact from '@/components/sections/Contact'

const Divider = () => (
  <div className="mx-auto max-w-6xl px-6 md:px-12 lg:px-24">
    <div className="h-px" style={{ background: 'rgba(255,255,255,0.04)' }} />
  </div>
)

export default function App() {
  const [loading, setLoading] = useState(true)
  const [cmdOpen, setCmdOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [classifiedMode, setClassifiedMode] = useState(false)
  const [interviewOpen, setInterviewOpen] = useState(false)

  /* ── Lenis smooth scroll ── */
  useEffect(() => {
    if (loading) return
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    const raf = (time: number) => { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [loading])

  /* ── Keyboard shortcuts ── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const inInput = (e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'TEXTAREA'
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setCmdOpen(o => !o) }
      if ((e.metaKey || e.ctrlKey) && e.key === '`') { e.preventDefault(); setTerminalOpen(o => !o) }
      if (e.key === 'Escape') { setCmdOpen(false); setTerminalOpen(false) }
      // T key opens terminal (not in inputs)
      if (e.key === 't' && !inInput && !cmdOpen && !terminalOpen) setTerminalOpen(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cmdOpen, terminalOpen])

  const handleLoadComplete = useCallback(() => setLoading(false), [])

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadComplete} />}

      {!loading && <AIBackground />}
      <CustomCursor />
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
      <AITerminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />

      {!loading && (
        <>
          <SectionHUD />
          <SectionAtmosphere />
          <AICompanion onOpenTerminal={() => setTerminalOpen(true)} />
          <EasterEggs onActivateClassified={() => setClassifiedMode(c => !c)} />
          <InterviewRoom open={interviewOpen} onClose={() => setInterviewOpen(false)} />
        </>
      )}

      {/* Classified mode: red tint overlay */}
      {classifiedMode && !loading && (
        <div className="fixed inset-0 pointer-events-none z-[100]"
          style={{ background: 'rgba(220,38,38,0.04)', boxShadow: 'inset 0 0 80px rgba(220,38,38,0.08)' }} />
      )}

      <div style={{
        opacity: loading ? 0 : 1,
        transition: 'opacity 0.6s ease',
        visibility: loading ? 'hidden' : 'visible',
        position: 'relative', zIndex: 1,
      }}>
        <Navbar onCommandOpen={() => setCmdOpen(true)} />

        {/* Terminal trigger */}
        {!loading && (
          <button onClick={() => setTerminalOpen(true)}
            className="fixed bottom-6 right-6 z-[500] hidden md:flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium"
            style={{ background: 'rgba(8,8,16,0.88)', border: '1px solid rgba(79,142,247,0.22)',
              color: 'rgba(79,142,247,0.7)', backdropFilter: 'blur(12px)',
              fontFamily: 'monospace', letterSpacing: '0.1em',
              boxShadow: '0 0 20px rgba(79,142,247,0.08)', cursor: 'pointer', transition: 'all 0.2s ease' }}
            onMouseEnter={e=>{const el=e.currentTarget as HTMLElement;el.style.borderColor='rgba(79,142,247,0.45)';el.style.color='#4f8ef7';el.style.boxShadow='0 0 30px rgba(79,142,247,0.18)'}}
            onMouseLeave={e=>{const el=e.currentTarget as HTMLElement;el.style.borderColor='rgba(79,142,247,0.22)';el.style.color='rgba(79,142,247,0.7)';el.style.boxShadow='0 0 20px rgba(79,142,247,0.08)'}}>
            <span>›_</span>
            <span>TERMINAL</span>
            <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.18)' }}>T</span>
          </button>
        )}

        <main>
          <Hero onInterviewOpen={() => setInterviewOpen(true)} />
          <div style={{ background: 'linear-gradient(180deg,rgba(8,8,16,0) 0%,rgba(8,8,16,0.75) 8%,rgba(8,8,16,0.75) 92%,rgba(8,8,16,0) 100%)' }}>
            <About />
            <Divider />
            <Experience />
            <Divider />
            <Projects />
            <Divider />
            <Research />
            <Divider />
            <Skills />
            <Divider />
            <Certifications />
            <Divider />
            <Achievements />
            <Divider />
            <GitHubSection />
            <Divider />
            <Contact />
          </div>
        </main>

        <Footer />
      </div>
    </>
  )
}
