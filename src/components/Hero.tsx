'use client'

import { useState, useEffect } from 'react'
import Magnetic from './Magnetic'

const codeLines = [
  { indent: 0, content: [{ type: 'comment', text: '// Creative Developer' }] },
  { indent: 0, content: [] },
  { indent: 0, content: [{ type: 'keyword', text: 'const' }, { type: 'text', text: ' ' }, { type: 'variable', text: 'developer' }, { type: 'text', text: ' = {' }] },
  { indent: 1, content: [{ type: 'string', text: 'name' }, { type: 'text', text: ': ' }, { type: 'value', text: '"Umurzoq Topqonbayev"' }, { type: 'text', text: ',' }] },
  { indent: 1, content: [{ type: 'string', text: 'role' }, { type: 'text', text: ': ' }, { type: 'value', text: '"Frontend Developer"' }, { type: 'text', text: ',' }] },
  { indent: 1, content: [{ type: 'string', text: 'since' }, { type: 'text', text: ': ' }, { type: 'value', text: '2025' }, { type: 'text', text: ',' }] },
  { indent: 1, content: [{ type: 'string', text: 'skills' }, { type: 'text', text: ': ' }, { type: 'bracket', text: '[' }, { type: 'value', text: '"React"' }, { type: 'text', text: ', ' }, { type: 'value', text: '"JavaScript"' }, { type: 'text', text: ', ' }, { type: 'value', text: '"Tailwind"' }, { type: 'bracket', text: ']' }, { type: 'text', text: ',' }] },
  { indent: 1, content: [{ type: 'string', text: 'mission' }, { type: 'text', text: ': ' }, { type: 'value', text: '"Become a high-level futuristic developer"' }, { type: 'text', text: ',' }] },
  { indent: 0, content: [{ type: 'bracket', text: '};' }] },
  { indent: 0, content: [] },
  { indent: 0, content: [{ type: 'keyword', text: 'function' }, { type: 'text', text: ' ' }, { type: 'func', text: 'createImpact' }, { type: 'bracket', text: '()' }, { type: 'text', text: ' {' }] },
  { indent: 1, content: [{ type: 'func', text: 'design' }, { type: 'bracket', text: '()' }, { type: 'text', text: ';' }] },
  { indent: 1, content: [{ type: 'func', text: 'develop' }, { type: 'bracket', text: '()' }, { type: 'text', text: ';' }] },
  { indent: 1, content: [{ type: 'func', text: 'innovate' }, { type: 'bracket', text: '()' }, { type: 'text', text: ';' }] },
  { indent: 1, content: [{ type: 'func', text: 'repeat' }, { type: 'bracket', text: '()' }, { type: 'text', text: ';' }] },
  { indent: 0, content: [{ type: 'bracket', text: '}' }] },
  { indent: 0, content: [] },
  { indent: 0, content: [{ type: 'keyword', text: 'export' }, { type: 'keyword', text: ' default' }, { type: 'text', text: ' developer;' }] },
]

const colorMap: Record<string, string> = {
  keyword: '#c084fc',
  string: '#34d399',
  variable: '#60a5fa',
  func: '#fbbf24',
  comment: '#6b7280',
  bracket: '#94a3b8',
  value: '#fb7185',
  text: '#cbd5e1',
}

const socials = [
  {
    name: 'GitHub',
    href: 'https://github.com/Topqonbayev-Umurzoq',
    brand: '#ffffff',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    name: 'Telegram',
    href: 'https://t.me/TOPQONBAYEV_UMURZOQ',
    brand: '#229ED9',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.18 1.897-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.064-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212-.07-.063-.174-.041-.249-.024-.106.024-1.793 1.14-5.062 3.345-.479.328-.913.488-1.301.479-.428-.009-1.252-.242-1.865-.44-.752-.244-1.349-.373-1.297-.787.027-.216.327-.437.898-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.357 4.025-1.594 4.476-1.6.099-.001.321.022.464.139.119.099.152.232.169.327.022.114.038.314.022.514z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/TOPQONBAYEV_UMURZOQ',
    brand: '#E1306C',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@Umurzoq_uz',
    brand: '#FF0000',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
]

const stats = [
  { value: '2025', label: 'Boshlangan' },
  { value: '4+', label: 'Loyihalar' },
  { value: '100%', label: 'Motivatsiya' },
]

function SocialButton({ social }: { social: typeof socials[0] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <a
      href={social.href}
      aria-label={social.name}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
      style={{
        background: hovered ? `${social.brand}1f` : 'rgba(255,255,255,0.05)',
        border: `1px solid ${hovered ? `${social.brand}66` : 'rgba(255,255,255,0.08)'}`,
        color: hovered ? social.brand : '#94a3b8',
        transform: hovered ? 'translateY(-3px) scale(1.12)' : 'none',
        boxShadow: hovered ? `0 0 18px ${social.brand}55` : 'none',
      }}
    >
      {social.icon}
      {/* Name tooltip */}
      <span
        className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md text-[10px] font-semibold whitespace-nowrap pointer-events-none transition-all duration-200"
        style={{
          background: 'rgba(10,1,24,0.95)',
          border: `1px solid ${social.brand}55`,
          color: social.brand,
          opacity: hovered ? 1 : 0,
          transform: `translateX(-50%) translateY(${hovered ? '0' : '4px'})`,
          boxShadow: `0 4px 12px ${social.brand}33`,
        }}
      >
        {social.name}
      </span>
    </a>
  )
}

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    if (visibleLines < codeLines.length) {
      // Type the next line
      const timer = setTimeout(() => {
        setVisibleLines((v) => v + 1)
      }, 80)
      return () => clearTimeout(timer)
    }
    // Finished typing — hold ~3.5s, then clear and retype from the top (loop)
    const restart = setTimeout(() => setVisibleLines(0), 3500)
    return () => clearTimeout(restart)
  }, [visibleLines])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden stars-bg"
    >
      {/* Background orbs */}
      <div className="orb w-[600px] h-[600px] bg-violet-700 opacity-20 top-[-100px] left-[-200px] animate-glow-pulse" />
      <div className="orb w-[500px] h-[500px] bg-cyan-500 opacity-10 top-[100px] right-[-200px] animate-float" />
      <div className="orb w-[400px] h-[400px] bg-[#ec4899] opacity-10 bottom-0 left-[30%] animate-float-delayed" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        {/* 3-panel grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr_1fr] gap-5 items-center">

          {/* Panel 1: Code block */}
          <Magnetic>
          <div className="glass-card p-5 h-full animated-border">
            <div className="flex items-center gap-1.5 mb-4">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-xs text-slate-500 font-mono">developer.ts</span>
            </div>
            <pre className="font-mono text-[11px] leading-5 overflow-hidden">
              {codeLines.slice(0, visibleLines).map((line, i) => (
                <div key={i} style={{ paddingLeft: `${line.indent * 16}px` }}>
                  {line.content.length === 0 ? (
                    <span>&nbsp;</span>
                  ) : (
                    line.content.map((token, j) => (
                      <span key={j} style={{ color: colorMap[token.type] || '#cbd5e1' }}>
                        {token.text}
                      </span>
                    ))
                  )}
                  {i === visibleLines - 1 && visibleLines < codeLines.length && (
                    <span className="typing-cursor" />
                  )}
                </div>
              ))}
            </pre>
          </div>
          </Magnetic>

          {/* Panel 2: Main hero */}
          <Magnetic strength={4} pull={7}>
          <div className="glass-card p-8 text-center animated-border">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-6"
              style={{
                background: 'rgba(139,92,246,0.12)',
                border: '1px solid rgba(139,92,246,0.3)',
              }}>
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              <span className="text-violet-300">Creative Developer</span>
            </div>

            <h1 className="font-display font-bold leading-none mb-2">
              <span
                className="block text-5xl xl:text-6xl"
                style={{
                  background: 'linear-gradient(135deg, #a78bfa 0%, #8b5cf6 40%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 20px rgba(139,92,246,0.4))',
                }}
              >
                Umurzoq
              </span>
              <span className="block text-3xl xl:text-4xl text-white mt-1">
                Topqonbayev
              </span>
            </h1>

            <p className="text-slate-400 text-sm mt-4 mb-6 leading-relaxed max-w-sm mx-auto">
              Men dizayn va texnologiya chegaralarini kengaytiradigan raqamli tajribalar yarataman.
            </p>

            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {['Web Developer', 'UI/UX Designer', 'Problem Solver'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg text-xs font-medium text-slate-200 glass-card border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex justify-center gap-4 mb-7">
              {socials.map((s) => (
                <SocialButton key={s.name} social={s} />
              ))}
            </div>

            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 px-7 py-3 rounded-xl font-semibold text-white text-sm overflow-hidden transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #0891b2)',
                boxShadow: '0 0 25px rgba(124,58,237,0.4), 0 0 50px rgba(124,58,237,0.1)',
              }}
            >
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(135deg, #8b5cf6, #22d3ee)' }}
              />
              <span className="relative z-10">Loyihalarimni Ko'ring</span>
              <svg className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
          </Magnetic>

          {/* Panel 3: Photo + Stats (right side, like the reference mockup) */}
          <Magnetic>
          <div className="flex flex-col gap-4">
            {/* Photo card */}
            <div className="glass-card p-4 animated-border relative overflow-hidden">
              <div
                className="w-full aspect-square rounded-xl relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(6,182,212,0.1))',
                  border: '1px solid rgba(139,92,246,0.2)',
                }}
              >
                {/* Real profile photo */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/profile.png`}
                  alt="Umurzoq Topqonbayev"
                  className="w-full h-full object-contain"
                  style={{ filter: 'saturate(1.05) contrast(1.03)', objectPosition: 'center' }}
                />
                {/* Cyan lightning effect overlay */}
                <div className="absolute inset-0 opacity-30"
                  style={{
                    background: 'radial-gradient(ellipse at 70% 20%, rgba(6,182,212,0.4) 0%, transparent 60%)',
                  }}
                />
                {/* Bottom gradient fade for legibility */}
                <div className="absolute inset-x-0 bottom-0 h-1/3"
                  style={{ background: 'linear-gradient(to top, rgba(10,1,24,0.55), transparent)' }}
                />
              </div>
              {/* Available badge */}
              <div className="flex items-center justify-center gap-2 mt-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-400 font-medium">Available for Work</span>
              </div>
            </div>

            {/* Stats */}
            <div className="glass-card p-4 animated-border">
              <div className="grid grid-cols-3 gap-3 text-center">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div
                      className="font-display font-bold text-xl"
                      style={{
                        background: 'linear-gradient(135deg, #a78bfa, #22d3ee)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-slate-500 text-[10px] mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </Magnetic>
        </div>
      </div>
    </section>
  )
}
