import type { PrismaClient } from '../database/generated/prisma/client.js'
import { SEED_SLOTS, SEED_USERS } from './seed-data.js'

export async function seedSlots(prisma: PrismaClient): Promise<void> {
  for (const slot of SEED_SLOTS) {
    await prisma.slot.upsert({
      where: { id: slot.id },
      create: slot,
      update: { name: slot.name, type: slot.type },
    })
  }
}

export async function seedUsersIfEmpty(
  prisma: PrismaClient,
  hashPassword: (password: string) => string,
): Promise<void> {
  if ((await prisma.user.count()) > 0) return

  for (const row of SEED_USERS) {
    await prisma.user.create({
      data: {
        id: crypto.randomUUID(),
        name: row.name,
        email: row.email,
        passwordHash: hashPassword(row.password),
        userRoleAssignments: {
          create: row.roles.map((role) => ({ role })),
        },
      },
    })
  }
}

export async function runDatabaseSeed(
  prisma: PrismaClient,
  hashPassword: (password: string) => string,
): Promise<void> {
  await seedUsersIfEmpty(prisma, hashPassword)
  await seedSlots(prisma)
}