import { useState, useEffect } from 'react'

export function useScrollDirection() {
  const [scrollDir, setScrollDir] = useState<'up' | 'down'>('up')
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    let lastScrollY = window.scrollY

    const updateScrollDir = () => {
      const currentScrollY = window.scrollY
      setScrollY(currentScrollY)
      if (Math.abs(currentScrollY - lastScrollY) < 5) return
      setScrollDir(currentScrollY > lastScrollY ? 'down' : 'up')
      lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', updateScrollDir, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollDir)
  }, [])

  return { scrollDir, scrollY }
}
