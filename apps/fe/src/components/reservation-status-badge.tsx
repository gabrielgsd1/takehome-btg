import { STATUS_LABEL, type ReservationStatus } from '@/lib/reservation-status'

const styles: Record<ReservationStatus, string> = {
  pending: 'bg-yellow-100',
  confirmed: 'bg-blue-100',
  checked_in: 'bg-purple-100',
  completed: 'bg-green-100',
  cancelled: 'bg-gray-200',
}

export function ReservationStatusBadge({ status }: { status: ReservationStatus }) {
  return (
    <span className={`inline-block px-2 py-0.5 text-xs ${styles[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  )
}
