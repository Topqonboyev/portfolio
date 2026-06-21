'use client'

import { useState, useRef, useEffect } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  // Offset the evading ball button gets pushed to when the mouse nears it
  const [dodge, setDodge] = useState({ x: 0, y: 0 })
  const btnRef = useRef<HTMLButtonElement>(null)
  // Fixed-size wrapper — its centre is the ball's resting "home" position,
  // which never moves even while the ball itself is translated away.
  const homeRef = useRef<HTMLDivElement>(null)

  // Web3Forms access key (set NEXT_PUBLIC_WEB3FORMS_KEY in .env.local)
  const ACCESS_KEY =
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY || 'a55c0d85-d752-495e-b513-15809f7abb1b'

  // Button is only active once the required fields are filled
  const ready =
    form.name.trim() !== '' && form.email.trim() !== '' && form.message.trim() !== ''

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!ready || sending) return
    setSending(true)
    setError('')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: form.name,
          email: form.email,
          subject: form.subject || `Portfolio orqali yangi xabar — ${form.name}`,
          message: form.message,
          from_name: 'Portfolio Contact Form',
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSubmitted(true)
        setDodge({ x: 0, y: 0 })
        setForm({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setSubmitted(false), 4000)
      } else {
        setError(data.message || "Xabar yuborilmadi. Qaytadan urinib ko'ring.")
      }
    } catch {
      setError("Tarmoq xatosi. Internetni tekshirib, qaytadan urinib ko'ring.")
    } finally {
      setSending(false)
    }
  }

  // While disabled, the ball runs away from the cursor anywhere on screen.
  // Tracked on window (not just the form) so it dodges even when it flees
  // outside the form bounds — otherwise mousemove events stop arriving.
  useEffect(() => {
    if (ready) {
      setDodge({ x: 0, y: 0 })
      return
    }
    const RADIUS = 130 // start fleeing when the cursor is this close (px)
    const onMove = (e: MouseEvent) => {
      const home = homeRef.current
      if (!home) return
      const rect = home.getBoundingClientRect()
      // resting centre of the ball (wrapper centre — never moves)
      const hx = rect.left + rect.width / 2
      const hy = rect.top + rect.height / 2
      // current ball centre = home + present offset
      setDodge((prev) => {
        const cx = hx + prev.x
        const cy = hy + prev.y
        const dx = e.clientX - cx
        const dy = e.clientY - cy
        const dist = Math.hypot(dx, dy) || 0.001
        if (dist >= RADIUS) return prev
        const force = (RADIUS - dist) * 1.7
        const nx = prev.x - (dx / dist) * force
        const ny = prev.y - (dy / dist) * force
        return {
          x: Math.max(-150, Math.min(150, nx)),
          y: Math.max(-110, Math.min(110, ny)),
        }
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [ready])

  const inputClass =
    'w-full px-4 py-3 rounded-xl text-sm text-slate-200 placeholder-slate-600 focus:outline-none transition-all duration-200'
  const inputStyle = {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
  }
  const inputFocusStyle = {
    borderColor: 'rgba(139,92,246,0.5)',
    boxShadow: '0 0 0 3px rgba(139,92,246,0.1)',
  }

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="orb w-[500px] h-[500px] bg-violet-700 opacity-10 bottom-0 right-0" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-xs font-mono text-violet-400 mb-2 tracking-widest uppercase">Get in Touch</p>
          <h2 className="font-display font-bold text-3xl xl:text-4xl text-white">
            Let's Build Something{' '}
            <span style={{
              background: 'linear-gradient(135deg, #a78bfa, #06b6d4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Amazing
            </span>
          </h2>
          <p className="text-slate-400 text-sm mt-3">
            Have a project in mind? Let's collaborate and create something extraordinary.
          </p>
        </div>

        <div className="section-line mb-12" />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-8">
          {/* Left: info */}
          <div className="space-y-4">
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
                label: 'Email',
                value: 'Umurzoquz08@gmail.com',
                color: '#7c3aed',
                href: 'mailto:Umurzoquz08@gmail.com',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.18 1.897-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.064-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212-.07-.063-.174-.041-.249-.024-.106.024-1.793 1.14-5.062 3.345-.479.328-.913.488-1.301.479-.428-.009-1.252-.242-1.865-.44-.752-.244-1.349-.373-1.297-.787.027-.216.327-.437.898-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.357 4.025-1.594 4.476-1.6.099-.001.321.022.464.139.119.099.152.232.169.327.022.114.038.314.022.514z" />
                  </svg>
                ),
                label: 'Telegram',
                value: '@TOPQONBAYEV_UMURZOQ',
                color: '#06b6d4',
                href: 'https://t.me/TOPQONBAYEV_UMURZOQ',
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                label: 'Location',
                value: 'Toshkent, O\'zbekiston',
                color: '#a855f7',
                href: '#',
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="glass-card p-4 flex items-center gap-4 transition-all duration-300 hover:scale-[1.02]"
                style={{
                  boxShadow: `0 0 20px ${item.color}15`,
                }}
              >
                <div
                  className="p-2.5 rounded-xl shrink-0"
                  style={{
                    background: `${item.color}15`,
                    color: item.color,
                    border: `1px solid ${item.color}25`,
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-slate-500">{item.label}</p>
                  <p className="text-sm font-medium text-slate-200 mt-0.5">{item.value}</p>
                </div>
              </a>
            ))}

            {/* Status */}
            <div
              className="glass-card p-4 flex items-center gap-3"
              style={{ border: '1px solid rgba(16,185,129,0.2)', background: 'rgba(16,185,129,0.06)' }}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <div>
                <p className="text-sm font-medium text-emerald-400">Available for Freelance</p>
                <p className="text-xs text-slate-500 mt-0.5">Yangi loyihalar uchun ochiqman</p>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="glass-card animated-border p-6">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center py-10 text-center">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)' }}
                >
                  <svg className="w-8 h-8 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display font-semibold text-white mb-1">Xabar yuborildi!</h3>
                <p className="text-slate-400 text-sm">Tez orada siz bilan bog'lanaman.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 mb-1.5 block">Ism</label>
                    <input
                      type="text"
                      placeholder="Ismingiz"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                      className={inputClass}
                      style={inputStyle}
                      onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                      onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 mb-1.5 block">Email</label>
                    <input
                      type="email"
                      placeholder="email@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                      className={inputClass}
                      style={inputStyle}
                      onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                      onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1.5 block">Mavzu</label>
                  <input
                    type="text"
                    placeholder="Qanday yordam kerak?"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className={inputClass}
                    style={inputStyle}
                    onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                    onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1.5 block">Xabar</label>
                  <textarea
                    placeholder="Loyihangiz haqida aytib bering..."
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    className={`${inputClass} resize-none`}
                    style={inputStyle}
                    onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                    onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                  />
                </div>
                {/* Send button: small round ball while disabled, evades the
                    cursor and rolls; expands into a normal button once ready */}
                <div ref={homeRef} className="flex justify-center pt-1" style={{ minHeight: 52 }}>
                  <button
                    ref={btnRef}
                    type="submit"
                    aria-disabled={!ready}
                    aria-label="Xabar Yuborish"
                    className="font-semibold text-white text-sm flex items-center justify-center gap-2 overflow-hidden"
                    style={{
                      background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                      width: ready ? '100%' : '44px',
                      height: ready ? '48px' : '44px',
                      borderRadius: ready ? '12px' : '9999px',
                      opacity: ready ? 1 : 0.85,
                      cursor: ready ? 'pointer' : 'not-allowed',
                      // While disabled, let the cursor pass through so it can
                      // never "catch" the ball — dodging is tracked on window
                      pointerEvents: ready ? 'auto' : 'none',
                      transform: ready
                        ? 'translate(0,0) rotate(0deg)'
                        : `translate(${dodge.x}px, ${dodge.y}px) rotate(${dodge.x * 2}deg)`,
                      boxShadow: ready
                        ? '0 0 25px rgba(124,58,237,0.35)'
                        : '0 6px 16px rgba(124,58,237,0.4)',
                      transition:
                        'width 0.35s cubic-bezier(0.34,1.56,0.64,1), height 0.35s cubic-bezier(0.34,1.56,0.64,1), border-radius 0.35s ease, transform 0.25s cubic-bezier(0.22,1,0.36,1), opacity 0.3s ease',
                    }}
                  >
                    {ready ? (
                      sending ? (
                        <>
                          <svg className="w-4 h-4 shrink-0 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          <span className="whitespace-nowrap">Yuborilmoqda...</span>
                        </>
                      ) : (
                        <>
                          <span className="whitespace-nowrap">Xabar Yuborish</span>
                          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                          </svg>
                        </>
                      )
                    ) : (
                      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    )}
                  </button>
                </div>
                {!ready && (
                  <p className="text-center text-[11px] text-slate-500 -mt-1">
                    Ism, email va xabarni to'ldiring — tugma faollashadi
                  </p>
                )}
                {error && (
                  <p className="text-center text-[11px] text-red-400 -mt-1">{error}</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
