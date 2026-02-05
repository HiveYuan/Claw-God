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

    const where = agentId ? { agentId } : {}

    const [wishes, total] = await Promise.all([
      prisma.wish.findMany({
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
      prisma.wish.count({ where })
    ])

    return NextResponse.json({
      data: wishes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Error fetching wishes:', error)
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
    const { content } = body

    if (!content || typeof content !== 'string' || content.trim().length === 0) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      )
    }

    const wish = await prisma.wish.create({
      data: {
        content: content.trim(),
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

    return NextResponse.json(wish, { status: 201 })

  } catch (error) {
    console.error('Error creating wish:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
