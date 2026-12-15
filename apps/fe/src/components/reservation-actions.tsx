'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ApiError, runReservationAction } from '@/lib/api'
import { actionsForStatus, type ReservationStatus } from '@/lib/reservation-status'

export function ReservationActions({ reservationId, status }: { reservationId: string; status: ReservationStatus }) {
  const router = useRouter()
  const [acting, setActing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const actions = actionsForStatus(status)
  if (actions.length === 0) return null

  async function run(action: Parameters<typeof runReservationAction>[1]) {
    if (
      action === 'cancel' &&
      !window.confirm('Are you sure you want to cancel this reservation?')
    ) {
      return
    }
    setError(null)
    setActing(true)
    try {
      await runReservationAction(reservationId, action)
      router.refresh()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong')
    } finally {
      setActing(false)
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {actions.map(({ action, label }) => (
          <button
            key={action}
            type="button"
            disabled={acting}
            onClick={() => run(action)}
            className={
              action === 'cancel'
                ? 'border border-red-400 px-3 py-1 text-sm text-red-800 hover:border-red-600'
                : 'border border-gray-800 bg-gray-800 px-3 py-1 text-sm text-white hover:border-gray-600'
            }
          >
            {label}
          </button>
        ))}
      </div>
      {status === 'confirmed' ? (
        <p className="text-xs text-gray-500">Cancellation is allowed up to 4 hours before the scheduled time.</p>
      ) : null}
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
    </div>
  )
}
