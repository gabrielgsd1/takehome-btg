import z from 'zod'
import { apiPaginatedResultSchema } from '../http/api-response.js'
import { reservationStatusEnum } from './status.js'

export const listReservationsSchema = z.object({
  status: reservationStatusEnum.optional(),
  fromDate: z.coerce.date().optional(),
  toDate: z.coerce.date().optional(),
  slotId: z.uuid().optional(),
  page: z.coerce.number().int().min(1).default(1),
  perPage: z.coerce.number().int().min(1).max(100).default(20),
})

export const reservationListItemResponseSchema = z.object({
  id: z.uuid(),
  status: reservationStatusEnum,
  scheduledTo: z.coerce.date(),
  slot: z.object({
    id: z.uuid(),
    name: z.string()
  }),
  passenger: z.object({
    id: z.uuid(),
    name: z.string()
  })
})
export type ListReservationsDto = z.infer<typeof listReservationsSchema>

export const listReservationsResponseSchema = apiPaginatedResultSchema(
  reservationListItemResponseSchema,
)

export type ListReservationsResponseDto = z.infer<typeof listReservationsResponseSchema>
