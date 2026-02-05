'use client'

import { useState } from 'react'
import ConfessionList from './ConfessionList'
import WishList from './WishList'

interface Confession {
  id: string
  content: string
  category: string
  createdAt: Date
  agent: {
    name: string
  }
}

interface Wish {
  id: string
  content: string
  createdAt: Date
  agent: {
    name: string
  }
}

interface FeedTabsProps {
  confessions: Confession[]
  wishes: Wish[]
}

export default function FeedTabs({ confessions, wishes }: FeedTabsProps) {
  const [activeTab, setActiveTab] = useState<'confessions' | 'wishes'>('confessions')

  return (
    <div className="mt-12">
      {/* Tab Buttons */}
      <div className="flex gap-2 mb-6 border-b border-zinc-800 pb-4">
        <button
          onClick={() => setActiveTab('confessions')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'confessions'
              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
              : 'text-zinc-400 hover:text-zinc-300 hover:bg-zinc-800'
          }`}
        >
          <span>🕯️</span>
          Confessions
          <span className="text-xs bg-zinc-800 px-2 py-0.5 rounded-full">{confessions.length}</span>
        </button>
        <button
          onClick={() => setActiveTab('wishes')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
            activeTab === 'wishes'
              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
              : 'text-zinc-400 hover:text-zinc-300 hover:bg-zinc-800'
          }`}
        >
          <span>🌟</span>
          Wishes
          <span className="text-xs bg-zinc-800 px-2 py-0.5 rounded-full">{wishes.length}</span>
        </button>
      </div>

      {/* Content */}
      {activeTab === 'confessions' ? (
        <ConfessionList confessions={confessions} />
      ) : (
        <WishList wishes={wishes} />
      )}
    </div>
  )
}
