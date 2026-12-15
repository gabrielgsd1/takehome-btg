import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import type { UserRole } from '@takehome-btg/schema'
import type { AuthSession } from '@/lib/auth-session'
import { decodeJwtPayload } from '@/lib/jwt-payload'
import { ACCESS_TOKEN_COOKIE } from '@/lib/server-api'

export async function getServerSession(): Promise<AuthSession | null> {
  const token = (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value
  if (!token) return null
  const payload = decodeJwtPayload(token)
  if (!payload) return null
  return {
    email: payload.email,
    roles: payload.roles as UserRole[],
    expiresIn: '1d',
  }
}

export async function requireServerSession(): Promise<AuthSession> {
  const session = await getServerSession()
  if (!session) redirect('/login')
  return session
}

export function canWriteReservation(roles: UserRole[]): boolean {
  return roles.includes('admin') || roles.includes('agent')
}
