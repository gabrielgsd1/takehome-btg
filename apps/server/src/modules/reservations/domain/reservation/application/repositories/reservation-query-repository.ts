import { ReservationStatus } from "@/modules/reservations/infra/database/generated/prisma/enums.js"
import type { Paginated } from "@/shared/types/paginated.js"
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
  findAll(props: FindAllReservationsProps): ResultPromise<Paginated<ReservationListItem>>
  getById(props: string): ResultPromise<ReservationListItem>
}