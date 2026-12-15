import Link from 'next/link'
import { reservationStatusEnum } from '@takehome-btg/schema'
import { canWriteReservation, requireServerSession } from '@/lib/auth-server'
import { parseFromDateParam, parseToDateParam } from '@/lib/format-date'
import { serverListReservations, serverListSlots } from '@/lib/server-data'
import { ReservationsFilters } from './reservations-filters'
import { ReservationsPagination } from './reservations-pagination'
import {
  parseReservationsPage,
  parseReservationsPerPage,
  type ReservationsListSearchParams,
} from './reservations-query'
import { ReservationsTable } from './reservations-table'

type SearchParams = Promise<ReservationsListSearchParams>

function parseStatusParam(value?: string) {
  if (!value?.trim()) return undefined
  const parsed = reservationStatusEnum.safeParse(value.trim())
  return parsed.success ? parsed.data : undefined
}

export default async function ReservationsPage({ searchParams }: { searchParams: SearchParams }) {
  const session = await requireServerSession()
  const params = await searchParams
  const page = parseReservationsPage(params.page)
  const perPage = parseReservationsPerPage(params.perPage)

  const [slots, reservations] = await Promise.all([
    serverListSlots(),
    serverListReservations({
      page,
      perPage,
      slotId: params.slotId?.trim() || undefined,
      status: parseStatusParam(params.status),
      fromDate: parseFromDateParam(params.fromDate),
      toDate: parseToDateParam(params.toDate),
    }),
  ])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-lg font-semibold">Reservations</h1>
        {canWriteReservation(session.roles) ? (
          <Link href="/reservations/new" className="btn-action border border-gray-800 bg-gray-800 px-3 py-1 text-sm text-white hover:border-gray-600">New</Link>
        ) : null}
      </div>
      <ReservationsFilters
        slots={slots}
        status={params.status ?? ''}
        slotId={params.slotId ?? ''}
        fromDate={params.fromDate ?? ''}
        toDate={params.toDate ?? ''}
      />
      <div>
        <ReservationsTable items={reservations.result} />
        <ReservationsPagination
          filters={params}
          count={reservations.count}
          page={reservations.page}
          perPage={reservations.perPage}
        />
      </div>
    </div>
  )
}