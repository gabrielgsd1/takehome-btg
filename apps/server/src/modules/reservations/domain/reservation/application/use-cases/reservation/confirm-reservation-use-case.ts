import { fail, ok, ResultPromise } from '@/shared/types/result.js'
import { ReservationConfirmedEvent } from '../../../enterprise/events/reservation-confirmed.event.js'
import type { DomainEventPublisher } from '../../ports/domain-event-publisher.js'
import { IReservationRepository } from '../../repositories/reservation-repository.js'

type ConfirmReservationProps = {
  id: string
}

export class ConfirmReservationUseCase {
  constructor(
    private reservationRepo: IReservationRepository,
    private events: DomainEventPublisher,
  ) {}

  async execute(props: ConfirmReservationProps): ResultPromise<void> {
    const reservation = await this.reservationRepo.getById(props.id)

    if (!reservation.success) return fail(reservation.error)

    const confirmationResult = reservation.result.confirm()

    if (!confirmationResult.success) return fail(confirmationResult.error)

    const savedResult = await this.reservationRepo.save(reservation.result)

    if (!savedResult.success) return fail(savedResult.error)

    this.events.publishReservationConfirmed(
      new ReservationConfirmedEvent(
        reservation.result.id,
        reservation.result.slotId,
        reservation.result.scheduledTo,
      ),
    )

    return ok(void '')
  }
}