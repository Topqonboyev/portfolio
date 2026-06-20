'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  className?: string
  /** Animation direction the element enters from */
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade'
  /** Delay in ms before the animation starts */
  delay?: number
  /** Animation duration in ms */
  duration?: number
}

const offsets: Record<NonNullable<RevealProps['direction']>, string> = {
  up: 'translateY(48px)',
  down: 'translateY(-48px)',
  left: 'translateX(48px)',
  right: 'translateX(-48px)',
  fade: 'translateY(0px)',
}

/**
 * Wraps a section so it animates in every time it scrolls into view
 * and animates back out every time it leaves — not just on first load.
 */
export default function Reveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 700,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Re-triggers on every enter/exit, both scrolling down and up
        setVisible(entry.isIntersecting)
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -8% 0px',
      }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate(0, 0)' : offsets[direction],
        transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  )
}
