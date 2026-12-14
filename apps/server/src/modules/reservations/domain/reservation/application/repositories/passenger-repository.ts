import { Passenger } from "@/modules/reservations/domain/reservation/enterprise/entities/passenger.js";
import { ResultPromise } from "@/shared/types/result.js";

type CreateProps = {
  name: string
  document: string
}

export interface IPassengerRepository {
  findByDocument(document: string): ResultPromise<Passenger | null>
  create(props: CreateProps): ResultPromise<Passenger>
}