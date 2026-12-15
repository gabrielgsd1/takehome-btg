import type { PrismaClient } from '../database/generated/prisma/client.js'
import { SEED_RESERVATIONS, SEED_SLOTS, SEED_USERS } from './seed-data.js'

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

export async function seedReservations(prisma: PrismaClient): Promise<void> {
  for (const row of SEED_RESERVATIONS) {
    await prisma.passenger.upsert({
      where: { id: row.passenger.id },
      create: row.passenger,
      update: { name: row.passenger.name, document: row.passenger.document },
    })

    await prisma.reservation.upsert({
      where: { id: row.id },
      create: {
        id: row.id,
        slotId: row.slotId,
        passengerId: row.passenger.id,
        scheduledTo: row.scheduledTo,
        status: row.status,
        checkedInAt: row.checkedInAt,
      },
      update: {
        slotId: row.slotId,
        passengerId: row.passenger.id,
        scheduledTo: row.scheduledTo,
        status: row.status,
        checkedInAt: row.checkedInAt,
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
  await seedReservations(prisma)
}