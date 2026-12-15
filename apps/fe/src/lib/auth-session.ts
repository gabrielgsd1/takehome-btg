import type { UserRole } from '@takehome-btg/schema'

export type AuthSession = {
  email: string
  roles: UserRole[]
  expiresIn: string
}
