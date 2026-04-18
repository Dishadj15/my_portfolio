'use client'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const cursorRef = useRef<HTMLSpanElement>(null)

  // blinking cursor effect in hero
  useEffect(() => {
    const el = cursorRef.current
    if (!el) return
    const id = setInterval(() => {
      el.style.opacity = el.style.opacity === '0' ? '1' : '0'
    }, 530)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '52px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* subtle noise grain overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
        opacity: 0.4,
      }} />

      {/* glow blob */}
      <div style={{
        position: 'absolute', top: '-10vh', left: '55%',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(124,106,247,0.10) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 2rem', width: '100%' }}>

        {/* availability pill */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(74,222,128,0.07)',
          border: '1px solid rgba(74,222,128,0.2)',
          padding: '5px 12px', borderRadius: '100px',
          marginBottom: '2rem',
        }}>
          <span style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: 'var(--green)',
            boxShadow: '0 0 8px var(--green)',
            display: 'inline-block',
            animation: 'pulse 2s ease infinite',
          }} />
          <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.3}}`}</style>
          <span style={{ fontFamily: "'DM Mono',monospace", fontSize: '11px', color: 'var(--green)', letterSpacing: '0.06em' }}>
            open to work — internships &amp; full-time
          </span>
        </div>

        {/* main heading — more human, less corporate */}
        <h1 style={{
          fontSize: 'clamp(2.2rem, 6vw, 4rem)',
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: '-0.035em',
          marginBottom: '1.25rem',
          color: 'var(--text)',
        }}>
          I'm Disha —<br />
          <span style={{
            background: 'linear-gradient(120deg, var(--accent2) 0%, var(--accent) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>I build things</span><br />
          for the web<span ref={cursorRef} style={{ color: 'var(--accent)', transition: 'opacity 0.1s' }}>_</span>
        </h1>

        {/* human-sounding description */}
        <p style={{
          fontSize: '1.05rem',
          color: 'var(--muted)',
          maxWidth: '480px',
          lineHeight: 1.8,
          marginBottom: '2rem',
        }}>
          Frontend developer who cares about the details. I built{' '}
          <a href="#projects" style={{ color: 'var(--accent2)', textDecoration: 'none', borderBottom: '1px solid rgba(167,139,250,0.3)' }}>STASH</a>
          {' '}— 13k+ page views in 5 days. Currently at IGDTUW, always looking to ship something real.
        </p>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <a href="#projects" style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: 'var(--accent)', color: '#fff',
            padding: '10px 20px', borderRadius: '8px',
            fontSize: '13px', fontWeight: 600, textDecoration: 'none',
            transition: 'all 0.2s',
            fontFamily: 'Syne, sans-serif',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#6d5ce8'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--accent)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)' }}
          >
            see my work
          </a>
          <a href="mailto:disha.jainstudent@gmail.com" style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: 'transparent', color: 'var(--text)',
            padding: '10px 20px', borderRadius: '8px',
            fontSize: '13px', fontWeight: 600, textDecoration: 'none',
            border: '1px solid var(--border2)',
            transition: 'all 0.2s',
            fontFamily: 'Syne, sans-serif',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'; (e.currentTarget as HTMLElement).style.color = 'var(--accent)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border2)'; (e.currentTarget as HTMLElement).style.color = 'var(--text)' }}
          >
            say hello →
          </a>
        </div>

        {/* scroll nudge */}
        <div style={{ marginTop: '4rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '24px', height: '1px', background: 'var(--border2)' }} />
          <span style={{ fontFamily: "'DM Mono',monospace", fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.08em' }}>scroll to explore</span>
        </div>
      </div>
    </section>
  )
}
