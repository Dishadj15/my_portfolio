'use client'
export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '1.25rem 2rem',
      textAlign: 'center' as const,
      fontFamily: "'DM Mono',monospace",
      fontSize: '11px',
      color: 'var(--muted)',
      letterSpacing: '0.04em',
    }}>
      designed &amp; built by disha jain · {new Date().getFullYear()}
    </footer>
  )
}
