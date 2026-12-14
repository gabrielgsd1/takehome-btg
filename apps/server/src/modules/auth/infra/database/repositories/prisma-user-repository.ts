import { Injectable } from '@nestjs/common'
import type { IUserRepository } from '@/modules/auth/domain/application/repositories/user-repository.js'
import type { User } from '@/modules/auth/domain/enterprise/entities/user.js'
import prisma from '@/modules/reservations/infra/database/prisma-client.js'
import { toDomainUser } from '../mappers/user.mapper.js'

@Injectable()
export class PrismaUserRepository implements IUserRepository {
  async findByEmail(email: string): Promise<User | null> {
    const row = await prisma.user.findUnique({
      where: { email },
      include: { userRoleAssignments: true },
    })
    if (!row) return null
    return toDomainUser(row)
  }

  async count(): Promise<number> {
    return prisma.user.count()
  }

  async save(user: User): Promise<void> {
    await prisma.user.create({
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        passwordHash: user.passwordHash,
        userRoleAssignments: {
          create: user.roles.map((role) => ({ role })),
        },
      },
    })
  }
}