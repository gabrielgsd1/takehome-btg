import type { UserRole } from '@takehome-btg/schema'

export type JwtPayload = {
  sub: string
  email: string
  roles: UserRole[]
}

export function decodeJwtPayload(token: string): JwtPayload | null {
  const parts = token.split('.')
  if (parts.length !== 3) return null
  try {
    const json = Buffer.from(parts[1], 'base64url').toString('utf8')
    const data: unknown = JSON.parse(json)
    if (
      typeof data === 'object' &&
      data !== null &&
      'email' in data &&
      typeof data.email === 'string' &&
      'roles' in data &&
      Array.isArray(data.roles)
    ) {
      return data as JwtPayload
    }
    return null
  } catch {
    return null
  }
}
