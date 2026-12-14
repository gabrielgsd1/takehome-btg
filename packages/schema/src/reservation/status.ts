import z from 'zod'

export const reservationStatusEnum = z.enum([
  'pending',
  'confirmed',
  'checked_in',
  'completed',
  'cancelled',
])