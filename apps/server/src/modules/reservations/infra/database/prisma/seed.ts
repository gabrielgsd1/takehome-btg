import 'dotenv/config'
import { ScryptPasswordHasher } from '../../../../auth/infra/crypto/scrypt-password-hasher.js'
import { runDatabaseSeed } from '../../seed/database-seed.js'
import { createPrismaClient } from '../create-prisma-client.js'

const prisma = createPrismaClient()
const passwords = new ScryptPasswordHasher()

try {
  await runDatabaseSeed(prisma, (password) => passwords.hash(password))
  console.log('Database seed completed.')
} finally {
  await prisma.$disconnect()
}