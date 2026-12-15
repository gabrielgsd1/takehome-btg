import type { SlotItemDto } from '@takehome-btg/schema'
import { requireServerSession } from '@/lib/auth-server'
import { serverListSlots } from '@/lib/server-data'

const labels: Record<SlotItemDto['type'], string> = {
  hangar: 'Hangar',
  gate: 'Gate',
  vip_lounge: 'VIP',
}

export default async function SlotsPage() {
  await requireServerSession()
  const slots = await serverListSlots()
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Slots</h1>
      {slots.length === 0 ? <p className="text-sm">No slots.</p> : (
        <ul className="divide-y border border-gray-200 bg-white text-sm">
          {slots.map((s) => (
            <li key={s.id} className="p-2">
              {s.name} <span className="text-gray-500">({labels[s.type]})</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
