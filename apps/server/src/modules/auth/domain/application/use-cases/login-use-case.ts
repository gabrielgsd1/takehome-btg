import { fail, ok, type ResultPromise } from '@/shared/types/result.js'
import type { JwtPayload } from '@/shared/auth/jwt-payload.js'
import { InvalidCredentialsError } from '../errors/invalid-credentials-error.js'
import type { PasswordHasher } from '../ports/password-hasher.js'
import type { TokenService } from '../ports/token-service.js'
import type { UserRole } from '@takehome-btg/schema'
import type { IUserRepository } from '../repositories/user-repository.js'

type LoginInput = {
  email: string
  password: string
}

type LoginOutput = {
  accessToken: string
  expiresIn: string
  roles: UserRole[]
}

export class LoginUseCase {
  constructor(
    private readonly users: IUserRepository,
    private readonly passwords: PasswordHasher,
    private readonly tokens: TokenService,
    private readonly expiresIn: string,
  ) { }

  async execute(input: LoginInput): ResultPromise<LoginOutput> {
    const user = await this.users.findByEmail(input.email)
    if (!user || !this.passwords.verify(input.password, user.passwordHash)) {
      return fail(new InvalidCredentialsError())
    }

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      roles: user.roles,
    }

    return ok({
      accessToken: this.tokens.sign(payload),
      expiresIn: this.expiresIn,
      roles: user.roles,
    })
  }
}