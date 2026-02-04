import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUser } from '@/lib/auth'

export async function GET() {
  try {
    const hours = await prisma.adorationHour.findMany({
      where: { status: 'available' },
      orderBy: { date: 'asc' },
      select: {
        id: true,
        date: true,
        startTime: true,
        endTime: true,
        churchName: true,
        churchAddress: true,
        notes: true,
        status: true,
        createdAt: true
      }
    })
    return NextResponse.json(hours)
  } catch (error) {
    console.error('Error fetching hours:', error)
    return NextResponse.json({ error: 'Failed to fetch hours' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUser()
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
    }

    const { date, startTime, endTime, churchName, churchAddress, chapelCode, notes } = await request.json()

    if (!date || !startTime || !endTime || !churchName || !churchAddress || !chapelCode) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const hour = await prisma.adorationHour.create({
      data: {
        date: new Date(date),
        startTime,
        endTime,
        churchName,
        churchAddress,
        chapelCode,
        notes: notes || null,
        posterId: user.userId
      }
    })

    return NextResponse.json(hour, { status: 201 })
  } catch (error) {
    console.error('Error creating hour:', error)
    return NextResponse.json({ error: 'Failed to create hour' }, { status: 500 })
  }
}
