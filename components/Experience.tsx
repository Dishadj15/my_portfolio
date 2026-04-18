'use client'
export default function Experience() {
  return (
    <section id="experience" style={{ padding: '80px 0', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 2rem' }}>

        <span style={{
          fontFamily: "'DM Mono',monospace", fontSize: '11px',
          letterSpacing: '0.1em', textTransform: 'uppercase' as const,
          color: 'var(--accent)', display: 'block', marginBottom: '1rem'
        }}>/ experience</span>

        <h2 style={{ fontSize: '1.6rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '2rem' }}>
          Where I&rsquo;ve worked.
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0 1.5rem' }}>
          {/* timeline dot + line */}
          <div style={{ display: 'flex', flexDirection: 'column' as const, alignItems: 'center', paddingTop: '5px' }}>
            <div style={{
              width: '10px', height: '10px', borderRadius: '50%',
              background: 'var(--accent)',
              boxShadow: '0 0 14px rgba(124,106,247,0.5)',
              flexShrink: 0,
            }} />
          </div>

          <div>
            <span style={{
              fontFamily: "'DM Mono',monospace", fontSize: '11px',
              color: 'var(--muted)', display: 'block', marginBottom: '4px'
            }}>Summer Internship</span>

            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '2px' }}>
              AI-Powered Full-Stack Development Intern
            </h3>
            <div style={{ fontSize: '13px', color: 'var(--accent2)', marginBottom: '1rem', fontWeight: 500 }}>IGDTUW</div>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column' as const, gap: '8px' }}>
              {[
                'Built frontend applications with React.js and TypeScript from scratch.',
                'Integrated AI-powered features via external APIs — handled both UI and data flow.',
                'Led frontend engineering for STASH, which scaled to 1,400+ users organically in under a week.',
              ].map((item, i) => (
                <li key={i} style={{
                  fontSize: '14px', color: 'var(--muted)',
                  lineHeight: 1.7, paddingLeft: '16px', position: 'relative',
                }}>
                  <span style={{ position: 'absolute', left: 0, color: 'var(--accent)', opacity: 0.6 }}>–</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* achievements inline here */}
        <div style={{ marginTop: '3rem' }}>
          <span style={{
            fontFamily: "'DM Mono',monospace", fontSize: '11px',
            letterSpacing: '0.1em', textTransform: 'uppercase' as const,
            color: 'var(--accent)', display: 'block', marginBottom: '1.25rem'
          }}>/ achievements</span>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
            {[
              { icon: '🏆', title: 'Top 10 — Innoquest', sub: 'Microsoft Office, Gurugram' },
              { icon: '⚡', title: 'Top 128 / 2000+', sub: 'Vihaan 8.0 Hackathon' },
              { icon: '⚽', title: '3rd Place — Football', sub: 'Udghosh, IIT Kanpur' },
            ].map(a => (
              <div key={a.title} style={{
                background: 'var(--bg2)', border: '1px solid var(--border)',
                borderRadius: '10px', padding: '1rem 1.1rem',
                display: 'flex', gap: '12px', alignItems: 'flex-start',
                transition: 'border-color 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(251,191,36,0.3)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)' }}
              >
                <span style={{ fontSize: '18px', flexShrink: 0, marginTop: '2px' }}>{a.icon}</span>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '3px' }}>{a.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--muted)', fontFamily: "'DM Mono',monospace" }}>{a.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
