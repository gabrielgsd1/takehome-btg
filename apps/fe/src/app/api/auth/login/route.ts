import { loginResponseSchema } from '@takehome-btg/schema'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { ACCESS_TOKEN_COOKIE, getBackendUrl } from '@/lib/server-api'

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => undefined)
  const upstream = await fetch(`${getBackendUrl()}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data: unknown = await upstream.json().catch(() => undefined)
  if (!upstream.ok) {
    return NextResponse.json(data ?? { message: 'Login failed' }, { status: upstream.status })
  }
  const parsed = loginResponseSchema.safeParse(data)
  if (!parsed.success) {
    return NextResponse.json({ message: 'Invalid response from server' }, { status: 502 })
  }
  const { accessToken, expiresIn, roles } = parsed.data.result
  const email = typeof body === 'object' && body && 'email' in body && typeof body.email === 'string' ? body.email : ''
  ;(await cookies()).set(ACCESS_TOKEN_COOKIE, accessToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24,
  })
  return NextResponse.json({ result: { email, roles, expiresIn } })
}
