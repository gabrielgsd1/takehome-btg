import { authSessionSchema } from '@takehome-btg/schema'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { decodeJwtPayload } from '@/lib/jwt-payload'
import { ACCESS_TOKEN_COOKIE } from '@/lib/server-api'

export async function GET() {
  const token = (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value
  if (!token) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  const payload = decodeJwtPayload(token)
  if (!payload) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
  const result = authSessionSchema.parse({
    email: payload.email,
    roles: payload.roles,
    expiresIn: '1d',
  })
  return NextResponse.json({ result })
}