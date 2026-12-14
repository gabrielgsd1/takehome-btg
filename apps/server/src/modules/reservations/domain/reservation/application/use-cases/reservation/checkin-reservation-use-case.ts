import { fail, ok, ResultPromise } from "@/shared/types/result.js"
import { IReservationRepository } from "../../repositories/reservation-repository.js"

type CheckInReservationProps = {
  id: string
}

export class CheckInReservationUseCase {
  constructor(private reservationRepo: IReservationRepository) { }


  async execute(props: CheckInReservationProps): ResultPromise<void> {
    const reservation = await this.reservationRepo.getById(props.id)

    if (!reservation.success) return fail(reservation.error)

    const checkInResult = reservation.result.checkIn()

    if (!checkInResult.success) return fail(checkInResult.error)

    const savedResult = await this.reservationRepo.save(reservation.result)

    if (!savedResult.success) return fail(savedResult.error)

    return ok(void '')
  }
}