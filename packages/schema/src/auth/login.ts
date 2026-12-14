import z from 'zod'
import { apiResultSchema } from '../http/api-response.js'
import { userRoleSchema } from './roles.js'

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
})

export type LoginDto = z.infer<typeof loginSchema>

export const loginResponseSchema = apiResultSchema(
  z.object({
    accessToken: z.string().min(1),
    expiresIn: z.string().min(1),
    roles: z.array(userRoleSchema).min(1),
  }),
)

export type LoginResponseDto = z.infer<typeof loginResponseSchema>