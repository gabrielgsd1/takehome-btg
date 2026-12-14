import { Reservation, ReservationStatus } from "@/modules/reservations/domain/reservation/enterprise/entities/reservation.js";
import { ResultPromise } from "@/shared/types/result.js";

export type FindAllReservationsProps = {
  status?: ReservationStatus
  slotId?: string
  fromDate?: Date
  toDate?: Date
  page?: number
  limit?: number
}

type IsAvailableProps = {
  slotId: string
  scheduledTo: Date
}
export interface IReservationRepository {
  findAll(props: FindAllReservationsProps): ResultPromise<Array<Reservation>>
  save(props: Reservation): ResultPromise<Reservation>
  getById(id: string): ResultPromise<Reservation>
  isAvailable(props: IsAvailableProps): ResultPromise<boolean>
}