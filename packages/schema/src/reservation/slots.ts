import z from 'zod'
import { apiResultSchema } from '../http/api-response.js'

export const slotItemSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  type: z.enum(['hangar', 'gate', 'vip_lounge']),
})

export type SlotItemDto = z.infer<typeof slotItemSchema>

export const listSlotsResponseSchema = apiResultSchema(z.array(slotItemSchema))

export type ListSlotsResponseDto = z.infer<typeof listSlotsResponseSchema>