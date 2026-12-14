import { AppError } from '@/shared/errors/app-error.js'
import type { ReservationStatus } from '../entities/reservation.js'

export class InvalidReservationStatusTransitionError extends AppError {
  readonly code = 'INVALID_RESERVATION_STATUS_TRANSITION'
  readonly category = 'bad_request' as const

  constructor(
    readonly from: ReservationStatus,
    readonly to: ReservationStatus,
  ) {
    super(`Cannot change reservation from ${from} to ${to}`)
  }
}

export class ReservationCancellationWindowExpiredError extends AppError {
  readonly code = 'RESERVATION_CANCELLATION_WINDOW_EXPIRED'
  readonly category = 'bad_request' as const

  constructor() {
    super(`Cancellation window expired for reservation`)
  }
}