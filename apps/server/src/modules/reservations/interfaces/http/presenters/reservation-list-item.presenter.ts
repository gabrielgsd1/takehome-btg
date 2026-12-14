import type { ReservationListItem } from '@/modules/reservations/domain/reservation/application/repositories/reservation-query-repository.js'
import type { reservationListItemResponseSchema } from '@takehome-btg/schema'
import type { z } from 'zod'

export type ReservationListItemHttp = z.infer<typeof reservationListItemResponseSchema>

export function toReservationListItemHttp(
  item: ReservationListItem,
): ReservationListItemHttp {
  return {
    id: item.id,
    status: item.status,
    scheduledTo: item.scheduledAt,
    slot: {
      id: item.slot.id,
      name: item.slot.slotName,
    },
    passenger: {
      id: item.passenger.id,
      name: item.passenger.name,
    },
  }
}

export function toReservationListItemsHttp(
  items: ReservationListItem[],
): ReservationListItemHttp[] {
  return items.map(toReservationListItemHttp)
}