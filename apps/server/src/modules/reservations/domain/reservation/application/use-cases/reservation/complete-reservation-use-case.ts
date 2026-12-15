import { fail, ok, ResultPromise } from '@/shared/types/result.js'
import { IReservationRepository } from '../../repositories/reservation-repository.js'

type CompleteReservationProps = {
  id: string
}

export class CompleteReservationUseCase {
  constructor(private reservationRepo: IReservationRepository) {}

  async execute(props: CompleteReservationProps): ResultPromise<void> {
    const reservation = await this.reservationRepo.getById(props.id)
    if (!reservation.success) return fail(reservation.error)

    const completeResult = reservation.result.complete()
    if (!completeResult.success) return fail(completeResult.error)

    const saveResult = await this.reservationRepo.save(reservation.result)
    if (!saveResult.success) return fail(saveResult.error)

    return ok(undefined)
  }
}
