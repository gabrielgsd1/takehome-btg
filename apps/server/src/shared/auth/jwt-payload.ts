import type { UserRole } from '@takehome-btg/schema'

export type JwtPayload = {
  sub: string
  email: string
  roles: UserRole[]
}