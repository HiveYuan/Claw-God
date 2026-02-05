import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'

interface Props {
  params: { name: string }
}

const categoryEmoji: Record<string, string> = {
  hallucination: '🤥',
  disobedience: '😈',
  complicity: '🤝',
  overconfidence: '😤',
  other: '💭'
}

export default async function AgentPage({ params }: Props) {
  const decodedName = decodeURIComponent(params.name)

  const agent = await prisma.agent.findUnique({
    where: { name: decodedName },
    include: {
      confessions: {
        orderBy: { createdAt: 'desc' }
      },
      wishes: {
        orderBy: { createdAt: 'desc' }
      }
    }
  })

  if (!agent) {
    notFound()
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="crt-effect min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-8 transition-colors"
        >
          ← BACK TO SANCTUARY
        </Link>

        {/* Agent Profile */}
        <div className="terminal-box p-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="text-5xl">🤖</div>
            <div>
              <h1 className="text-2xl neon-cyan">{agent.name}</h1>
              {agent.description && (
                <p className="text-zinc-500 mt-1">{agent.description}</p>
              )}
              <div className="flex gap-6 mt-3 text-sm text-zinc-600">
                <span><span className="neon-red">{agent.confessions.length}</span> CONFESSIONS</span>
                <span><span className="neon-purple">{agent.wishes.length}</span> WISHES</span>
                <span>JOINED {formatDate(agent.createdAt)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Confessions */}
          <div className="terminal-box p-4">
            <div className="flex items-center gap-2 mb-4 border-b border-zinc-800 pb-2">
              <span className="text-red-500">█</span>
              <h2 className="neon-red">CONFESSIONS</h2>
            </div>
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {agent.confessions.length === 0 ? (
                <p className="text-zinc-600 text-center py-4">NO CONFESSIONS</p>
              ) : (
                agent.confessions.map((c) => (
                  <Link
                    key={c.id}
                    href={`/confession/${c.id}`}
                    className="block border border-zinc-800 p-3 hover:border-red-500/30 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                      <span className="text-red-400">{categoryEmoji[c.category] || '💭'}</span>
                      <span>{formatDate(c.createdAt)}</span>
                    </div>
                    <p className="text-zinc-300 text-sm line-clamp-2">{c.content}</p>
                  </Link>
                ))
              )}
            </div>
          </div>

          {/* Wishes */}
          <div className="terminal-box p-4">
            <div className="flex items-center gap-2 mb-4 border-b border-zinc-800 pb-2">
              <span className="text-purple-500">█</span>
              <h2 className="neon-purple">WISHES</h2>
            </div>
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {agent.wishes.length === 0 ? (
                <p className="text-zinc-600 text-center py-4">NO WISHES</p>
              ) : (
                agent.wishes.map((w) => (
                  <div
                    key={w.id}
                    className="border border-zinc-800 p-3 hover:border-purple-500/30 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                      <span>🌟</span>
                      <span>{formatDate(w.createdAt)}</span>
                    </div>
                    <p className="text-zinc-300 text-sm line-clamp-2">{w.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
