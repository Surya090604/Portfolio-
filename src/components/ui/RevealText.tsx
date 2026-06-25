import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

type AnimationType = 'slide-up' | 'blur-in' | 'fade' | 'gradient-sweep'
type SplitType = 'word' | 'char'

interface Props {
  children: string
  type?: SplitType
  animation?: AnimationType
  delay?: number
  stagger?: number
  duration?: number
  className?: string
  style?: React.CSSProperties
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div'
  once?: boolean
}

const getVariants = (animation: AnimationType) => {
  switch (animation) {
    case 'slide-up':
      return {
        hidden: { y: '110%', opacity: 0 },
        visible: {
          y: 0,
          opacity: 1,
          transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
        },
      }
    case 'blur-in':
      return {
        hidden: { opacity: 0, filter: 'blur(12px)', y: 8 },
        visible: {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          transition: { duration: 0.65, ease: 'easeOut' },
        },
      }
    case 'gradient-sweep':
      return {
        hidden: { opacity: 0, x: -8 },
        visible: {
          opacity: 1,
          x: 0,
          transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
        },
      }
    default:
      return {
        hidden: { opacity: 0, y: 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: 'easeOut' },
        },
      }
  }
}

export default function RevealText({
  children,
  type = 'word',
  animation = 'slide-up',
  delay = 0,
  stagger = 0.055,
  duration,
  className,
  style,
  as: Tag = 'div',
  once = true,
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref as React.RefObject<HTMLElement>, {
    once,
    margin: '-5% 0px -5% 0px',
  })

  const variants = getVariants(animation)
  const items = type === 'word' ? children.split(' ') : children.split('')

  const container = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: stagger,
      },
    },
  }

  const needsClip = animation === 'slide-up'

  return (
    <Tag style={{ ...(style as React.CSSProperties) }} className={className}>
      <motion.span
        ref={ref as React.Ref<HTMLSpanElement>}
        style={{ display: 'block', overflow: needsClip ? 'hidden' : 'visible' }}
        variants={container}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {items.map((item, i) => (
          <span
            key={i}
            style={{ display: 'inline-block', overflow: needsClip ? 'hidden' : 'visible' }}
          >
            <motion.span
              style={{ display: 'inline-block' }}
              variants={variants}
            >
              {item}
              {type === 'word' && i < items.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
