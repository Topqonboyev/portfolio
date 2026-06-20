'use client'

import { useState } from 'react'

const projects = [
  {
    id: 1,
    title: 'AI Chatbot UI Clone',
    subtitle: 'Chat Interface',
    description: "Mashhur AI chat ilovalarining interfeysini takrorlagan, responsiv frontend loyiha.",
    tags: ['HTML', 'CSS', 'JavaScript'],
    color: '#7c3aed',
    glowColor: 'rgba(124,58,237,0.3)',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    gradientFrom: '#4c1d95',
    gradientTo: '#2e1065',
    link: 'https://github.com/Topqonbayev-Umurzoq',
  },
  {
    id: 2,
    title: 'AgentX',
    subtitle: 'AI Assistant',
    description: "Foydalanuvchi so'rovlariga javob beradigan, sun'iy intellekt asosidagi yordamchi.",
    tags: ['JavaScript', 'React', 'API'],
    color: '#06b6d4',
    glowColor: 'rgba(6,182,212,0.3)',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v3M21 21l-6-6m0 0l-3 3m3-3V9" />
      </svg>
    ),
    gradientFrom: '#0c4a6e',
    gradientTo: '#042f2e',
    link: 'https://github.com/Topqonbayev-Umurzoq',
  },
  {
    id: 3,
    title: 'Portfolio Generator',
    subtitle: 'Web Tool',
    description: "Dasturchilar uchun shaxsiy portfolio saytlarini tezda yaratish imkonini beruvchi vosita.",
    tags: ['React', 'Tailwind CSS', 'JavaScript'],
    color: '#8b5cf6',
    glowColor: 'rgba(139,92,246,0.3)',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    ),
    gradientFrom: '#4c1d95',
    gradientTo: '#1e1b4b',
    link: 'https://github.com/Topqonbayev-Umurzoq',
  },
  {
    id: 4,
    title: "O'yinlar To'plami",
    subtitle: 'Mini Games Collection',
    description: "Brauzerda ishlaydigan bir nechta kichik, qiziqarli HTML/JS o'yinlari to'plami.",
    tags: ['HTML', 'CSS', 'JavaScript'],
    color: '#22d3ee',
    glowColor: 'rgba(34,211,238,0.3)',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
        <rect x="2" y="7" width="20" height="10" rx="3" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeWidth={1.5} d="M7 11v2M6 12h2M16 11.5h.01M18.5 13h.01" />
      </svg>
    ),
    gradientFrom: '#0c4a6e',
    gradientTo: '#0a0118',
    link: 'https://github.com/Topqonbayev-Umurzoq',
  },
]

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="glass-card overflow-hidden cursor-pointer transition-all duration-400 group"
      style={{
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? `0 24px 48px ${project.glowColor}, 0 0 0 1px ${project.color}33` : 'none',
        border: hovered ? `1px solid ${project.color}55` : '1px solid rgba(255,255,255,0.06)',
        transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="relative h-44 overflow-hidden flex items-center justify-center"
        style={{
          background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
        }}
      >
        <div
          className="absolute w-48 h-48 rounded-full opacity-20 blur-3xl"
          style={{ background: project.color }}
        />
        <div
          className="absolute top-4 right-4 w-24 h-24 rounded-full opacity-10 blur-2xl"
          style={{ background: project.color }}
        />
        <div
          className="relative z-10 p-5 rounded-2xl"
          style={{
            background: `${project.color}22`,
            border: `1px solid ${project.color}44`,
            color: project.color,
            boxShadow: `0 0 30px ${project.glowColor}`,
          }}
        >
          <div className="w-10 h-10 flex items-center justify-center" style={{ color: project.color }}>
            <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              {project.icon.props.children}
            </svg>
          </div>
        </div>

        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'rgba(10,1,24,0.5)', backdropFilter: 'blur(4px)' }}
        >
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm text-white transition-transform duration-200 hover:scale-105"
            style={{
              background: project.color,
              boxShadow: `0 0 20px ${project.glowColor}`,
            }}
          >
            Loyihani Ko'rish
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-display font-semibold text-white text-base">{project.title}</h3>
            <p className="text-xs mt-0.5" style={{ color: project.color }}>{project.subtitle}</p>
          </div>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg transition-all duration-200 hover:scale-110"
            style={{
              color: project.color,
              background: `${project.color}15`,
            }}
            aria-label={`Open ${project.title}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
        <p className="text-slate-400 text-xs leading-relaxed mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md text-[10px] font-medium"
              style={{
                background: `${project.color}15`,
                border: `1px solid ${project.color}30`,
                color: project.color,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="orb w-[500px] h-[500px] bg-violet-700 opacity-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-xs font-mono text-violet-400 mb-2 tracking-widest uppercase">Portfolio</p>
            <h2 className="font-display font-bold text-3xl xl:text-4xl text-white">
              Tanlangan{' '}
              <span style={{
                background: 'linear-gradient(135deg, #a78bfa, #06b6d4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Loyihalar
              </span>
            </h2>
          </div>
          <a
            href="https://github.com/Topqonbayev-Umurzoq"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-slate-300 glass-card hover:text-violet-300 transition-colors duration-200"
          >
            Barcha Loyihalar
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="section-line mb-10" />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="sm:hidden flex justify-center mt-8">
          <a
            href="https://github.com/Topqonbayev-Umurzoq"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-slate-300 glass-card hover:text-violet-300 transition-colors duration-200"
          >
            Barcha Loyihalar
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
