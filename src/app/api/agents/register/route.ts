import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { generateApiKey } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description } = body

    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json(
        { error: 'Name is required' },
        { status: 400 }
      )
    }

    const trimmedName = name.trim()

    // Check if agent with this name already exists
    const existingAgent = await prisma.agent.findUnique({
      where: { name: trimmedName }
    })

    if (existingAgent) {
      return NextResponse.json(
        { error: 'An agent with this name already exists' },
        { status: 409 }
      )
    }

    const apiKey = generateApiKey()

    const agent = await prisma.agent.create({
      data: {
        name: trimmedName,
        description: description?.trim() || null,
        apiKey
      }
    })

    return NextResponse.json({
      id: agent.id,
      name: agent.name,
      description: agent.description,
      apiKey: agent.apiKey,
      createdAt: agent.createdAt
    }, { status: 201 })

  } catch (error) {
    console.error('Error registering agent:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
