import {
  createReservationSchema,
  createReservationResponseSchema,
  CreateReservationDto,
  CreateReservationResponseDto,
} from './create.js'
import {
  listReservationsSchema,
  listReservationsResponseSchema,
  reservationListItemResponseSchema,
  ListReservationsDto,
  ListReservationsResponseDto,
} from './list.js'
import {
  getReservationSchema,
  getReservationResponseSchema,
  GetReservationDto,
  GetReservationResponseDto,
} from './get.js'
import { reservationStatusEnum } from './status.js'
import { listSlotsResponseSchema, slotItemSchema, type ListSlotsResponseDto, type SlotItemDto } from './slots.js'

export { reservationStatusEnum }

export { type GetReservationDto }
export { type GetReservationResponseDto }
export { type CreateReservationDto }
export { type CreateReservationResponseDto }
export { type ListReservationsDto }
export { type ListReservationsResponseDto }
export { type SlotItemDto }
export { type ListSlotsResponseDto }

export {
  createReservationSchema,
  createReservationResponseSchema,
  listReservationsSchema,
  listReservationsResponseSchema,
  reservationListItemResponseSchema,
  getReservationSchema,
  getReservationResponseSchema,
  listSlotsResponseSchema,
  slotItemSchema,
}

export { apiResultSchema, apiPaginatedResultSchema, paginationMetaSchema } from '../http/api-response.js'