export class ReservationConfirmedEvent {
  readonly name = 'ReservationConfirmed' as const

  constructor(
    readonly reservationId: string,
    readonly slotId: string,
    readonly scheduledTo: Date,
    readonly occurredAt: Date = new Date(),
  ) {}
}