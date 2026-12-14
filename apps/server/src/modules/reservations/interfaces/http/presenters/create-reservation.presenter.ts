import { Reservation, ReservationStatus } from "@/modules/reservations/domain/reservation/enterprise/entities/reservation.js"

export type CreateReservationHttp = {
  id: string
  status: ReservationStatus
  scheduledTo: Date
  slotId: string
  passengerId: string
}

export function toCreateReservationHttp(
  reservation: Reservation,
): CreateReservationHttp {
  return {
    id: reservation.id,
    status: reservation.status,
    scheduledTo: reservation.scheduledTo,
    slotId: reservation.slotId,
    passengerId: reservation.passengerId,
  }
}