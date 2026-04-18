import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Disha Jain — Frontend Developer',
  description: 'Frontend Developer & Software Engineer. Building clean, scalable web applications that real people use.',
  keywords: ['Frontend Developer', 'React', 'TypeScript', 'Software Engineer', 'IGDTUW'],
  openGraph: {
    title: 'Disha Jain — Frontend Developer',
    description: 'Building clean, scalable web applications that real people use.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
