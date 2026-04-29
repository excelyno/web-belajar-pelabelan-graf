import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Graph Labeling Visualization',
  description: 'Interactive graph labeling learning tool',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
