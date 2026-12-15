import { fail, ok, Result } from '@/shared/types/result.js'
import {
  InvalidReservationStatusTransitionError,
  ReservationCancellationWindowExpiredError,
} from '../errors/reservation.errors.js'

type ReservationInstanceProps = {
  id: string
  slotId: string
  passengerId: string
  scheduledTo: Date
  createdAt: Date
  updatedAt: Date
  status: ReservationStatus
}

type InitReservationProps = {
  slotId: string
  passengerId: string
  scheduledTo: Date
}

export type ReservationStatus =
  | 'pending'
  | 'confirmed'
  | 'cancelled'
  | 'completed'
  | 'checked_in'

const statusProgressMap: Record<ReservationStatus, Array<ReservationStatus>> = {
  cancelled: [],
  completed: [],
  pending: ['confirmed'],
  confirmed: ['cancelled', 'checked_in'],
  checked_in: ['completed'],
}

const HOUR = 1000 * 60 * 60

export class Reservation {
  public readonly id: string
  public readonly slotId: string
  public readonly passengerId: string
  public readonly scheduledTo: Date
  #updatedAt: Date
  #createdAt: Date
  #status: ReservationStatus

  get updatedAt() {
    return this.#updatedAt
  }

  get createdAt() {
    return this.#createdAt
  }

  get status() {
    return this.#status
  }

  constructor(props: ReservationInstanceProps) {
    this.id = props.id
    this.slotId = props.slotId
    this.passengerId = props.passengerId
    this.scheduledTo = props.scheduledTo
    this.#status = props.status
    this.#createdAt = props.createdAt
    this.#updatedAt = props.updatedAt
  }

  static init(props: InitReservationProps) {
    return new Reservation({
      id: crypto.randomUUID(),
      status: 'pending',
      passengerId: props.passengerId,
      scheduledTo: props.scheduledTo,
      slotId: props.slotId,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
  }

  canChangeStatus(to: ReservationStatus) {
    return statusProgressMap[this.status].includes(to)
  }

  isWithinCancelWindow(date: Date) {
    return this.scheduledTo.valueOf() - date.valueOf() > HOUR * 4
  }

  cancel(date: Date = new Date()): Result<void> {
    if (!this.canChangeStatus('cancelled')) {
      return fail(new InvalidReservationStatusTransitionError(this.status, 'cancelled'))
    }
    if (!this.isWithinCancelWindow(date)) {
      return fail(new ReservationCancellationWindowExpiredError())
    }
    this.#status = 'cancelled'
    this.#updatedAt = new Date()
    return ok(undefined)
  }

  confirm(): Result<void> {
    if (!this.canChangeStatus('confirmed')) {
      return fail(new InvalidReservationStatusTransitionError(this.status, 'confirmed'))
    }
    this.#status = 'confirmed'
    this.#updatedAt = new Date()
    return ok(undefined)
  }

  complete(): Result<void> {
    if (!this.canChangeStatus('completed')) {
      return fail(new InvalidReservationStatusTransitionError(this.status, 'completed'))
    }
    this.#status = 'completed'
    this.#updatedAt = new Date()
    return ok(undefined)
  }

  checkIn(): Result<void> {
    if (!this.canChangeStatus('checked_in')) {
      return fail(new InvalidReservationStatusTransitionError(this.status, 'checked_in'))
    }
    this.#status = 'checked_in'
    this.#updatedAt = new Date()
    return ok(undefined)
  }
}