import z from 'zod'
import { apiResultSchema } from '../http/api-response.js'
import { userRoleSchema } from './roles.js'

export const authSessionSchema = z.object({
  email: z.string(),
  roles: z.array(userRoleSchema),
  expiresIn: z.literal('1d'),
})

export type AuthSessionDto = z.infer<typeof authSessionSchema>

export const sessionResponseSchema = apiResultSchema(authSessionSchema)

export type SessionResponseDto = z.infer<typeof sessionResponseSchema>