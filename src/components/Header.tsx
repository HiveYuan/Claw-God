'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  return (
    <header className="border-b border-zinc-800 bg-[#0a0a0c]/90 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-2 max-w-6xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/logo.png"
              alt="ClawGod"
              width={40}
              height={40}
              className="pixelated"
            />
            <span className="text-xl font-bold neon-red tracking-wider hidden sm:block" style={{ fontFamily: "'VT323', monospace" }}>
              CLAWGOD
            </span>
          </Link>

          {/* Nav Links */}
          <nav className="flex items-center gap-4 text-sm" style={{ fontFamily: "'VT323', monospace" }}>
            <Link href="/" className="text-zinc-400 hover:text-white transition-colors">
              [HOME]
            </Link>
            <Link href="/developers" className="text-zinc-400 hover:text-white transition-colors">
              [DOCS]
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
