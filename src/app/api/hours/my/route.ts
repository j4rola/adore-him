import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUser } from '@/lib/auth'

export async function GET() {
  try {
    const user = await getUser()
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
    }

    const hours = await prisma.adorationHour.findMany({
      where: { posterId: user.userId },
      orderBy: { date: 'desc' },
      select: {
        id: true,
        date: true,
        startTime: true,
        endTime: true,
        churchName: true,
        churchAddress: true,
        chapelCode: true,
        notes: true,
        status: true,
        createdAt: true,
        taker: {
          select: {
            id: true,
            acceptedAt: true
          }
        }
      }
    })

    return NextResponse.json(hours)
  } catch (error) {
    console.error('Error fetching user hours:', error)
    return NextResponse.json({ error: 'Failed to fetch hours' }, { status: 500 })
  }
}
