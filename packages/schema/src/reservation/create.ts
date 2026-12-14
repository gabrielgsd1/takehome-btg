import z from 'zod'
import { apiResultSchema } from '../http/api-response.js'

export const createReservationSchema = z.object({
  passenger: z.object({
    name: z.string().min(1),
    document: z.string().min(1),
  }),
  scheduledTo: z.coerce.date(),
  slotId: z.uuid(),
})

export type CreateReservationDto = z.infer<typeof createReservationSchema>

export const createReservationResponseSchema = apiResultSchema(
  z.object({
    id: z.uuid(),
    status: z.enum(['pending', 'confirmed', 'checked_in', 'completed', 'cancelled']),
    scheduledTo: z.coerce.date(),
    slotId: z.uuid(),
    passengerId: z.uuid(),
  }),
)

export type CreateReservationResponseDto = z.infer<typeof createReservationResponseSchema>