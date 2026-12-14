import { Reservation, ReservationStatus } from "@/modules/reservations/domain/reservation/enterprise/entities/reservation.js";

type FindAllProps = {
  status?: ReservationStatus
  fromDate?: Date
  toDate?: Date
  page?: number
  limit?: number
}

type CreateProps = {
  slotId: string
  passengerId: string
  scheduledTo: Date
}

export interface IReservationRepository {
  findAll(props: FindAllProps): Array<Reservation>
  create(props: CreateProps): Reservation
  getById(id: string): Reservation | null
}