import z from 'zod'

export const userRoleSchema = z.enum(['admin', 'agent', 'viewer'])

export type UserRole = z.infer<typeof userRoleSchema>