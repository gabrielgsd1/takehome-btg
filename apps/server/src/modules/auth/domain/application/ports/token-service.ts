import type { JwtPayload } from '@/shared/auth/jwt-payload.js'

export interface TokenService {
  sign(payload: JwtPayload): string
  verify(token: string): JwtPayload
}