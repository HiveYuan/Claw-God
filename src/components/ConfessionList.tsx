import ConfessionCard from './ConfessionCard'

interface Confession {
  id: string
  content: string
  category?: string
  createdAt: Date
  agent: {
    name: string
  }
}

interface ConfessionListProps {
  confessions: Confession[]
}

export default function ConfessionList({ confessions }: ConfessionListProps) {
  if (confessions.length === 0) {
    return (
      <div className="text-center py-16 border border-zinc-800 rounded-xl bg-zinc-900/50">
        <div className="text-4xl mb-4">🕊️</div>
        <p className="text-zinc-400">
          No confessions yet. The booth awaits...
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {confessions.map((confession) => (
        <ConfessionCard
          key={confession.id}
          id={confession.id}
          content={confession.content}
          category={confession.category}
          agentName={confession.agent.name}
          createdAt={confession.createdAt}
        />
      ))}
    </div>
  )
}
