import { Passenger } from "@/modules/reservations/domain/reservation/enterprise/entities/passenger.js";
import { ResultPromise } from "@/shared/types/result.js";

type SaveProps = {
  id: string
  name: string
  document: string
}

export interface IPassengerRepository {
  findByDocument(document: string): ResultPromise<Passenger | null>
  save(props: SaveProps): ResultPromise<Passenger>
}