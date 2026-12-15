import Link from 'next/link'
import { redirect } from 'next/navigation'
import { CreateReservationForm } from '@/components/create-reservation-form'
import { canWriteReservation, requireServerSession } from '@/lib/auth-server'
import { serverListSlots } from '@/lib/server-data'

export default async function NewReservationPage() {
  const session = await requireServerSession()
  if (!canWriteReservation(session.roles)) redirect('/reservations')
  const slots = await serverListSlots()
  return (
    <div className="space-y-4">
      <Link href="/reservations" className="text-sm underline">← Back</Link>
      <h1 className="text-lg font-semibold">New reservation</h1>
      <CreateReservationForm slots={slots} />
    </div>
  )
}
