import { AppError, AppErrorCategory } from '@/shared/errors/app-error.js'

export class ReservationNotFoundError extends AppError {
  readonly code = 'RESERVATION_NOT_FOUND'
  readonly category: AppErrorCategory = 'not_found'

  constructor() {
    super("Reservation not found")
  }
}