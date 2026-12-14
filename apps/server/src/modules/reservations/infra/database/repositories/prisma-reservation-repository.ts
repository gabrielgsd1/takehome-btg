import type { IReservationRepository, FindAllReservationsProps } from '@/modules/reservations/domain/reservation/application/repositories/reservation-repository.js'
import { fail, ok } from '@/shared/types/result.js'
import prisma from '../prisma-client.js'
import { toDomainReservation, toPrismaReservationUpsert } from '../mappers/reservation.mapper.js'

export class PrismaReservationRepository implements IReservationRepository {
  async findAll(props: FindAllReservationsProps) {
    try {
      const page = props.page ?? 1
      const limit = props.limit ?? 20
      const rows = await prisma.reservation.findMany({
        where: {
          ...(props.status ? { status: props.status } : {}),
          ...(props.fromDate || props.toDate
            ? {
              scheduledTo: {
                ...(props.fromDate ? { gte: props.fromDate } : {}),
                ...(props.toDate ? { lte: props.toDate } : {}),
              },
            }
            : {}),
        },
        skip: (page - 1) * limit,
        take: limit,
      })
      return ok(rows.map(toDomainReservation))
    } catch (error) {
      return fail(error instanceof Error ? error : new Error('Failed to list reservations'))
    }
  }

  async save(reservation: import('@/modules/reservations/domain/reservation/enterprise/entities/reservation.js').Reservation) {
    try {
      const data = toPrismaReservationUpsert(reservation)
      const row = await prisma.reservation.upsert({
        where: { id: reservation.id },
        create: data,
        update: {
          status: data.status,
          updatedAt: data.updatedAt,
          ...(data.checkedInAt ? { checkedInAt: data.checkedInAt } : {}),
        },
      })
      return ok(toDomainReservation(row))
    } catch (error) {
      return fail(error instanceof Error ? error : new Error('Failed to save reservation'))
    }
  }

  async getById(id: string) {
    try {
      const row = await prisma.reservation.findUnique({ where: { id } })
      if (!row) return fail(new Error('Reservation not found'))
      return ok(toDomainReservation(row))
    } catch (error) {
      return fail(error instanceof Error ? error : new Error('Failed to get reservation'))
    }
  }

  async isAvailable({ slotId, scheduledTo }: { slotId: string; scheduledTo: Date }) {
    try {
      const conflict = await prisma.reservation.findFirst({
        where: {
          slotId,
          scheduledTo,
          status: { notIn: ['cancelled', 'completed'] },
        },
      })
      return ok(!conflict)
    } catch (error) {
      return fail(error instanceof Error ? error : new Error('Failed to check availability'))
    }
  }
}