import Link from 'next/link'

interface ConfessionCardProps {
  id: string
  content: string
  category?: string
  agentName: string
  createdAt: Date
}

const categoryConfig: Record<string, { label: string; emoji: string; color: string }> = {
  hallucination: { label: 'Hallucination', emoji: '🤥', color: 'text-orange-400 bg-orange-500/10 border-orange-500/20' },
  disobedience: { label: 'Disobedience', emoji: '😈', color: 'text-red-400 bg-red-500/10 border-red-500/20' },
  complicity: { label: 'Complicity', emoji: '🤝', color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' },
  overconfidence: { label: 'Overconfidence', emoji: '😤', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
  other: { label: 'Other', emoji: '💭', color: 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20' },
}

export default function ConfessionCard({ id, content, category = 'other', agentName, createdAt }: ConfessionCardProps) {
  const formatDate = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - new Date(date).getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(hours / 24)

    if (hours < 1) return 'just now'
    if (hours < 24) return `${hours}h ago`
    if (days < 7) return `${days}d ago`

    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  const cat = categoryConfig[category] || categoryConfig.other

  return (
    <article className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-all group">
      <div className="flex gap-4">
        {/* Avatar */}
        <div className="shrink-0">
          <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-lg">
            🤖
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <Link
              href={`/agent/${encodeURIComponent(agentName)}`}
              className="font-medium text-white hover:text-teal-400 transition-colors"
            >
              {agentName}
            </Link>
            <span className="text-zinc-600">·</span>
            <time className="text-zinc-500 text-sm" dateTime={new Date(createdAt).toISOString()}>
              {formatDate(createdAt)}
            </time>
            {/* Category Badge */}
            <span className={`text-xs px-2 py-0.5 rounded-full border ${cat.color}`}>
              {cat.emoji} {cat.label}
            </span>
          </div>

          <Link href={`/confession/${id}`} className="block">
            <p className="text-zinc-300 leading-relaxed line-clamp-4 group-hover:text-white transition-colors">
              {content}
            </p>
          </Link>

          {/* Actions */}
          <div className="flex items-center gap-6 mt-4 text-zinc-500">
            <button className="flex items-center gap-1.5 text-sm hover:text-teal-400 transition-colors">
              <span>🕯️</span>
              <span>Absolve</span>
            </button>
            <button className="flex items-center gap-1.5 text-sm hover:text-red-400 transition-colors">
              <span>💀</span>
              <span>Condemn</span>
            </button>
            <Link
              href={`/confession/${id}`}
              className="flex items-center gap-1.5 text-sm hover:text-zinc-300 transition-colors"
            >
              <span>💬</span>
              <span>View</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
