import { Injectable, OnModuleInit } from '@nestjs/common'
import type { UserRole } from '@takehome-btg/schema'
import type { PasswordHasher } from '@/modules/auth/domain/application/ports/password-hasher.js'
import type { IUserRepository } from '@/modules/auth/domain/application/repositories/user-repository.js'
import { User } from '@/modules/auth/domain/enterprise/entities/user.js'

const SEED_USERS: Array<{ name: string; email: string; password: string; roles: UserRole[] }> = [
  { name: 'Admin', email: 'admin@btg.com', password: 'admin123', roles: ['admin'] },
  { name: 'Agent', email: 'agent@btg.com', password: 'agent123', roles: ['agent'] },
  { name: 'Viewer', email: 'viewer@btg.com', password: 'viewer123', roles: ['viewer'] },
]

@Injectable()
export class AuthSeedService implements OnModuleInit {
  constructor(
    private readonly users: IUserRepository,
    private readonly passwords: PasswordHasher,
  ) { }

  async onModuleInit(): Promise<void> {
    if ((await this.users.count()) > 0) return

    for (const row of SEED_USERS) {
      const user = User.init({
        name: row.name,
        email: row.email,
        passwordHash: this.passwords.hash(row.password),
        roles: row.roles,
      })
      await this.users.save(user)
    }
  }
}