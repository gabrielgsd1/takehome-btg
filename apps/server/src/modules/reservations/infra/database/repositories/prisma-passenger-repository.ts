import type { IPassengerRepository } from '@/modules/reservations/domain/reservation/application/repositories/passenger-repository.js'
import type { Passenger } from '@/modules/reservations/domain/reservation/enterprise/entities/passenger.js'
import { fail, ok } from '@/shared/types/result.js'
import prisma from '../prisma-client.js'
import { toDomainPassenger } from '../mappers/passenger.mapper.js'

export class PrismaPassengerRepository implements IPassengerRepository {
  async findByDocument(document: string) {
    try {
      const row = await prisma.passenger.findFirst({ where: { document } })
      return ok(row ? toDomainPassenger(row) : null)
    } catch (error) {
      return fail(error instanceof Error ? error : new Error('Failed to find passenger'))
    }
  }

  async save(passenger: Passenger) {
    try {
      const row = await prisma.passenger.create({
        data: {
          id: passenger.id,
          name: passenger.name,
          document: passenger.document,
        },
      })
      return ok(toDomainPassenger(row))
    } catch (error) {
      return fail(error instanceof Error ? error : new Error('Failed to save passenger'))
    }
  }
}