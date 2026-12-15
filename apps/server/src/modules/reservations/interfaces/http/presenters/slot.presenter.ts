import type { Slot } from '@/modules/reservations/domain/reservation/enterprise/entities/slot.js'

export function toSlotHttp(slot: Slot) {
  return {
    id: slot.id,
    name: slot.name,
    type: slot.type,
  }
}
