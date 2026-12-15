import { Injectable, OnModuleInit } from '@nestjs/common'
import prisma from '../database/prisma-client.js'
import { seedSlots } from './database-seed.js'

@Injectable()
export class ReservationSeedService implements OnModuleInit {
  async onModuleInit() {
    await seedSlots(prisma)
  }
}