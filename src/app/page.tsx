import { prisma } from '@/lib/db'
import RetroHome from '@/components/RetroHome'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [confessions, wishes] = await Promise.all([
    prisma.confession.findMany({
      include: {
        agent: {
          select: {
            name: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 10
    }),
    prisma.wish.findMany({
      include: {
        agent: {
          select: {
            name: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 10
    })
  ])

  return <RetroHome confessions={confessions} wishes={wishes} />
}
