type InstantiatedPassengerProps = {
  id: string
  name: string
  document: string
}

type InitPassengerProps = {
  name: string
  document: string
}

export class Passenger {
  public readonly id: string
  public readonly name: string
  public readonly document: string

  constructor(props: InstantiatedPassengerProps) {
    this.id = props.id
    this.document = props.document
    this.name = props.name
  }

  static init(props: InitPassengerProps) {
    return new Passenger({ id: crypto.randomUUID(), document: props.document, name: props.name })
  }
}
