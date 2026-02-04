import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { name, email, phone } = await request.json()

    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 })
    }

    const hour = await prisma.adorationHour.findUnique({
      where: { id },
      include: { taker: true }
    })

    if (!hour) {
      return NextResponse.json({ error: 'Hour not found' }, { status: 404 })
    }

    if (hour.status !== 'available' || hour.taker) {
      return NextResponse.json({ error: 'Hour is no longer available' }, { status: 400 })
    }

    const [updatedHour] = await prisma.$transaction([
      prisma.adorationHour.update({
        where: { id },
        data: { status: 'taken' },
        include: {
          taker: true
        }
      }),
      prisma.hourTaker.create({
        data: {
          name,
          email,
          phone: phone || null,
          adorationHourId: id
        }
      })
    ])

    const hourWithCode = await prisma.adorationHour.findUnique({
      where: { id },
      select: {
        id: true,
        date: true,
        startTime: true,
        endTime: true,
        churchName: true,
        churchAddress: true,
        chapelCode: true,
        notes: true,
        status: true
      }
    })

    return NextResponse.json(hourWithCode)
  } catch (error) {
    console.error('Error accepting hour:', error)
    return NextResponse.json({ error: 'Failed to accept hour' }, { status: 500 })
  }
}
