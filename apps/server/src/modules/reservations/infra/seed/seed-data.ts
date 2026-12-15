import type { UserRole } from '@takehome-btg/schema'

export const SEED_USERS: Array<{
  name: string
  email: string
  password: string
  roles: UserRole[]
}> = [
  { name: 'Admin', email: 'admin@btg.com', password: 'admin123', roles: ['admin'] },
  { name: 'Agent', email: 'agent@btg.com', password: 'agent123', roles: ['agent'] },
  { name: 'Viewer', email: 'viewer@btg.com', password: 'viewer123', roles: ['viewer'] },
]

export const SEED_SLOTS = [
  {
    id: 'a1111111-1111-4111-8111-111111111101',
    name: 'Hangar A',
    type: 'hangar' as const,
  },
  {
    id: 'a1111111-1111-4111-8111-111111111102',
    name: 'Gate 1',
    type: 'gate' as const,
  },
  {
    id: 'a1111111-1111-4111-8111-111111111103',
    name: 'VIP Lounge',
    type: 'vip_lounge' as const,
  },
  {
    id: 'a1111111-1111-4111-8111-111111111104',
    name: 'Hangar B',
    type: 'hangar' as const,
  },
  {
    id: 'a1111111-1111-4111-8111-111111111105',
    name: 'Gate 2',
    type: 'gate' as const,
  },
  {
    id: 'a1111111-1111-4111-8111-111111111106',
    name: 'VIP Suite',
    type: 'vip_lounge' as const,
  },
] as const

type SeedReservationStatus =
  | 'pending'
  | 'confirmed'
  | 'checked_in'
  | 'completed'
  | 'cancelled'

export const SEED_RESERVATIONS: Array<{
  id: string
  status: SeedReservationStatus
  slotId: string
  scheduledTo: Date
  checkedInAt: Date | null
  passenger: { id: string; name: string; document: string }
}> = [
  {
    id: 'b1111111-1111-4111-8111-111111111101',
    status: 'pending',
    slotId: SEED_SLOTS[0].id,
    scheduledTo: new Date('2030-07-10T09:00:00.000Z'),
    checkedInAt: null,
    passenger: {
      id: 'c1111111-1111-4111-8111-111111111101',
      name: 'Seed Pending Pax',
      document: 'SEED-STATUS-PENDING',
    },
  },
  {
    id: 'b1111111-1111-4111-8111-111111111102',
    status: 'confirmed',
    slotId: SEED_SLOTS[1].id,
    scheduledTo: new Date('2030-07-11T11:30:00.000Z'),
    checkedInAt: null,
    passenger: {
      id: 'c1111111-1111-4111-8111-111111111102',
      name: 'Seed Confirmed Pax',
      document: 'SEED-STATUS-CONFIRMED',
    },
  },
  {
    id: 'b1111111-1111-4111-8111-111111111103',
    status: 'checked_in',
    slotId: SEED_SLOTS[2].id,
    scheduledTo: new Date('2030-07-12T14:00:00.000Z'),
    checkedInAt: new Date('2030-07-12T13:45:00.000Z'),
    passenger: {
      id: 'c1111111-1111-4111-8111-111111111103',
      name: 'Seed Checked-in Pax',
      document: 'SEED-STATUS-CHECKED-IN',
    },
  },
  {
    id: 'b1111111-1111-4111-8111-111111111104',
    status: 'completed',
    slotId: SEED_SLOTS[3].id,
    scheduledTo: new Date('2030-07-08T16:00:00.000Z'),
    checkedInAt: new Date('2030-07-08T15:50:00.000Z'),
    passenger: {
      id: 'c1111111-1111-4111-8111-111111111104',
      name: 'Seed Completed Pax',
      document: 'SEED-STATUS-COMPLETED',
    },
  },
  {
    id: 'b1111111-1111-4111-8111-111111111105',
    status: 'cancelled',
    slotId: SEED_SLOTS[4].id,
    scheduledTo: new Date('2030-07-15T08:00:00.000Z'),
    checkedInAt: null,
    passenger: {
      id: 'c1111111-1111-4111-8111-111111111105',
      name: 'Seed Cancelled Pax',
      document: 'SEED-STATUS-CANCELLED',
    },
  },
]