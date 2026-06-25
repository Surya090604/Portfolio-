import { useRef, useState } from 'react'
import { motion, useSpring, useMotionValue } from 'framer-motion'

interface Props {
  children: React.ReactNode
  strength?: number
  className?: string
  style?: React.CSSProperties
  onClick?: () => void
}

export default function MagneticButton({
  children,
  strength = 0.35,
  className,
  style,
  onClick,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 200, damping: 20, mass: 0.6 })
  const y = useSpring(rawY, { stiffness: 200, damping: 20, mass: 0.6 })
  const scale = useSpring(1, { stiffness: 300, damping: 25 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    rawX.set((e.clientX - cx) * strength)
    rawY.set((e.clientY - cy) * strength)
  }

  const handleMouseEnter = () => {
    setHovering(true)
    scale.set(1.04)
  }

  const handleMouseLeave = () => {
    setHovering(false)
    rawX.set(0)
    rawY.set(0)
    scale.set(1)
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y, scale, display: 'inline-block', ...(style as React.CSSProperties) }}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
    >
      {/* Inner glow sweep on hover */}
      <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 'inherit' }}>
        {hovering && (
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.12) 50%, transparent 65%)',
              zIndex: 1,
              pointerEvents: 'none',
            }}
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          />
        )}
        <div style={{ position: 'relative', zIndex: 2 }}>{children}</div>
      </div>
    </motion.div>
  )
}
