import { ReservationStatus } from "@/modules/reservations/infra/database/generated/prisma/enums.js"
import { ResultPromise } from "@/shared/types/result.js"
import { FindAllReservationsProps } from "./reservation-repository.js"

export interface ReservationListItem {
  id: string
  status: ReservationStatus
  scheduledAt: Date
  slot: {
    id: string
    slotName: string
  }
  passenger: {
    id: string
    name: string
  }
}


export interface IReservationQueryRepository {
  findAll(props: FindAllReservationsProps): ResultPromise<Array<ReservationListItem>>
  getById(props: string): ResultPromise<ReservationListItem>
}