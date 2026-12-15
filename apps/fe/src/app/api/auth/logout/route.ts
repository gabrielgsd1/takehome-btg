import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { ACCESS_TOKEN_COOKIE } from '@/lib/server-api'

export async function POST() {
  ;(await cookies()).delete({ name: ACCESS_TOKEN_COOKIE, path: '/' })
  return new NextResponse(null, { status: 204 })
}
