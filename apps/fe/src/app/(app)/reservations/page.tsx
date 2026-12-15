import Link from 'next/link'
import type { ListReservationsDto } from '@takehome-btg/schema'
import { reservationStatusEnum } from '@takehome-btg/schema'
import { canWriteReservation, requireServerSession } from '@/lib/auth-server'
import { parseFromDateParam, parseToDateParam } from '@/lib/format-date'
import { serverListReservations, serverListSlots } from '@/lib/server-data'
import { ReservationsFilters } from './reservations-filters'
import { ReservationsTable } from './reservations-table'

type SearchParams = Promise<{ slotId?: string; fromDate?: string; toDate?: string; status?: string }>

function parseStatusParam(value?: string): ListReservationsDto['status'] | undefined {
  if (!value?.trim()) return undefined
  const parsed = reservationStatusEnum.safeParse(value.trim())
  return parsed.success ? parsed.data : undefined
}

export default async function ReservationsPage({ searchParams }: { searchParams: SearchParams }) {
  const session = await requireServerSession()
  const params = await searchParams
  const [slots, reservations] = await Promise.all([
    serverListSlots(),
    serverListReservations({
      page: 1,
      perPage: 20,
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
          <Link href="/reservations/new" className="bg-gray-800 px-3 py-1 text-sm text-white">New</Link>
        ) : null}
      </div>
      <ReservationsFilters
        slots={slots}
        status={params.status ?? ''}
        slotId={params.slotId ?? ''}
        fromDate={params.fromDate ?? ''}
        toDate={params.toDate ?? ''}
      />
      <ReservationsTable items={reservations.result} />
    </div>
  )
}
