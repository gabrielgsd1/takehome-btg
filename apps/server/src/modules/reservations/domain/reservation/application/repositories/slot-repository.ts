import { Slot } from "@/modules/reservations/domain/reservation/enterprise/entities/slot.js";
import { ResultPromise } from "@/shared/types/result.js";

export interface ISlotRepository {
  findAll(): ResultPromise<Array<Slot>>
  getById(id: string): ResultPromise<Slot>
}
