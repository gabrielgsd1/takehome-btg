type InitPassengerProps = {
  id: string
  name: string
  document: string
}

export class Passenger {
  public readonly id: string
  public readonly name: string
  public readonly document: string

  constructor(props: InitPassengerProps) {
    this.id = props.id
    this.document = props.document
    this.name = props.name
  }
}
