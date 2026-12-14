import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import { Injectable } from '@nestjs/common'
import type { PasswordHasher } from '@/modules/auth/domain/application/ports/password-hasher.js'

const KEY_LEN = 64

@Injectable()
export class ScryptPasswordHasher implements PasswordHasher {
  hash(password: string): string {
    const salt = randomBytes(16).toString('hex')
    const hash = scryptSync(password, salt, KEY_LEN).toString('hex')
    return `${salt}:${hash}`
  }

  verify(password: string, passwordHash: string): boolean {
    const [salt, hash] = passwordHash.split(':')
    if (!salt || !hash) return false
    const expected = Buffer.from(hash, 'hex')
    const actual = scryptSync(password, salt, KEY_LEN)
    if (expected.length !== actual.length) return false
    return timingSafeEqual(expected, actual)
  }
}