import { ISlotRepository } from '../../repositories/slot-repository.js'

export class FindSlotsUseCase {
  constructor(private slotRepo: ISlotRepository) {}

  execute() {
    return this.slotRepo.findAll()
  }
}
