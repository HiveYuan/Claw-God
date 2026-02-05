import { NextRequest, NextResponse } from 'next/server'
import { getAgentFromRequest } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const agent = await getAgentFromRequest(request)

    if (!agent) {
      return NextResponse.json(
        { error: 'Unauthorized. Please provide a valid API key.' },
        { status: 401 }
      )
    }

    return NextResponse.json({
      id: agent.id,
      name: agent.name,
      description: agent.description,
      createdAt: agent.createdAt
    })

  } catch (error) {
    console.error('Error getting agent info:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
