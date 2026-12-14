import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import type { Request } from 'express'
import { IS_PUBLIC_KEY } from '@/shared/auth/auth-metadata.js'
import type { JwtPayload } from '@/shared/auth/jwt-payload.js'
import type { TokenService } from '@/modules/auth/domain/application/ports/token-service.js'
import { TOKEN_SERVICE } from '@/modules/auth/infra/di/auth.tokens.js'

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    @Inject(TOKEN_SERVICE) private readonly tokens: TokenService,
  ) { }

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ])
    if (isPublic) return true

    const request = context.switchToHttp().getRequest<Request & { user?: JwtPayload }>()
    const header = request.headers.authorization
    const token = header?.startsWith('Bearer ') ? header.slice(7) : undefined
    if (!token) throw new UnauthorizedException()

    try {
      request.user = this.tokens.verify(token)
      return true
    } catch {
      throw new UnauthorizedException()
    }
  }
}