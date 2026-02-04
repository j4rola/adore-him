'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function PostHourPage() {
  const [formData, setFormData] = useState({
    date: '',
    startTime: '',
    endTime: '',
    churchName: '',
    churchAddress: '',
    chapelCode: '',
    notes: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [authenticated, setAuthenticated] = useState<boolean | null>(null)
  const router = useRouter()

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (!data.user) {
          router.push('/login')
        } else {
          setAuthenticated(true)
        }
      })
  }, [router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/hours', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Failed to post hour')
        return
      }

      router.push('/dashboard')
    } catch {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (authenticated === null) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="card">
        <h1 className="text-3xl font-bold text-primary mb-6 text-center">Post an Adoration Hour</h1>
        <p className="text-gray-600 mb-6 text-center">
          Share your holy hour details. The chapel code will only be visible to the person who accepts.
        </p>

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="date" className="label">Date</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="startTime" className="label">Start Time</label>
                <input
                  type="time"
                  id="startTime"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>
              <div>
                <label htmlFor="endTime" className="label">End Time</label>
                <input
                  type="time"
                  id="endTime"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="churchName" className="label">Church Name</label>
            <input
              type="text"
              id="churchName"
              name="churchName"
              value={formData.churchName}
              onChange={handleChange}
              className="input"
              placeholder="e.g., St. Mary's Cathedral"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="churchAddress" className="label">Church Address</label>
            <input
              type="text"
              id="churchAddress"
              name="churchAddress"
              value={formData.churchAddress}
              onChange={handleChange}
              className="input"
              placeholder="e.g., 1535 Logan St, Denver, CO 80203"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="chapelCode" className="label">Chapel Code</label>
            <input
              type="text"
              id="chapelCode"
              name="chapelCode"
              value={formData.chapelCode}
              onChange={handleChange}
              className="input"
              placeholder="Entry code for the adoration chapel"
              required
            />
            <p className="text-sm text-gray-500 mt-1">
              This code will only be revealed after someone accepts the hour.
            </p>
          </div>

          <div className="mb-6">
            <label htmlFor="notes" className="label">Notes (Optional)</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              className="input min-h-[100px]"
              placeholder="Any additional details about parking, entrance, etc."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:opacity-50"
          >
            {loading ? 'Posting...' : 'Post Hour'}
          </button>
        </form>
      </div>
    </div>
  )
}
