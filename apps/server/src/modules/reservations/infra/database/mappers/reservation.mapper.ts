import { Reservation, type ReservationStatus } from '@/modules/reservations/domain/reservation/enterprise/entities/reservation.js'
import type { Reservation as PrismaReservation } from '../generated/prisma/client.js'

export function toDomainReservation(row: PrismaReservation): Reservation {
  return new Reservation({
    id: row.id,
    slotId: row.slotId,
    passengerId: row.passengerId,
    scheduledTo: row.scheduledTo,
    status: row.status as ReservationStatus,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  })
}

export function toPrismaReservationUpsert(reservation: Reservation) {
  return {
    id: reservation.id,
    slotId: reservation.slotId,
    passengerId: reservation.passengerId,
    scheduledTo: reservation.scheduledTo,
    status: reservation.status,
    createdAt: reservation.createdAt,
    updatedAt: reservation.updatedAt,
    ...(reservation.status === 'checked_in' ? { checkedInAt: new Date() } : {}),
  }
}