import { ReservationStatus } from "../../../enterprise/entities/reservation.js";
import { IReservationQueryRepository } from "../../repositories/reservation-query-repository.js";

type FindReservationsProps = {
  limit: number
  page: number
  slotId?: string
  passengerId?: string
  fromDate?: Date
  toDate?: Date
  status?: ReservationStatus
}

export class FindReservationUseCase {
  constructor(private reservationQueryRepo: IReservationQueryRepository) { }

  async execute(props: FindReservationsProps) {
    return await this.reservationQueryRepo.findAll({
      fromDate: props.fromDate,
      limit: props.limit,
      page: props.page,
      slotId: props.slotId,
      status: props.status,
      toDate: props.toDate,
    })
  }
}