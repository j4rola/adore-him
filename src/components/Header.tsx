'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Header() {
  const [user, setUser] = useState<{ email: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => res.json())
      .then(data => {
        setUser(data.user)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    setUser(null)
    router.push('/')
    router.refresh()
  }

  return (
    <header className="bg-primary text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Adore Him
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/hours" className="hover:opacity-80 transition-opacity">
            Available Hours
          </Link>
          {!loading && (
            <>
              {user ? (
                <>
                  <Link href="/post" className="hover:opacity-80 transition-opacity">
                    Post an Hour
                  </Link>
                  <Link href="/dashboard" className="hover:opacity-80 transition-opacity">
                    My Hours
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="bg-white/20 px-4 py-2 rounded hover:bg-white/30 transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="hover:opacity-80 transition-opacity"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="bg-white text-primary px-4 py-2 rounded font-medium hover:bg-secondary-light transition-colors"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
