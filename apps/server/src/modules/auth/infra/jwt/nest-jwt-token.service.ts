import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import type { TokenService } from '@/modules/auth/domain/application/ports/token-service.js'
import type { JwtPayload } from '@/shared/auth/jwt-payload.js'

@Injectable()
export class NestJwtTokenService implements TokenService {
  constructor(private readonly jwt: JwtService) { }

  sign(payload: JwtPayload): string {
    return this.jwt.sign(payload)
  }

  verify(token: string): JwtPayload {
    return this.jwt.verify<JwtPayload>(token)
  }
}