'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface Hour {
  id: string
  date: string
  startTime: string
  endTime: string
  churchName: string
  churchAddress: string
  chapelCode: string
  notes: string | null
  status: string
  taker: { id: string; acceptedAt: string } | null
}

interface Message {
  id: string
  content: string
  isFromPoster: boolean
  createdAt: string
}

export default function DashboardPage() {
  const [hours, setHours] = useState<Hour[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedHour, setSelectedHour] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const router = useRouter()

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        if (!data.user) {
          router.push('/login')
          return
        }
        fetchHours()
      })
  }, [router])

  const fetchHours = () => {
    fetch('/api/hours/my')
      .then(res => res.json())
      .then(data => {
        setHours(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }

  const fetchMessages = (hourId: string) => {
    fetch(`/api/hours/${hourId}/messages`)
      .then(res => res.json())
      .then(setMessages)
  }

  const handleSelectHour = (hourId: string) => {
    setSelectedHour(hourId)
    fetchMessages(hourId)
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !selectedHour) return

    try {
      const res = await fetch(`/api/hours/${selectedHour}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newMessage, isFromPoster: true })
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
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-primary">My Posted Hours</h1>
        <Link href="/post" className="btn-primary">
          Post New Hour
        </Link>
      </div>

      {hours.length === 0 ? (
        <div className="card text-center">
          <p className="text-gray-600 mb-4">You haven&apos;t posted any hours yet.</p>
          <Link href="/post" className="btn-primary inline-block">
            Post Your First Hour
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            {hours.map(hour => {
              const formattedDate = new Date(hour.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
              })

              return (
                <div
                  key={hour.id}
                  className={`card cursor-pointer transition-all ${
                    selectedHour === hour.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => handleSelectHour(hour.id)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold">{hour.churchName}</h3>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        hour.status === 'available'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-secondary-light text-primary'
                      }`}
                    >
                      {hour.status === 'available' ? 'Available' : 'Taken'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {formattedDate} | {hour.startTime} - {hour.endTime}
                  </p>
                  {hour.taker && (
                    <p className="text-xs text-gray-500 mt-2">
                      Accepted on {new Date(hour.taker.acceptedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>
              )
            })}
          </div>

          {selectedHour && (
            <div className="card">
              <h2 className="text-xl font-semibold text-primary mb-4">Messages</h2>
              <p className="text-sm text-gray-600 mb-4">
                Communicate anonymously with the person who took your hour.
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
                            ? 'bg-primary/10 mr-4'
                            : 'bg-secondary-light/50 ml-4'
                        }`}
                      >
                        <p className="text-sm font-medium mb-1">
                          {msg.isFromPoster ? 'You' : 'Taker'}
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
        </div>
      )}
    </div>
  )
}
