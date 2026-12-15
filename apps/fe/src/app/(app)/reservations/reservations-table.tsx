import type { z } from 'zod'
import Link from 'next/link'
import { ReservationStatusBadge } from '@/components/reservation-status-badge'
import { formatDateTimeShort } from '@/lib/format-date'
import type { ReservationStatus } from '@/lib/reservation-status'
import type { reservationListItemResponseSchema } from '@takehome-btg/schema'

type Item = z.infer<typeof reservationListItemResponseSchema>

export function ReservationsTable({ items }: { items: Item[] }) {
  if (items.length === 0) return <p className="text-sm text-gray-600">No reservations found.</p>
  return (
    <table className="w-full border border-gray-200 bg-white text-sm">
      <thead className="border-b bg-gray-50 text-left">
        <tr>
          <th className="p-2">Passenger</th>
          <th className="p-2">Slot</th>
          <th className="p-2">Scheduled</th>
          <th className="p-2">Status</th>
          <th className="p-2" />
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id} className="border-t">
            <td className="p-2">{item.passenger.name}</td>
            <td className="p-2">{item.slot.name}</td>
            <td className="p-2">{formatDateTimeShort(item.scheduledTo)}</td>
            <td className="p-2"><ReservationStatusBadge status={item.status as ReservationStatus} /></td>
            <td className="p-2 text-right"><Link className="underline" href={`/reservations/${item.id}`}>View</Link></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
