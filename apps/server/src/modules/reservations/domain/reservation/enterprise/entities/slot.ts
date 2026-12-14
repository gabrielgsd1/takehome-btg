export interface InitSlotProps {
  id: string;
  name: string;
  type: SlotType;
}

export class Slot {
  id: string
  name: string
  type: SlotType

  constructor(props: InitSlotProps) {
    this.id = props.id
    this.name = props.name
    this.type = props.type
  }
}

export type SlotType = 'hangar' | 'gate' | 'vip_lounge'