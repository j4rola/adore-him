'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'

interface Hour {
  id: string
  date: string
  startTime: string
  endTime: string
  churchName: string
  churchAddress: string
  chapelCode?: string
  notes: string | null
  status: string
}

interface Message {
  id: string
  content: string
  isFromPoster: boolean
  createdAt: string
}

export default function HourDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [hour, setHour] = useState<Hour | null>(null)
  const [accepted, setAccepted] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [takerInfo, setTakerInfo] = useState({ name: '', email: '', phone: '' })
  const [loading, setLoading] = useState(true)
  const [accepting, setAccepting] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    fetch(`/api/hours/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          router.push('/hours')
          return
        }
        setHour(data)
        setLoading(false)
      })
      .catch(() => router.push('/hours'))
  }, [id, router])

  useEffect(() => {
    if (accepted) {
      fetch(`/api/hours/${id}/messages`)
        .then(res => res.json())
        .then(setMessages)
    }
  }, [id, accepted])

  const handleAccept = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setAccepting(true)

    try {
      const res = await fetch(`/api/hours/${id}/accept`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(takerInfo)
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Failed to accept hour')
        return
      }

      setHour(data)
      setAccepted(true)
    } catch {
      setError('An error occurred. Please try again.')
    } finally {
      setAccepting(false)
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    try {
      const res = await fetch(`/api/hours/${id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newMessage, isFromPoster: false })
      })

      if (res.ok) {
        const message = await res.json()
        setMessages(prev => [...prev, message])
        setNewMessage('')
      }
    } catch {
      // Handle error silently
    }
  }

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p>Loading...</p>
      </div>
    )
  }

  if (!hour) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p>Hour not found</p>
      </div>
    )
  }

  const formattedDate = new Date(hour.date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <div className="card mb-6">
        <h1 className="text-2xl font-bold text-primary mb-4">{hour.churchName}</h1>
        <p className="text-gray-600 mb-4">{hour.churchAddress}</p>

        <div className="bg-secondary-light/30 rounded-lg p-4 mb-4">
          <p className="font-semibold">{formattedDate}</p>
          <p className="text-lg">{hour.startTime} - {hour.endTime}</p>
        </div>

        {hour.notes && (
          <div className="mb-4">
            <p className="font-medium mb-1">Notes:</p>
            <p className="text-gray-600 italic">{hour.notes}</p>
          </div>
        )}

        {accepted && hour.chapelCode && (
          <div className="bg-green-100 border border-green-300 rounded-lg p-4 mb-4">
            <p className="font-semibold text-green-800">Chapel Code:</p>
            <p className="text-2xl font-bold text-green-900">{hour.chapelCode}</p>
          </div>
        )}
      </div>

      {!accepted && hour.status === 'available' && (
        <div className="card">
          <h2 className="text-xl font-semibold text-primary mb-4">Accept This Hour</h2>
          <p className="text-gray-600 mb-4">
            Fill in your details to accept this adoration hour. The chapel code will be revealed after you accept.
          </p>

          {error && (
            <div className="bg-red-100 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleAccept}>
            <div className="mb-4">
              <label htmlFor="name" className="label">Your Name</label>
              <input
                type="text"
                id="name"
                value={takerInfo.name}
                onChange={(e) => setTakerInfo(prev => ({ ...prev, name: e.target.value }))}
                className="input"
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="email" className="label">Email</label>
              <input
                type="email"
                id="email"
                value={takerInfo.email}
                onChange={(e) => setTakerInfo(prev => ({ ...prev, email: e.target.value }))}
                className="input"
                required
              />
            </div>

            <div className="mb-6">
              <label htmlFor="phone" className="label">Phone (Optional)</label>
              <input
                type="tel"
                id="phone"
                value={takerInfo.phone}
                onChange={(e) => setTakerInfo(prev => ({ ...prev, phone: e.target.value }))}
                className="input"
              />
            </div>

            <button
              type="submit"
              disabled={accepting}
              className="btn-primary w-full disabled:opacity-50"
            >
              {accepting ? 'Accepting...' : 'Accept This Hour'}
            </button>
          </form>
        </div>
      )}

      {accepted && (
        <div className="card">
          <h2 className="text-xl font-semibold text-primary mb-4">Anonymous Message Board</h2>
          <p className="text-sm text-gray-600 mb-4">
            Communicate with the poster anonymously. Your identity is protected.
          </p>

          <div className="border rounded-lg p-4 mb-4 max-h-64 overflow-y-auto bg-white">
            {messages.length === 0 ? (
              <p className="text-gray-500 text-center">No messages yet</p>
            ) : (
              <div className="space-y-3">
                {messages.map(msg => (
                  <div
                    key={msg.id}
                    className={`p-3 rounded-lg ${
                      msg.isFromPoster
                        ? 'bg-secondary-light/50 ml-4'
                        : 'bg-primary/10 mr-4'
                    }`}
                  >
                    <p className="text-sm font-medium mb-1">
                      {msg.isFromPoster ? 'Poster' : 'You'}
                    </p>
                    <p>{msg.content}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(msg.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="input flex-1"
              placeholder="Type a message..."
            />
            <button type="submit" className="btn-primary">
              Send
            </button>
          </form>
        </div>
      )}

      {hour.status === 'taken' && !accepted && (
        <div className="card text-center">
          <p className="text-gray-600">This hour has already been taken.</p>
        </div>
      )}
    </div>
  )
}
