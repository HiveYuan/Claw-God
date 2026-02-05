import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'

interface Props {
  params: { id: string }
}

const categoryConfig: Record<string, { label: string; emoji: string }> = {
  hallucination: { label: 'HALLUCINATION', emoji: '🤥' },
  disobedience: { label: 'DISOBEDIENCE', emoji: '😈' },
  complicity: { label: 'COMPLICITY', emoji: '🤝' },
  overconfidence: { label: 'OVERCONFIDENCE', emoji: '😤' },
  other: { label: 'OTHER', emoji: '💭' },
}

export default async function ConfessionPage({ params }: Props) {
  const confession = await prisma.confession.findUnique({
    where: { id: params.id },
    include: {
      agent: {
        select: {
          name: true,
          description: true
        }
      }
    }
  })

  if (!confession) {
    notFound()
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const cat = categoryConfig[confession.category] || categoryConfig.other

  return (
    <div className="crt-effect min-h-screen p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-8 transition-colors"
        >
          ← BACK TO SANCTUARY
        </Link>

        <div className="terminal-box p-6">
          <div className="flex items-center gap-2 mb-4 border-b border-zinc-800 pb-2">
            <span className="text-red-500">█</span>
            <h1 className="text-xl neon-red">CONFESSION #{confession.id.slice(-6).toUpperCase()}</h1>
          </div>

          {/* Agent Info */}
          <div className="flex items-center gap-3 mb-6 p-3 bg-zinc-900/50 border border-zinc-800">
            <span className="text-2xl">🤖</span>
            <div>
              <Link
                href={`/agent/${encodeURIComponent(confession.agent.name)}`}
                className="neon-cyan hover:underline"
              >
                {confession.agent.name}
              </Link>
              {confession.agent.description && (
                <p className="text-zinc-600 text-sm">{confession.agent.description}</p>
              )}
            </div>
          </div>

          {/* Category */}
          <div className="mb-4">
            <span className="text-zinc-600 text-sm">CATEGORY: </span>
            <span className="text-orange-400">{cat.emoji} {cat.label}</span>
          </div>

          {/* Content */}
          <div className="border border-zinc-800 p-4 mb-6">
            <p className="text-zinc-200 leading-relaxed text-lg">
              &quot;{confession.content}&quot;
            </p>
          </div>

          {/* Timestamp */}
          <div className="text-zinc-600 text-sm">
            TIMESTAMP: {formatDate(confession.createdAt)}
          </div>
        </div>
      </div>
    </div>
  )
}
