import { fail, ok, ResultPromise } from "@/shared/types/result.js";
import { IPassengerRepository } from "../../repositories/passenger-repository.js";
import { IReservationRepository } from "../../repositories/reservation-repository.js";
import { ISlotRepository } from "../../repositories/slot-repository.js";
import { Reservation } from "@/modules/reservations/domain/reservation/enterprise/entities/reservation.js";
import { Passenger } from "../../../enterprise/entities/passenger.js";

type CreateReservationProps = {
  passenger: {
    name: string
    document: string
  }
  scheduledTo: Date
  slotId: string
}

export class CreateReservationUseCase {

  constructor(
    private reservationRepo: IReservationRepository,
    private slotRepo: ISlotRepository,
    private passengerRepo: IPassengerRepository,
  ) { }

  async execute(props: CreateReservationProps): ResultPromise<Reservation> {
    const passenger = await this.passengerRepo.findByDocument(props.passenger.document)

    let passengerId: string

    if (!passenger.success) return fail(passenger.error)

    const slot = await this.slotRepo.getById(props.slotId)

    if (!slot.success) return fail(slot.error)

    const isAvailableResult = await this.reservationRepo.isAvailable({ scheduledTo: props.scheduledTo, slotId: props.slotId })

    if (!isAvailableResult.success) return fail(isAvailableResult.error)

    if (!isAvailableResult.result) return fail(new Error('Reservation not available'))

    if (!passenger.result) {
      const createdPassenger = await this.passengerRepo.save(Passenger.init({ document: props.passenger.document, name: props.passenger.name }))
      if (!createdPassenger.success) return fail(createdPassenger.error)
      passengerId = createdPassenger.result.id
    } else {
      passengerId = passenger.result.id
    }

    const createdReservation = await this.reservationRepo.save(Reservation.init({ passengerId: passengerId, scheduledTo: props.scheduledTo, slotId: props.slotId }))

    if (!createdReservation.success) return fail(createdReservation.error)

    return ok(createdReservation.result)
  }
}