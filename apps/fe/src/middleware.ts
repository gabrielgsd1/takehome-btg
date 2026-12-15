import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { ACCESS_TOKEN_COOKIE } from '@/lib/server-api'

export function middleware(request: NextRequest) {
  const token = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value
  if (!token) {
    const login = new URL('/login', request.url)
    const callback = `${request.nextUrl.pathname}${request.nextUrl.search}`
    if (callback.startsWith('/reservations')) {
      login.searchParams.set('callbackUrl', callback)
    }
    return NextResponse.redirect(login)
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/reservations/:path*'],
}