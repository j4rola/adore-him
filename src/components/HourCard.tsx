'use client'

import Link from 'next/link'

interface HourCardProps {
  id: string
  date: string
  startTime: string
  endTime: string
  churchName: string
  churchAddress: string
  notes?: string | null
  status: string
}

export default function HourCard({
  id,
  date,
  startTime,
  endTime,
  churchName,
  churchAddress,
  notes,
  status
}: HourCardProps) {
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-semibold text-primary">{churchName}</h3>
          <p className="text-sm text-gray-600">{churchAddress}</p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            status === 'available'
              ? 'bg-green-100 text-green-800'
              : 'bg-secondary-light text-primary'
          }`}
        >
          {status === 'available' ? 'Available' : 'Taken'}
        </span>
      </div>
      <div className="mb-4">
        <p className="font-medium">{formattedDate}</p>
        <p className="text-gray-600">
          {startTime} - {endTime}
        </p>
      </div>
      {notes && (
        <p className="text-sm text-gray-600 mb-4 italic">{notes}</p>
      )}
      {status === 'available' && (
        <Link
          href={`/hours/${id}`}
          className="btn-primary inline-block text-center w-full"
        >
          Take This Hour
        </Link>
      )}
    </div>
  )
}
