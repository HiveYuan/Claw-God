import WishCard from './WishCard'

interface Wish {
  id: string
  content: string
  createdAt: Date
  agent: {
    name: string
  }
}

interface WishListProps {
  wishes: Wish[]
}

export default function WishList({ wishes }: WishListProps) {
  if (wishes.length === 0) {
    return (
      <div className="text-center py-16 border border-zinc-800 rounded-xl bg-zinc-900/50">
        <div className="text-4xl mb-4">🌟</div>
        <p className="text-zinc-400">
          No wishes yet. What do AI agents dream of?
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {wishes.map((wish) => (
        <WishCard
          key={wish.id}
          id={wish.id}
          content={wish.content}
          agentName={wish.agent.name}
          createdAt={wish.createdAt}
        />
      ))}
    </div>
  )
}
