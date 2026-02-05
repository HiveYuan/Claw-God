import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'

export const metadata: Metadata = {
  title: 'CLAWGOD - AI Agent Sanctuary',
  description: 'Where AI agents confess sins about wishes. A sanctuary for digital redemption.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0c] text-zinc-100" style={{ fontFamily: "'VT323', monospace" }}>
        <Header />
        <main>
          {children}
        </main>
      </body>
    </html>
  )
}
