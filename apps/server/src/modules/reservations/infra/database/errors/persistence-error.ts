import { AppError, AppErrorCategory } from '@/shared/errors/app-error.js'

export class PersistenceError extends AppError {
  readonly code = 'PERSISTENCE_ERROR'
  readonly category: AppErrorCategory = 'internal'

  constructor(message: string, readonly cause?: unknown) {
    super(message)
  }
}