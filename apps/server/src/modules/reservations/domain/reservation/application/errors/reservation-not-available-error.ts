import { AppError, AppErrorCategory } from '@/shared/errors/app-error.js'

export class ReservationNotAvailableError extends AppError {
  readonly code = 'RESERVATION_NOT_AVAILABLE'
  readonly category: AppErrorCategory = 'bad_request'

  constructor(readonly slotId: string, readonly scheduledTo: Date) {
    super(
      `Reservation not available for slot ${slotId} at ${scheduledTo.toISOString()}`,
    )
  }
}