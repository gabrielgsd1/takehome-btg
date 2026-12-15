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