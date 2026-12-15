import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { ACCESS_TOKEN_COOKIE, getBackendUrl } from '@/lib/server-api'

type RouteContext = { params: Promise<{ path: string[] }> }

async function proxy(request: Request, context: RouteContext) {
  const { path } = await context.params
  const pathname = path.join('/')
  if (pathname.startsWith('auth/')) {
    return NextResponse.json({ message: 'Not found' }, { status: 404 })
  }
  const url = new URL(request.url)
  const target = new URL(`${getBackendUrl()}/${pathname}${url.search}`)
  const headers = new Headers(request.headers)
  headers.delete('host')
  headers.delete('connection')
  const token = (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value
  if (token) headers.set('Authorization', `Bearer ${token}`)
  const init: RequestInit & { duplex?: 'half' } = { method: request.method, headers }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    init.body = request.body
    init.duplex = 'half'
  }
  const upstream = await fetch(target, init)
  return new NextResponse(upstream.body, { status: upstream.status, headers: upstream.headers })
}

export const GET = proxy
export const POST = proxy
export const PUT = proxy
export const PATCH = proxy
export const DELETE = proxy
