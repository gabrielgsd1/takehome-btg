import { ResultPromise } from "@/shared/types/result.js"
import { IReservationQueryRepository, ReservationListItem } from "../../repositories/reservation-query-repository.js"

type GetReservationProps = {
  id: string
}

export class GetReservationUseCase {
  constructor(private reservationQueryRepo: IReservationQueryRepository) { }

  async execute(props: GetReservationProps): ResultPromise<ReservationListItem> {
    return await this.reservationQueryRepo.getById(props.id)
  }
}