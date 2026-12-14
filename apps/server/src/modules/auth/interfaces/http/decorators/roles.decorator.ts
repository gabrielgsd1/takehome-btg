import { SetMetadata } from '@nestjs/common'
import type { UserRole } from '@takehome-btg/schema'
import { ROLES_KEY } from '@/shared/auth/auth-metadata.js'

export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles)