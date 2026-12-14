type InitReservationProps = {
  id: string
  slotId: string
  passengerId: string
  scheduledTo: Date
  status: ReservationStatus
}

export enum ReservationStatus {
  pending,
  confirmed,
  cancelled,
  completed,
  checked_in
}


export class Reservation {
  public readonly id: string
  public readonly slotId: string
  public readonly passengerId: string
  public readonly scheduledTo: Date
  public readonly status: ReservationStatus

  constructor(props: InitReservationProps) {
    this.id = props.id
    this.slotId = props.slotId
    this.passengerId = props.passengerId
    this.scheduledTo = props.scheduledTo
    this.status = props.status
  }
}