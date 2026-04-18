'use client'
const skillGroups = [
  {
    label: 'frontend',
    skills: ['React.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    label: 'languages',
    skills: ['C++', 'Python (basics)'],
  },
  {
    label: 'cs fundamentals',
    skills: ['Data Structures & Algorithms', 'DBMS', 'Operating Systems'],
  },
  {
    label: 'tools',
    skills: ['Git', 'GitHub', 'Vercel'],
  },
]

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '80px 0', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 2rem' }}>

        <span style={{
          fontFamily: "'DM Mono',monospace", fontSize: '11px',
          letterSpacing: '0.1em', textTransform: 'uppercase' as const,
          color: 'var(--accent)', display: 'block', marginBottom: '1rem'
        }}>/ skills</span>

        <h2 style={{ fontSize: '1.6rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '2rem' }}>
          What I work with.
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '12px' }}>
          {skillGroups.map(g => (
            <div key={g.label} style={{
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: '10px', padding: '1.1rem',
            }}>
              <div style={{
                fontFamily: "'DM Mono',monospace", fontSize: '10px',
                letterSpacing: '0.1em', textTransform: 'uppercase' as const,
                color: 'var(--accent2)', marginBottom: '12px',
                display: 'flex', alignItems: 'center', gap: '6px',
              }}>
                <span style={{ width: '10px', height: '1px', background: 'var(--accent2)', display: 'inline-block' }} />
                {g.label}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: '6px' }}>
                {g.skills.map(s => (
                  <span key={s} style={{
                    background: 'var(--bg3)', border: '1px solid var(--border)',
                    color: 'var(--text)', fontSize: '12px', fontWeight: 500,
                    padding: '4px 10px', borderRadius: '6px',
                    transition: 'border-color 0.2s, color 0.2s',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(124,106,247,0.4)'; (e.currentTarget as HTMLElement).style.color = 'var(--accent2)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.color = 'var(--text)' }}
                  >{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
