'use client'

import { loginSchema } from '@takehome-btg/schema'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ApiError } from '@/lib/api'
import { useAuth } from '@/components/auth-provider'

export function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { session, ready, login } = useAuth()
  const [email, setEmail] = useState('admin@btg.com')
  const [password, setPassword] = useState('admin123')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (ready && session) router.replace('/reservations')
  }, [ready, session, router])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const parsed = loginSchema.safeParse({ email, password })
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Invalid input')
      return
    }
    setLoading(true)
    try {
      await login(parsed.data.email, parsed.data.password)
      const callback = searchParams.get('callbackUrl')
      const destination =
        callback && callback.startsWith('/reservations') ? callback : '/reservations'
      router.replace(destination)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not sign in')
    } finally {
      setLoading(false)
    }
  }

  const input = 'mt-1 w-full border border-gray-300 px-2 py-1.5 text-sm'

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-3 border border-gray-200 bg-white p-6">
        <h1 className="text-lg font-semibold">Login</h1>
        <label className="block text-sm">Email<input type="email" className={input} value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="block text-sm">Password<input type="password" className={input} value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="w-full border border-gray-800 bg-gray-800 py-2 text-sm text-white hover:border-gray-600 disabled:hover:outline-none"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  )
}