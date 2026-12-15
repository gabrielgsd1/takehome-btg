import 'server-only'
import {
  createReservationResponseSchema,
  getReservationResponseSchema,
  listReservationsResponseSchema,
  listSlotsResponseSchema,
  type CreateReservationDto,
  type ListReservationsDto,
} from '@takehome-btg/schema'
import { cookies } from 'next/headers'
import { ACCESS_TOKEN_COOKIE, getBackendUrl } from '@/lib/server-api'

async function serverFetch(path: string, init?: RequestInit) {
  const token = (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value
  const headers = new Headers(init?.headers)
  if (token) headers.set('Authorization', `Bearer ${token}`)
  return fetch(`${getBackendUrl()}${path}`, { ...init, headers, cache: 'no-store' })
}

export async function serverListSlots() {
  const res = await serverFetch('/slots')
  const body: unknown = await res.json().catch(() => undefined)
  if (!res.ok) throw new Error('Failed to list slots')
  const parsed = listSlotsResponseSchema.safeParse(body)
  if (!parsed.success) throw new Error('Invalid slots response')
  return parsed.data.result
}

export async function serverListReservations(query: ListReservationsDto) {
  const params = new URLSearchParams({ page: String(query.page), perPage: String(query.perPage) })
  if (query.slotId) params.set('slotId', query.slotId)
  if (query.status) params.set('status', query.status)
  if (query.fromDate) params.set('fromDate', query.fromDate.toISOString())
  if (query.toDate) params.set('toDate', query.toDate.toISOString())
  const res = await serverFetch(`/reservations?${params}`)
  const body: unknown = await res.json().catch(() => undefined)
  if (!res.ok) throw new Error('Failed to list reservations')
  const parsed = listReservationsResponseSchema.safeParse(body)
  if (!parsed.success) throw new Error('Invalid list response')
  return parsed.data
}

export async function serverGetReservation(id: string) {
  const res = await serverFetch(`/reservations/${id}`)
  const body: unknown = await res.json().catch(() => undefined)
  if (res.status === 404) return null
  if (!res.ok) throw new Error('Failed to get reservation')
  const parsed = getReservationResponseSchema.safeParse(body)
  if (!parsed.success) throw new Error('Invalid reservation response')
  return parsed.data.result
}
