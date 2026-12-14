import { Passenger } from '@/modules/reservations/domain/reservation/enterprise/entities/passenger.js'
import type { Passenger as PrismaPassenger } from '../generated/prisma/client.js'

export function toDomainPassenger(row: PrismaPassenger): Passenger {
  return new Passenger({ id: row.id, name: row.name, document: row.document })
}