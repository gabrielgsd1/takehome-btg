import z from 'zod'
import { apiResultSchema } from '../http/api-response.js'
import { reservationListItemResponseSchema } from './list.js'

export const getReservationSchema = z.object({ id: z.uuid() })

export type GetReservationDto = z.infer<typeof getReservationSchema>

export const getReservationResponseSchema = apiResultSchema(
  reservationListItemResponseSchema,
)

export type GetReservationResponseDto = z.infer<typeof getReservationResponseSchema>