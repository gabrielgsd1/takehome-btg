import { AppError, AppErrorCategory } from '@/shared/errors/app-error.js'

export class SlotNotFoundError extends AppError {
  readonly code = 'SLOT_NOT_FOUND'
  readonly category: AppErrorCategory = 'not_found'

  constructor() {
    super(`Slot not found`)
  }
}