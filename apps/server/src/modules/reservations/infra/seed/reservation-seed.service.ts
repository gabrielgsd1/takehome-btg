import { Injectable, OnModuleInit } from '@nestjs/common'
import prisma from '../database/prisma-client.js'

const SEED_SLOTS = [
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
]

@Injectable()
export class ReservationSeedService implements OnModuleInit {
  async onModuleInit() {
    for (const slot of SEED_SLOTS) {
      await prisma.slot.upsert({
        where: { id: slot.id },
        create: slot,
        update: { name: slot.name, type: slot.type },
      })
    }
  }
}