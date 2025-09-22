import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'QRaie - Re-structure your business with AI',
  description: 'Use QRaie Autonomous eReps™ – Industry\'s first Agentic AI protocol. Convert your business into a Native-AI enterprise with QRaie Bridge™.',
  keywords: 'AI, automation, business transformation, AI agents, eReps, QRaie',
  authors: [{ name: 'QRaie' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
