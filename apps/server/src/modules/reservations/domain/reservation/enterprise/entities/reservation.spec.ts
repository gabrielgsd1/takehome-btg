import { describe, expect, it } from 'vitest'
import { InvalidReservationStatusTransitionError } from '../errors/reservation.errors.js'
import { ReservationCancellationWindowExpiredError } from '../errors/reservation.errors.js'
import { Reservation, type ReservationStatus } from './reservation.js'

function makeReservation(overrides: {
  status?: ReservationStatus
  scheduledTo?: Date
} = {}) {
  return new Reservation({
    id: '11111111-1111-4111-8111-111111111111',
    slotId: 'a1111111-1111-4111-8111-111111111101',
    passengerId: '22222222-2222-4222-8222-222222222222',
    scheduledTo: overrides.scheduledTo ?? new Date('2030-06-01T14:00:00.000Z'),
    status: overrides.status ?? 'pending',
    createdAt: new Date('2030-01-01T00:00:00.000Z'),
    updatedAt: new Date('2030-01-01T00:00:00.000Z'),
  })
}

describe('Reservation', () => {
  it('confirms from pending', () => {
    const reservation = makeReservation()
    const result = reservation.confirm()
    expect(result.success).toBe(true)
    expect(reservation.status).toBe('confirmed')
  })

  it('rejects invalid transition from completed', () => {
    const reservation = makeReservation({ status: 'completed' })
    const result = reservation.confirm()
    expect(result.success).toBe(false)
    expect(result.error).toBeInstanceOf(InvalidReservationStatusTransitionError)
  })

  it('rejects cancel when less than 4 hours before scheduled time', () => {
    const scheduledTo = new Date('2030-06-01T14:00:00.000Z')
    const reservation = makeReservation({ status: 'confirmed', scheduledTo })
    const now = new Date('2030-06-01T11:30:00.000Z')
    const result = reservation.cancel(now)
    expect(result.success).toBe(false)
    expect(result.error).toBeInstanceOf(ReservationCancellationWindowExpiredError)
  })

  it('allows cancel when more than 4 hours before scheduled time', () => {
    const scheduledTo = new Date('2030-06-01T14:00:00.000Z')
    const reservation = makeReservation({ status: 'confirmed', scheduledTo })
    const now = new Date('2030-06-01T08:00:00.000Z')
    const result = reservation.cancel(now)
    expect(result.success).toBe(true)
    expect(reservation.status).toBe('cancelled')
  })

  it('does not mutate when cancelled or completed', () => {
    const completed = makeReservation({ status: 'completed' })
    expect(completed.checkIn().success).toBe(false)

    const cancelled = makeReservation({ status: 'cancelled' })
    expect(cancelled.confirm().success).toBe(false)
  })
})