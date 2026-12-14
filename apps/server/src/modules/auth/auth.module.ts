import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { LoginUseCase } from './domain/application/use-cases/login-use-case.js'
import { PASSWORD_HASHER, TOKEN_SERVICE, USER_REPO } from './infra/di/auth.tokens.js'
import { ScryptPasswordHasher } from './infra/crypto/scrypt-password-hasher.js'
import { PrismaUserRepository } from './infra/database/repositories/prisma-user-repository.js'
import { NestJwtTokenService } from './infra/jwt/nest-jwt-token.service.js'
import { AuthSeedService } from './infra/seed/auth-seed.service.js'
import { LoginController } from './interfaces/http/controllers/login-controller.js'
import { JwtAuthGuard } from './interfaces/http/guards/jwt-auth.guard.js'
import { RolesGuard } from './interfaces/http/guards/roles.guard.js'

const JWT_SECRET = process.env.JWT_SECRET ?? 'dev-secret-change-me'
const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN ?? '1d') as `${number}d`

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: JWT_SECRET,
      signOptions: { expiresIn: JWT_EXPIRES_IN },
    }),
  ],
  controllers: [LoginController],
  providers: [
    PrismaUserRepository,
    ScryptPasswordHasher,
    NestJwtTokenService,
    JwtAuthGuard,
    RolesGuard,
    { provide: USER_REPO, useExisting: PrismaUserRepository },
    { provide: PASSWORD_HASHER, useExisting: ScryptPasswordHasher },
    { provide: TOKEN_SERVICE, useExisting: NestJwtTokenService },
    {
      provide: LoginUseCase,
      useFactory: (users, passwords, tokens) =>
        new LoginUseCase(users, passwords, tokens, JWT_EXPIRES_IN),
      inject: [USER_REPO, PASSWORD_HASHER, TOKEN_SERVICE],
    },
    {
      provide: AuthSeedService,
      useFactory: (users, passwords) => new AuthSeedService(users, passwords),
      inject: [USER_REPO, PASSWORD_HASHER],
    },
  ],
  exports: [JwtAuthGuard, RolesGuard, TOKEN_SERVICE, PASSWORD_HASHER, USER_REPO],
})
export class AuthModule { }