import { describe, expect, it, vi } from 'vitest'
import { Slot } from '../../../enterprise/entities/slot.js'
import { ReservationNotAvailableError } from '../../errors/reservation-not-available-error.js'
import { ReservationNotInThePast } from '../../errors/reservation-not-in-past-error.js'
import type { IPassengerRepository } from '../../repositories/passenger-repository.js'
import type { IReservationRepository } from '../../repositories/reservation-repository.js'
import type { ISlotRepository } from '../../repositories/slot-repository.js'
import { ok } from '@/shared/types/result.js'
import { CreateReservationUseCase } from './create-reservation-use-case.js'

const slotId = 'a1111111-1111-4111-8111-111111111101'
const scheduledTo = new Date('2030-08-01T10:00:00.000Z')

function buildUseCase(overrides?: {
  isAvailable?: boolean
  reservationRepo?: Partial<IReservationRepository>
}) {
  const reservationRepo = {
    isAvailable: vi.fn().mockResolvedValue(ok(overrides?.isAvailable ?? true)),
    save: vi.fn().mockImplementation(async (r) => ok(r)),
    getById: vi.fn(),
    findAll: vi.fn(),
    ...overrides?.reservationRepo,
  } satisfies IReservationRepository

  const slotRepo = {
    getById: vi.fn().mockResolvedValue(
      ok(new Slot({ id: slotId, name: 'Hangar A', type: 'hangar' })),
    ),
    findAll: vi.fn(),
  } satisfies ISlotRepository

  const passengerRepo = {
    findByDocument: vi.fn().mockResolvedValue(ok(null)),
    save: vi.fn().mockImplementation(async (p) => ok(p)),
  } satisfies IPassengerRepository

  return {
    useCase: new CreateReservationUseCase(reservationRepo, slotRepo, passengerRepo),
    reservationRepo,
    passengerRepo,
  }
}

describe('CreateReservationUseCase', () => {
  it('rejects scheduled time in the past', async () => {
    const { useCase } = buildUseCase()
    const result = await useCase.execute({
      slotId,
      scheduledTo: new Date('2000-01-01T10:00:00.000Z'),
      passenger: { name: 'Ada', document: 'DOC1' },
    })
    expect(result.success).toBe(false)
    expect(result.error).toBeInstanceOf(ReservationNotInThePast)
  })

  it('fails when slot is not available (conflict)', async () => {
    const { useCase } = buildUseCase({ isAvailable: false })
    const result = await useCase.execute({
      slotId,
      scheduledTo,
      passenger: { name: 'Ada', document: 'DOC1' },
    })
    expect(result.success).toBe(false)
    expect(result.error).toBeInstanceOf(ReservationNotAvailableError)
  })
})