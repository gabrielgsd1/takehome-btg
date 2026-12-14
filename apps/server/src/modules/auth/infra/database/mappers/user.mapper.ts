import type { UserRole } from '@takehome-btg/schema'
import { User } from '@/modules/auth/domain/enterprise/entities/user.js'
import type { User as PrismaUser, UserRoleAssignment } from '@/modules/reservations/infra/database/generated/prisma/client.js'

type UserWithRoles = PrismaUser & {
  userRoleAssignments: UserRoleAssignment[]
}

export function toDomainUser(row: UserWithRoles): User {
  return User.restore({
    id: row.id,
    name: row.name,
    email: row.email,
    passwordHash: row.passwordHash,
    roles: row.userRoleAssignments.map((r) => r.role as UserRole),
  })
}