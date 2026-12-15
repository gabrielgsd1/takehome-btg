import { execSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { INestApplication } from '@nestjs/common'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import request from 'supertest'

const databaseRoot = join(
  fileURLToPath(new URL('.', import.meta.url)),
  '../src/modules/reservations/infra/database',
)
const tmpDir = mkdtempSync(join(tmpdir(), 'btg-integration-'))
const dbPath = join(tmpDir, 'integration.db')

describe('POST /reservations (integration)', () => {
  let app: INestApplication
  let accessToken: string
  const slotId = 'a1111111-1111-4111-8111-111111111101'

  beforeAll(async () => {
    process.env.DATABASE_URL = `file:${dbPath}`
    process.env.JWT_SECRET = 'integration-test-secret'

    execSync('npx prisma migrate deploy', {
      cwd: databaseRoot,
      env: process.env,
      stdio: 'pipe',
    })

    const { Test } = await import('@nestjs/testing')
    const { AppModule } = await import('../src/app.module.js')

    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile()

    app = moduleRef.createNestApplication()
    await app.init()

    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@btg.com', password: 'admin123' })
      .expect(200)

    accessToken = loginResponse.body.result.accessToken as string
    expect(accessToken).toBeTruthy()
  }, 120_000)

  afterAll(async () => {
    await app?.close()
    rmSync(tmpDir, { recursive: true, force: true })
  })

  it('creates a reservation through controller, use case and repository', async () => {
    const scheduledTo = '2035-03-20T15:30:00.000Z'

    const response = await request(app.getHttpServer())
      .post('/reservations')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        slotId,
        scheduledTo,
        passenger: { name: 'Integration Pax', document: 'INT-001' },
      })
      .expect(201)

    expect(response.body.result.id).toBeTruthy()
    expect(response.body.result.status).toBe('pending')

    const { default: prisma } = await import(
      '../src/modules/reservations/infra/database/prisma-client.js'
    )
    const row = await prisma.reservation.findUnique({
      where: { id: response.body.result.id as string },
    })
    expect(row?.slotId).toBe(slotId)
    expect(row?.status).toBe('pending')
  })

  it('returns forbidden when viewer tries to create a reservation', async () => {
    const viewerLogin = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'viewer@btg.com', password: 'viewer123' })
      .expect(200)

    const viewerToken = viewerLogin.body.result.accessToken as string

    await request(app.getHttpServer())
      .post('/reservations')
      .set('Authorization', `Bearer ${viewerToken}`)
      .send({
        slotId,
        scheduledTo: '2035-04-01T10:00:00.000Z',
        passenger: { name: 'Viewer Pax', document: 'INT-VIEWER' },
      })
      .expect(403)
  })
})