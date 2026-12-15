import { ExecutionContext, ForbiddenException } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { describe, expect, it, vi } from 'vitest'
import { ROLES_KEY } from '@/shared/auth/auth-metadata.js'
import { RolesGuard } from './roles.guard.js'

function createContext(roles: string[]): ExecutionContext {
  return {
    switchToHttp: () => ({
      getRequest: () => ({ user: { roles } }),
    }),
    getHandler: () => ({}),
    getClass: () => ({}),
  } as ExecutionContext
}

describe('RolesGuard', () => {
  it('allows when user has a required role', () => {
    const reflector = {
      getAllAndOverride: vi.fn().mockReturnValue(['admin', 'agent']),
    } as unknown as Reflector
    const guard = new RolesGuard(reflector)
    const context = createContext(['viewer', 'agent'])

    expect(guard.canActivate(context)).toBe(true)
    expect(reflector.getAllAndOverride).toHaveBeenCalledWith(ROLES_KEY, expect.any(Array))
  })

  it('throws when viewer lacks write role', () => {
    const reflector = {
      getAllAndOverride: vi.fn().mockReturnValue(['admin', 'agent']),
    } as unknown as Reflector
    const guard = new RolesGuard(reflector)
    const context = createContext(['viewer'])

    expect(() => guard.canActivate(context)).toThrow(ForbiddenException)
  })
})