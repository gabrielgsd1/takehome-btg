export type ReservationStatus =
  | 'pending'
  | 'confirmed'
  | 'cancelled'
  | 'completed'
  | 'checked_in'

export type ReservationAction = 'confirm' | 'cancel' | 'check-in' | 'complete'

export const STATUS_LABEL: Record<ReservationStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  checked_in: 'Checked in',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

export function actionsForStatus(status: ReservationStatus) {
  const map: Record<ReservationStatus, Array<{ action: ReservationAction; label: string }>> = {
    pending: [{ action: 'confirm', label: 'Confirm' }],
    confirmed: [
      { action: 'check-in', label: 'Check in' },
      { action: 'cancel', label: 'Cancel' },
    ],
    checked_in: [{ action: 'complete', label: 'Complete' }],
    cancelled: [],
    completed: [],
  }
  return map[status]
}
