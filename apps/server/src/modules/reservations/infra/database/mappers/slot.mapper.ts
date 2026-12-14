import { Slot, type SlotType } from '@/modules/reservations/domain/reservation/enterprise/entities/slot.js'
import type { Slot as PrismaSlot } from '../generated/prisma/client.js'

export function toDomainSlot(row: PrismaSlot): Slot {
  return new Slot({
    id: row.id,
    name: row.name,
    type: row.type as SlotType,
  })
}