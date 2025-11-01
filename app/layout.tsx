import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hindi Video Facebook Agent',
  description: 'AI-powered Hindi video generation and Facebook upload',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  )
}
