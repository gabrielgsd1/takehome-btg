import type { SlotItemDto } from '@takehome-btg/schema'
import { reservationStatusEnum } from '@takehome-btg/schema'

const STATUS_OPTIONS = reservationStatusEnum.options

export function ReservationsFilters({
  slots,
  slotId = '',
  fromDate = '',
  toDate = '',
  status = '',
}: {
  slots: SlotItemDto[]
  slotId?: string
  fromDate?: string
  toDate?: string
  status?: string
}) {
  const field = 'mt-1 border border-gray-300 px-2 py-1 text-sm'
  return (
    <form method="get" className="flex flex-wrap items-end gap-3 border border-gray-200 bg-white p-3 text-sm">
      <label>Status<select name="status" defaultValue={status} className={field}>
        <option value="">All</option>
        {STATUS_OPTIONS.map((s) => (
          <option key={s} value={s}>{s.replace('_', ' ')}</option>
        ))}
      </select></label>
      <label>Slot<select name="slotId" defaultValue={slotId} className={field}>
        <option value="">All</option>
        {slots.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select></label>
      <label>From<input type="date" name="fromDate" defaultValue={fromDate} className={field} /></label>
      <label>To<input type="date" name="toDate" defaultValue={toDate} min={fromDate || undefined} className={field} /></label>
      <button type="submit" className="border border-gray-400 px-3 py-1 hover:border-gray-600">
        Filter
      </button>
    </form>
  )
}
