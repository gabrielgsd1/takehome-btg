import type {
  IReservationQueryRepository,
  ReservationListItem,
} from '@/modules/reservations/domain/reservation/application/repositories/reservation-query-repository.js'
import type { FindAllReservationsProps } from '@/modules/reservations/domain/reservation/application/repositories/reservation-repository.js'
import { ReservationNotFoundError } from '@/modules/reservations/domain/reservation/application/errors/reservation-not-found-error.js'
import { PersistenceError } from '@/modules/reservations/infra/database/errors/persistence-error.js'
import { fail, ok } from '@/shared/types/result.js'
import type { Prisma } from '../generated/prisma/client.js'
import prisma from '../prisma-client.js'

const listInclude = {
  slot: { select: { id: true, name: true } },
  passenger: { select: { id: true, name: true } },
} as const

function toListItem(row: {
  id: string
  status: ReservationListItem['status']
  scheduledTo: Date
  slot: { id: string; name: string }
  passenger: { id: string; name: string }
}): ReservationListItem {
  return {
    id: row.id,
    status: row.status,
    scheduledAt: row.scheduledTo,
    slot: { id: row.slot.id, slotName: row.slot.name },
    passenger: { id: row.passenger.id, name: row.passenger.name },
  }
}

function buildWhere(props: FindAllReservationsProps): Prisma.ReservationWhereInput {
  return {
    ...(props.status ? { status: props.status } : {}),
    ...(props.slotId ? { slotId: props.slotId } : {}),
    ...(props.fromDate || props.toDate
      ? {
        scheduledTo: {
          ...(props.fromDate ? { gte: props.fromDate } : {}),
          ...(props.toDate ? { lte: props.toDate } : {}),
        },
      }
      : {}),
  }
}

export class PrismaReservationQueryRepository implements IReservationQueryRepository {
  async findAll(props: FindAllReservationsProps) {
    try {
      const page = props.page ?? 1
      const perPage = props.limit ?? 20
      const where = buildWhere(props)

      const [rows, count] = await Promise.all([
        prisma.reservation.findMany({
          where,
          include: listInclude,
          skip: (page - 1) * perPage,
          take: perPage,
          orderBy: { scheduledTo: 'asc' },
        }),
        prisma.reservation.count({ where }),
      ])

      return ok({
        items: rows.map(toListItem),
        count,
        page,
        perPage,
      })
    } catch (error) {
      return fail(new PersistenceError('Failed to list reservations', error))
    }
  }

  async getById(id: string) {
    try {
      const row = await prisma.reservation.findUnique({
        where: { id },
        include: listInclude,
      })
      if (!row) return fail(new ReservationNotFoundError())
      return ok(toListItem(row))
    } catch (error) {
      return fail(new PersistenceError('Failed to get reservation', error))
    }
  }
}