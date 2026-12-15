import { SlotNotFoundError } from '@/modules/reservations/domain/reservation/application/errors/slot-not-found-error.js'
import type { ISlotRepository } from '@/modules/reservations/domain/reservation/application/repositories/slot-repository.js'
import { PersistenceError } from '@/modules/reservations/infra/database/errors/persistence-error.js'
import { fail, ok } from '@/shared/types/result.js'
import prisma from '../prisma-client.js'
import { toDomainSlot } from '../mappers/slot.mapper.js'

export class PrismaSlotRepository implements ISlotRepository {
  async findAll() {
    try {
      const rows = await prisma.slot.findMany({ orderBy: { name: 'asc' } })
      return ok(rows.map(toDomainSlot))
    } catch (error) {
      return fail(new PersistenceError('Failed to list slots', error))
    }
  }

  async getById(id: string) {
    try {
      const row = await prisma.slot.findUnique({ where: { id } })
      if (!row) return fail(new SlotNotFoundError())
      return ok(toDomainSlot(row))
    } catch (error) {
      return fail(new PersistenceError('Failed to get slot', error))
    }
  }
}