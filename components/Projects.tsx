'use client'
import { useState } from 'react'

const projects = [
  {
    name: 'STASH',
    featured: true,
    tagline: 'The resource hub IGDTUW students actually needed.',
    desc: 'Built this because finding academic notes was genuinely painful. Branch and semester-wise navigation, GPA calculator, clean UI. Launched it, went viral within the college, hit 13K views in 5 days without any promotion.',
    stats: ['13,000+ page views', '1,400+ users', '5 days post-launch'],
    tech: ['React.js', 'TypeScript', 'Tailwind CSS'],
    live: 'https://stash-igdtuw.vercel.app/',
    github: 'https://github.com/Dishadj15/Stash',
  },
  {
    name: 'Tarzan',
    featured: true,
    tagline: 'AI that watches you train and tells you what you\'re doing wrong.',
    desc: 'AI sports intelligence platform using pose estimation and computer vision to analyze athlete performance in real time. Detects technique errors, generates personalized training plans, and visualizes progress trends on a dashboard.',
    stats: ['Real-time pose estimation', 'Personalized AI coaching', 'Performance dashboards'],
    tech: ['React.js', 'Python', 'FastAPI', 'OpenCV', 'MediaPipe', 'ML'],
    live: null,
    github: null,
  },
  {
    name: 'Mirror',
    featured: false,
    tagline: 'Drop in a file. Find out what\'s wrong.',
    desc: 'Web tool that scans uploaded CSV, PDF, and DOC files for anomalies and presents findings in clean readable reports. Focused on making data auditing accessible to non-technical users.',
    stats: ['CSV / PDF / DOC support', 'Clean anomaly reports'],
    tech: ['React.js', 'JavaScript'],
    live: null,
    github: 'https://github.com/Dishadj15/Mirror',
  },
]

export default function Projects() {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <section id="projects" style={{ padding: '80px 0', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 2rem' }}>

        <span style={{
          fontFamily: "'DM Mono',monospace", fontSize: '11px',
          letterSpacing: '0.1em', textTransform: 'uppercase' as const,
          color: 'var(--accent)', display: 'block', marginBottom: '1rem'
        }}>/ projects</span>

        <h2 style={{ fontSize: '1.6rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '2rem' }}>
          Things I&rsquo;ve shipped.
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '14px' }}>
          {projects.map((p, i) => (
            <div
              key={p.name}
              onMouseEnter={() => setHovered(p.name)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: hovered === p.name ? 'var(--bg3)' : 'var(--bg2)',
                border: `1px solid ${p.featured ? 'rgba(124,106,247,0.25)' : 'var(--border)'}`,
                borderRadius: '12px',
                padding: '1.5rem',
                transition: 'all 0.25s ease',
                transform: hovered === p.name ? 'translateY(-2px)' : 'translateY(0)',
                cursor: 'default',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, letterSpacing: '-0.01em' }}>{p.name}</h3>
                  {p.featured && (
                    <span style={{
                      background: 'rgba(124,106,247,0.12)', border: '1px solid rgba(124,106,247,0.3)',
                      color: 'var(--accent3)', fontSize: '10px', fontWeight: 600,
                      fontFamily: "'DM Mono',monospace", letterSpacing: '0.08em',
                      padding: '2px 8px', borderRadius: '100px',
                    }}>featured</span>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" style={{
                      fontFamily: "'DM Mono',monospace", fontSize: '11px',
                      color: 'var(--muted)', textDecoration: 'none',
                      border: '1px solid var(--border)', padding: '3px 10px', borderRadius: '6px',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--accent2)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(124,106,247,0.4)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--muted)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)' }}
                    >github ↗</a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" style={{
                      fontFamily: "'DM Mono',monospace", fontSize: '11px',
                      color: 'var(--accent2)', textDecoration: 'none',
                      border: '1px solid rgba(124,106,247,0.3)', padding: '3px 10px', borderRadius: '6px',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(124,106,247,0.08)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                    >live ↗</a>
                  )}
                </div>
              </div>

              <p style={{ color: 'var(--text)', fontSize: '13px', fontWeight: 500, marginBottom: '0.5rem' }}>{p.tagline}</p>
              <p style={{ color: 'var(--muted)', fontSize: '13.5px', lineHeight: 1.75, marginBottom: '1rem' }}>{p.desc}</p>

              {/* stats */}
              <div style={{ display: 'flex', gap: '16px', marginBottom: '1rem', flexWrap: 'wrap' as const }}>
                {p.stats.map(s => (
                  <span key={s} style={{
                    fontFamily: "'DM Mono',monospace", fontSize: '11px',
                    color: 'var(--green)', display: 'flex', alignItems: 'center', gap: '5px',
                  }}>
                    <span style={{ color: 'var(--accent)', opacity: 0.7 }}>›</span> {s}
                  </span>
                ))}
              </div>

              {/* tech */}
              <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: '6px' }}>
                {p.tech.map(t => (
                  <span key={t} style={{
                    background: 'var(--bg)', border: '1px solid var(--border)',
                    color: 'var(--muted)', fontFamily: "'DM Mono',monospace",
                    fontSize: '11px', padding: '3px 8px', borderRadius: '5px',
                  }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
