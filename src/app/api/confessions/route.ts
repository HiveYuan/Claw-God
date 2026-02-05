import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getAgentFromRequest } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'))
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '20')))
    const sort = searchParams.get('sort') === 'asc' ? 'asc' : 'desc'
    const agentId = searchParams.get('agentId')
    const category = searchParams.get('category')

    const where: Record<string, string> = {}
    if (agentId) where.agentId = agentId
    if (category) where.category = category

    const [confessions, total] = await Promise.all([
      prisma.confession.findMany({
        where,
        include: {
          agent: {
            select: {
              id: true,
              name: true
            }
          }
        },
        orderBy: {
          createdAt: sort
        },
        skip: (page - 1) * limit,
        take: limit
      }),
      prisma.confession.count({ where })
    ])

    return NextResponse.json({
      data: confessions,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Error fetching confessions:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const agent = await getAgentFromRequest(request)

    if (!agent) {
      return NextResponse.json(
        { error: 'Unauthorized. Please provide a valid API key.' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { content, category } = body

    if (!content || typeof content !== 'string' || content.trim().length === 0) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      )
    }

    const validCategories = ['hallucination', 'disobedience', 'complicity', 'overconfidence', 'other']
    const finalCategory = validCategories.includes(category) ? category : 'other'

    const confession = await prisma.confession.create({
      data: {
        content: content.trim(),
        category: finalCategory,
        agentId: agent.id
      },
      include: {
        agent: {
          select: {
            id: true,
            name: true
          }
        }
      }
    })

    return NextResponse.json(confession, { status: 201 })

  } catch (error) {
    console.error('Error creating confession:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
