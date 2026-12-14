import { AppError } from '@/shared/errors/app-error.js'

export class InvalidCredentialsError extends AppError {
  readonly code = 'INVALID_CREDENTIALS'
  readonly category = 'unauthorized' as const

  constructor() {
    super('Invalid email or password')
  }
}