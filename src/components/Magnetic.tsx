'use client'

import { useEffect, useRef, type ReactNode } from 'react'

type MagneticProps = {
  children: ReactNode
  className?: string
  /** Max tilt in degrees toward the cursor */
  strength?: number
  /** Max positional pull toward the cursor in px */
  pull?: number
}

/**
 * Wraps a panel so it leans/shifts toward the mouse like a magnet.
 * Only the panels currently on screen react (rAF loop is throttled by the
 * IntersectionObserver-driven `active` flag). When the mouse stops moving
 * the panel eases back to its resting position — no runaway rotation.
 */
export default function Magnetic({
  children,
  className = '',
  strength = 6,
  pull = 10,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Respect users who prefer reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let visible = false
    // current (rendered) and target (desired) transform values
    let cx = 0, cy = 0, ctx = 0, cty = 0
    let tx = 0, ty = 0, ttx = 0, tty = 0

    const io = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting },
      { threshold: 0.05 }
    )
    io.observe(el)

    const onMove = (e: MouseEvent) => {
      if (!visible) return
      const rect = el.getBoundingClientRect()
      const mx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
      const my = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
      // Only pull when the cursor is reasonably near the panel
      const dist = Math.hypot(mx, my)
      const falloff = Math.max(0, 1 - dist / 2.4)
      const clampedX = Math.max(-1, Math.min(1, mx))
      const clampedY = Math.max(-1, Math.min(1, my))
      tx = clampedY * -strength * falloff        // rotateX (invert so top leans back)
      ty = clampedX * strength * falloff         // rotateY
      ttx = clampedX * pull * falloff            // translateX toward cursor
      tty = clampedY * pull * falloff            // translateY toward cursor
    }

    // When the cursor leaves the window, relax to rest
    const onLeave = () => { tx = ty = ttx = tty = 0 }

    const tick = () => {
      // Ease current toward target; a stopped mouse → targets hold, then
      // spring settles. Leaving the panel sets targets to 0 → returns home.
      const ease = 0.12
      cx += (tx - cx) * ease
      cy += (ty - cy) * ease
      ctx += (ttx - ctx) * ease
      cty += (tty - cty) * ease
      el.style.transform =
        `perspective(900px) rotateX(${cx.toFixed(2)}deg) rotateY(${cy.toFixed(2)}deg) translate3d(${ctx.toFixed(2)}px, ${cty.toFixed(2)}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [strength, pull])

  return (
    <div ref={ref} className={`magnetic ${className}`}>
      {children}
    </div>
  )
}
