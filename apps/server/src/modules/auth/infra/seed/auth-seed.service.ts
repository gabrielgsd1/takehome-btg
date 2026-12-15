import { Injectable, OnModuleInit } from '@nestjs/common'
import type { PasswordHasher } from '@/modules/auth/domain/application/ports/password-hasher.js'
import prisma from '@/modules/reservations/infra/database/prisma-client.js'
import { seedUsersIfEmpty } from '@/modules/reservations/infra/seed/database-seed.js'

@Injectable()
export class AuthSeedService implements OnModuleInit {
  constructor(private readonly passwords: PasswordHasher) {}

  async onModuleInit(): Promise<void> {
    await seedUsersIfEmpty(prisma, (password) => this.passwords.hash(password))
  }
}