import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const hour = await prisma.adorationHour.findUnique({
      where: { id },
      select: {
        id: true,
        date: true,
        startTime: true,
        endTime: true,
        churchName: true,
        churchAddress: true,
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

    if (!hour) {
      return NextResponse.json({ error: 'Hour not found' }, { status: 404 })
    }

    return NextResponse.json(hour)
  } catch (error) {
    console.error('Error fetching hour:', error)
    return NextResponse.json({ error: 'Failed to fetch hour' }, { status: 500 })
  }
}
