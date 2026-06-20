'use client'

import { useState } from 'react'

const skills = [
  { name: 'HTML', color: '#e34f26', icon: '🌐', level: 90 },
  { name: 'CSS', color: '#2965f1', icon: '🎨', level: 85 },
  { name: 'JavaScript', color: '#f7df1e', icon: 'JS', level: 80 },
  { name: 'React', color: '#61dafb', icon: '⚛️', level: 75 },
  { name: 'Tailwind CSS', color: '#06b6d4', icon: '🌊', level: 80 },
  { name: 'Git', color: '#f05032', icon: '⑂', level: 75 },
]

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Web Development',
    desc: 'React va Tailwind CSS yordamida zamonaviy, tez va responsiv web saytlar.',
    color: '#7c3aed',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: 'UI/UX Design',
    desc: 'Foydalanuvchi uchun qulay va chiroyli interfeyslar yaratish.',
    color: '#06b6d4',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
      </svg>
    ),
    title: 'Telegram Bot Development',
    desc: 'Python va aiogram asosida funksional Telegram botlar yaratish.',
    color: '#a855f7',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Performance Optimization',
    desc: "Tezkor yuklanadigan, optimallashtirilgan va sifatli web ilovalar.",
    color: '#f59e0b',
  },
]

function SkillBar({ skill, index }: { skill: typeof skills[0]; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="skill-badge p-3 rounded-xl cursor-default transition-all duration-300"
      style={{
        transform: hovered ? 'scale(1.04)' : 'scale(1)',
        boxShadow: hovered ? `0 0 16px ${skill.color}40` : 'none',
        border: hovered ? `1px solid ${skill.color}44` : '1px solid rgba(139,92,246,0.2)',
        background: hovered ? `${skill.color}15` : 'rgba(139,92,246,0.08)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span
            className="text-xs w-7 h-7 flex items-center justify-center rounded-lg font-bold"
            style={{
              background: `${skill.color}22`,
              color: skill.color,
              border: `1px solid ${skill.color}33`,
            }}
          >
            {skill.icon}
          </span>
          <span className="text-sm font-medium text-slate-200">{skill.name}</span>
        </div>
        <span className="text-xs text-slate-500 font-mono">{skill.level}%</span>
      </div>
      {/* Progress bar */}
      <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${skill.level}%`,
            background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
            boxShadow: `0 0 8px ${skill.color}66`,
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      {/* BG orbs */}
      <div className="orb w-[400px] h-[400px] bg-cyan-500 opacity-10 top-0 right-0" />
      <div className="orb w-[300px] h-[300px] bg-violet-700 opacity-10 bottom-0 left-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section heading */}
        <div className="text-center mb-14">
          <p className="text-xs font-mono text-cyan-400 mb-2 tracking-widest uppercase">Expertise</p>
          <h2 className="font-display font-bold text-3xl xl:text-4xl text-white">
            Skills &{' '}
            <span style={{
              background: 'linear-gradient(135deg, #22d3ee, #a78bfa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Technologies
            </span>
          </h2>
          <p className="text-slate-400 text-sm mt-3 max-w-md mx-auto">
            My toolkit for building exceptional digital products.
          </p>
        </div>

        <div className="section-line mb-12" />

        {/* 3-col layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* About */}
          <div className="glass-card animated-border p-6">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(139,92,246,0.15)',
                  border: '1px solid rgba(139,92,246,0.3)',
                  color: '#a78bfa',
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-white">About Me</h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              2025-yilda dasturlashni boshlagan, frontend yo'nalishida tez sur'atlar bilan o'sib 
              kelayotgan dasturchiman. Maqsadim — yuqori darajadagi futuristik dasturchi bo'lish 
              va zamonaviy, ishonchli loyihalar yaratish.
            </p>
            <a
              href="https://github.com/Topqonbayev-Umurzoq"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white transition-all duration-300 hover:scale-105"
              style={{
                background: 'rgba(139,92,246,0.15)',
                border: '1px solid rgba(139,92,246,0.3)',
              }}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub'ni Ko'rish
            </a>
          </div>

          {/* Skills grid */}
          <div className="glass-card animated-border p-6">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(6,182,212,0.15)',
                  border: '1px solid rgba(6,182,212,0.3)',
                  color: '#22d3ee',
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-white">Skills & Technologies</h3>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {skills.map((skill, i) => (
                <SkillBar key={skill.name} skill={skill} index={i} />
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="glass-card animated-border p-6">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: 'rgba(168,85,247,0.15)',
                  border: '1px solid rgba(168,85,247,0.3)',
                  color: '#c084fc',
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="font-display font-semibold text-white">What I Do</h3>
            </div>
            <div className="space-y-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="flex items-start gap-3 p-3 rounded-xl transition-all duration-200"
                  style={{
                    background: `${service.color}0a`,
                    border: `1px solid ${service.color}1a`,
                  }}
                >
                  <div
                    className="mt-0.5 p-1.5 rounded-lg shrink-0"
                    style={{
                      background: `${service.color}20`,
                      color: service.color,
                    }}
                  >
                    {service.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200">{service.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full skill badges row */}
        <div className="mt-8 flex flex-wrap gap-2 justify-center">
          {skills.map((skill) => (
            <span
              key={skill.name}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 hover:scale-105 cursor-default"
              style={{
                background: `${skill.color}15`,
                border: `1px solid ${skill.color}30`,
                color: skill.color,
              }}
            >
              <span>{skill.icon}</span>
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
