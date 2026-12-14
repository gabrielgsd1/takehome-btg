import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import type { UserRole } from '@takehome-btg/schema'
import { ROLES_KEY } from '@/shared/auth/auth-metadata.js'
import type { JwtPayload } from '@/shared/auth/jwt-payload.js'

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) { }

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ])
    if (!required?.length) return true

    const request = context.switchToHttp().getRequest<{ user?: JwtPayload }>()
    const roles = request.user?.roles ?? []
    const allowed = required.some((role) => roles.includes(role))
    if (!allowed) throw new ForbiddenException()
    return true
  }
}