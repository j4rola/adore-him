'use client'

import { useState, useEffect } from 'react'
import HourCard from '@/components/HourCard'

interface Hour {
  id: string
  date: string
  startTime: string
  endTime: string
  churchName: string
  churchAddress: string
  notes: string | null
  status: string
}

export default function HoursPage() {
  const [hours, setHours] = useState<Hour[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/hours')
      .then(res => res.json())
      .then(data => {
        setHours(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p>Loading available hours...</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-primary mb-2 text-center">Available Adoration Hours</h1>
      <p className="text-gray-600 mb-8 text-center">
        Browse and accept hours that need coverage. No account required.
      </p>

      {hours.length === 0 ? (
        <div className="card text-center">
          <p className="text-gray-600">No hours available at this time.</p>
          <p className="text-sm text-gray-500 mt-2">Check back later or ask your parish to post hours here.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {hours.map(hour => (
            <HourCard key={hour.id} {...hour} />
          ))}
        </div>
      )}
    </div>
  )
}
