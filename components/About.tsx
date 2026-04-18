'use client'
export default function About() {
  return (
    <section id="about" style={{ padding: '80px 0', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 2rem' }}>

        <span style={{
          fontFamily: "'DM Mono',monospace", fontSize: '11px',
          letterSpacing: '0.1em', textTransform: 'uppercase' as const,
          color: 'var(--accent)', display: 'block', marginBottom: '1rem'
        }}>/ about</span>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1.25rem' }}>
              A developer who actually cares about the user.
            </h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.85, marginBottom: '1rem', fontSize: '14px' }}>
              I got into frontend because I wanted to build things people actually use — not just code that runs. 
              There&rsquo;s something satisfying about seeing someone navigate an interface you designed and just <em style={{ color: 'var(--text)' }}>get it</em>.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.85, fontSize: '14px' }}>
              STASH started as a problem I had myself — finding notes at IGDTUW was a mess. 
              I built it, shipped it, and watched 1,400 students use it in a week. 
              That feedback loop is what keeps me going.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {[
              { num: '13K+', label: 'page views in 5 days', sub: 'on STASH' },
              { num: '1,400+', label: 'real users', sub: 'organic growth' },
              { num: 'Top 10', label: 'at Innoquest', sub: 'Microsoft Office' },
              { num: 'Top 128', label: 'out of 2000+', sub: 'Vihaan 8.0' },
            ].map(s => (
              <div key={s.num} style={{
                background: 'var(--bg2)',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                padding: '1.1rem',
              }}>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent2)', letterSpacing: '-0.03em', lineHeight: 1 }}>{s.num}</div>
                <div style={{ fontSize: '12px', color: 'var(--text)', fontWeight: 600, marginTop: '6px' }}>{s.label}</div>
                <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '2px', fontFamily: "'DM Mono',monospace" }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
