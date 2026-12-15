import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { PrismaClient } from './generated/prisma/client.js'

export function resolveDatabaseUrl(): string {
  const fromEnv = process.env.DATABASE_URL
  if (fromEnv?.startsWith('file:')) {
    const filePath = fromEnv.slice('file:'.length)
    if (path.isAbsolute(filePath)) {
      return fromEnv
    }
    return `file:${path.resolve(process.cwd(), filePath)}`
  }

  const databaseDir = path.dirname(fileURLToPath(import.meta.url))
  return `file:${path.join(databaseDir, 'prisma', 'btg.db')}`
}

export function createPrismaClient(): PrismaClient {
  const adapter = new PrismaBetterSqlite3({ url: resolveDatabaseUrl() })
  return new PrismaClient({ adapter })
}