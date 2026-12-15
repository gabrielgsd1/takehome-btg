import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { resolveDatabaseUrl } from './database-env.js'
import { PrismaClient } from './generated/prisma/client.js'

export { resolveDatabaseUrl } from './database-env.js'

export function createPrismaClient(): PrismaClient {
  const adapter = new PrismaBetterSqlite3({ url: resolveDatabaseUrl() })
  return new PrismaClient({ adapter })
}