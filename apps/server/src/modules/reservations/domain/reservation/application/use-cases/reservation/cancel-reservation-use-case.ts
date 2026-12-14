import { fail, ok, ResultPromise } from "@/shared/types/result.js"
import { IReservationRepository } from "../../repositories/reservation-repository.js"

type CancelReservationProps = {
  id: string
}

export class CancelReservationUseCase {
  constructor(private reservationRepo: IReservationRepository) {
  }

  async execute(props: CancelReservationProps): ResultPromise<void> {
    const reservation = await this.reservationRepo.getById(props.id)
    if (!reservation.success) return fail(reservation.error)

    const cancelResult = reservation.result.cancel()

    if (!cancelResult.success) return fail(cancelResult.error)

    const saveResult = await this.reservationRepo.save(reservation.result)

    if (!saveResult.success) return fail(saveResult.error)

    return ok(void '')
  }
}