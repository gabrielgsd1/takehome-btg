import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { config } from 'dotenv'

export const serverRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../../../../',
)

const databaseDir = path.dirname(fileURLToPath(import.meta.url))

let serverEnvLoaded = false

export function loadServerEnv(): void {
  if (serverEnvLoaded) {
    return
  }
  config({ path: path.join(serverRoot, '.env') })
  serverEnvLoaded = true
}

export function resolveDatabaseUrl(): string {
  loadServerEnv()

  const fromEnv = process.env.DATABASE_URL
  if (fromEnv?.startsWith('file:')) {
    const filePath = fromEnv.slice('file:'.length)
    if (path.isAbsolute(filePath)) {
      return fromEnv
    }
    return `file:${path.resolve(serverRoot, filePath)}`
  }
  if (fromEnv) {
    return fromEnv
  }

  return `file:${path.join(databaseDir, 'prisma', 'btg.db')}`
}

export function resolveDatasourceUrl(): string | undefined {
  loadServerEnv()

  const fromEnv = process.env.DATABASE_URL
  if (!fromEnv) {
    return undefined
  }
  if (!fromEnv.startsWith('file:')) {
    return fromEnv
  }
  const filePath = fromEnv.slice('file:'.length)
  if (path.isAbsolute(filePath)) {
    return fromEnv
  }
  return `file:${path.resolve(serverRoot, filePath)}`
}