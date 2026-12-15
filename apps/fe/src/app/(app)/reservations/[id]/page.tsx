import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ReservationActions } from '@/components/reservation-actions'
import { ReservationStatusBadge } from '@/components/reservation-status-badge'
import { canWriteReservation, requireServerSession } from '@/lib/auth-server'
import { formatDateTimeLong } from '@/lib/format-date'
import type { ReservationStatus } from '@/lib/reservation-status'
import { serverGetReservation } from '@/lib/server-data'

type Params = Promise<{ id: string }>

export default async function ReservationDetailPage({ params }: { params: Params }) {
  const session = await requireServerSession()
  const { id } = await params
  const item = await serverGetReservation(id)
  if (!item) notFound()
  const status = item.status as ReservationStatus

  return (
    <div className="space-y-4">
      <Link href="/reservations" className="text-sm underline">← Back</Link>
      <h1 className="text-lg font-semibold">{item.passenger.name}</h1>
      <ReservationStatusBadge status={status} />
      <dl className="space-y-2 border border-gray-200 bg-white p-3 text-sm">
        <div><dt className="text-gray-500">Slot</dt><dd>{item.slot.name}</dd></div>
        <div><dt className="text-gray-500">Scheduled</dt><dd>{formatDateTimeLong(item.scheduledTo)}</dd></div>
        <div><dt className="text-gray-500">ID</dt><dd className="font-mono text-xs">{item.id}</dd></div>
      </dl>
      {canWriteReservation(session.roles) ? <ReservationActions reservationId={id} status={status} /> : null}
    </div>
  )
}
