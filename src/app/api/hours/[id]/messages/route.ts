import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUser } from '@/lib/auth'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const messages = await prisma.message.findMany({
      where: { adorationHourId: id },
      orderBy: { createdAt: 'asc' },
      select: {
        id: true,
        content: true,
        isFromPoster: true,
        createdAt: true
      }
    })
    return NextResponse.json(messages)
  } catch (error) {
    console.error('Error fetching messages:', error)
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 })
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { content, isFromPoster } = await request.json()

    if (!content) {
      return NextResponse.json({ error: 'Message content required' }, { status: 400 })
    }

    const hour = await prisma.adorationHour.findUnique({
      where: { id },
      include: { taker: true }
    })

    if (!hour) {
      return NextResponse.json({ error: 'Hour not found' }, { status: 404 })
    }

    const user = await getUser()

    const message = await prisma.message.create({
      data: {
        content,
        isFromPoster: isFromPoster ?? false,
        adorationHourId: id,
        senderId: user?.userId || null
      },
      select: {
        id: true,
        content: true,
        isFromPoster: true,
        createdAt: true
      }
    })

    return NextResponse.json(message, { status: 201 })
  } catch (error) {
    console.error('Error creating message:', error)
    return NextResponse.json({ error: 'Failed to create message' }, { status: 500 })
  }
}
