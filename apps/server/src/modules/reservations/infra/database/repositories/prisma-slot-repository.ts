import type { ISlotRepository } from '@/modules/reservations/domain/reservation/application/repositories/slot-repository.js'
import { fail, ok } from '@/shared/types/result.js'
import prisma from '../prisma-client.js'
import { toDomainSlot } from '../mappers/slot.mapper.js'

export class PrismaSlotRepository implements ISlotRepository {
  async findAll() {
    try {
      const rows = await prisma.slot.findMany({ orderBy: { name: 'asc' } })
      return ok(rows.map(toDomainSlot))
    } catch (error) {
      return fail(error instanceof Error ? error : new Error('Failed to list slots'))
    }
  }

  async getById(id: string) {
    try {
      const row = await prisma.slot.findUnique({ where: { id } })
      if (!row) return fail(new Error('Slot not found'))
      return ok(toDomainSlot(row))
    } catch (error) {
      return fail(error instanceof Error ? error : new Error('Failed to get slot'))
    }
  }
}