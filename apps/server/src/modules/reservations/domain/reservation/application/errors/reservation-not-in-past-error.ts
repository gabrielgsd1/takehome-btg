import { AppError, AppErrorCategory } from '@/shared/errors/app-error.js'

export class ReservationNotInThePast extends AppError {
  readonly code = 'RESERVATION_NOT_IN_PAST'
  readonly category: AppErrorCategory = 'bad_request'

  constructor() {
    super("Reservation date cannot be in the past")
  }
}