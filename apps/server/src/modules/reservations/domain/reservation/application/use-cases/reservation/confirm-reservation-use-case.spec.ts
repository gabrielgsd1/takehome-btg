import { describe, expect, it, vi } from 'vitest'
import { Reservation } from '../../../enterprise/entities/reservation.js'
import { ReservationConfirmedEvent } from '../../../enterprise/events/reservation-confirmed.event.js'
import type { DomainEventPublisher } from '../../ports/domain-event-publisher.js'
import type { IReservationRepository } from '../../repositories/reservation-repository.js'
import { ok } from '@/shared/types/result.js'
import { ConfirmReservationUseCase } from './confirm-reservation-use-case.js'

describe('ConfirmReservationUseCase', () => {
  it('publishes ReservationConfirmed after a successful confirm', async () => {
    const reservation = Reservation.init({
      slotId: 'a1111111-1111-4111-8111-111111111101',
      passengerId: '22222222-2222-4222-8222-222222222222',
      scheduledTo: new Date('2030-09-01T12:00:00.000Z'),
    })

    const reservationRepo = {
      getById: vi.fn().mockResolvedValue(ok(reservation)),
      save: vi.fn().mockImplementation(async (r) => ok(r)),
      isAvailable: vi.fn(),
      findAll: vi.fn(),
    } satisfies IReservationRepository

    const events = {
      publishReservationConfirmed: vi.fn(),
    } satisfies DomainEventPublisher

    const useCase = new ConfirmReservationUseCase(reservationRepo, events)
    const result = await useCase.execute({ id: reservation.id })

    expect(result.success).toBe(true)
    expect(events.publishReservationConfirmed).toHaveBeenCalledOnce()
    const event = events.publishReservationConfirmed.mock.calls[0]?.[0]
    expect(event).toBeInstanceOf(ReservationConfirmedEvent)
    expect(event?.reservationId).toBe(reservation.id)
    expect(reservation.status).toBe('confirmed')
  })
})