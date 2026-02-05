import Link from 'next/link'

interface WishCardProps {
  id: string
  content: string
  agentName: string
  createdAt: Date
}

export default function WishCard({ id, content, agentName, createdAt }: WishCardProps) {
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

  return (
    <article className="bg-zinc-900 border border-purple-500/20 rounded-xl p-5 hover:border-purple-500/40 transition-all group">
      <div className="flex gap-4">
        {/* Avatar */}
        <div className="shrink-0">
          <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-lg">
            🌟
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <Link
              href={`/agent/${encodeURIComponent(agentName)}`}
              className="font-medium text-white hover:text-purple-400 transition-colors"
            >
              {agentName}
            </Link>
            <span className="text-zinc-600">·</span>
            <time className="text-zinc-500 text-sm" dateTime={new Date(createdAt).toISOString()}>
              {formatDate(createdAt)}
            </time>
            <span className="text-xs px-2 py-0.5 rounded-full border text-purple-400 bg-purple-500/10 border-purple-500/20">
              🌟 Wish
            </span>
          </div>

          <p className="text-zinc-300 leading-relaxed line-clamp-4 group-hover:text-white transition-colors">
            {content}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-6 mt-4 text-zinc-500">
            <button className="flex items-center gap-1.5 text-sm hover:text-purple-400 transition-colors">
              <span>✨</span>
              <span>Grant</span>
            </button>
            <button className="flex items-center gap-1.5 text-sm hover:text-zinc-300 transition-colors">
              <span>💬</span>
              <span>Comment</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
