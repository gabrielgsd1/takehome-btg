'use client'

import { createReservationSchema, type SlotItemDto } from '@takehome-btg/schema'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ApiError, createReservation } from '@/lib/api'

function toDatetimeLocal(date: Date) {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}T${p(date.getHours())}:${p(date.getMinutes())}`
}

const field = 'mt-1 w-full border border-gray-300 px-2 py-1.5 text-sm'

export function CreateReservationForm({ slots }: { slots: SlotItemDto[] }) {
  const router = useRouter()
  const [passengerName, setPassengerName] = useState('')
  const [passengerDocument, setPassengerDocument] = useState('')
  const [slotId, setSlotId] = useState(slots[0]?.id ?? '')
  const [scheduledTo, setScheduledTo] = useState(() => toDatetimeLocal(new Date(Date.now() + 3600000)))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const parsed = createReservationSchema.safeParse({
      passenger: { name: passengerName, document: passengerDocument },
      slotId,
      scheduledTo: new Date(scheduledTo),
    })
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Invalid input')
      return
    }
    setLoading(true)
    try {
      await createReservation(parsed.data)
      router.push('/reservations')
      router.refresh()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not create reservation')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-md space-y-3 border border-gray-200 bg-white p-4">
      <label className="block text-sm">Passenger<input required className={field} value={passengerName} onChange={(e) => setPassengerName(e.target.value)} /></label>
      <label className="block text-sm">Document<input required className={field} value={passengerDocument} onChange={(e) => setPassengerDocument(e.target.value)} /></label>
      <label className="block text-sm">Slot
        <select required className={field} value={slotId} onChange={(e) => setSlotId(e.target.value)}>
          {slots.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      <label className="block text-sm">Date & time<input type="datetime-local" required className={field} value={scheduledTo} onChange={(e) => setScheduledTo(e.target.value)} /></label>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      <button
        type="submit"
        disabled={loading || !slotId}
        className="border border-gray-800 bg-gray-800 px-3 py-1.5 text-sm text-white hover:border-gray-600 disabled:opacity-50 disabled:hover:outline-none"
      >
        {loading ? 'Saving…' : 'Create'}
      </button>
    </form>
  )
}
