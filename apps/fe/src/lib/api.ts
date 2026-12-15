import {
  createReservationResponseSchema,
  getReservationResponseSchema,
  listReservationsResponseSchema,
  listSlotsResponseSchema,
  sessionResponseSchema,
  type CreateReservationDto,
  type ListReservationsDto,
  type SlotItemDto,
} from '@takehome-btg/schema'
import type { ReservationAction } from '@/lib/reservation-status'
import type { AuthSession } from '@/lib/auth-session'

const API_BASE = '/api'

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly body?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

function errorMessage(body: unknown, fallback: string): string {
  if (typeof body !== 'object' || body === null || !('message' in body)) {
    return fallback
  }
  const { message } = body
  if (typeof message === 'string') return message
  if (
    typeof message === 'object' &&
    message !== null &&
    'message' in message &&
    typeof message.message === 'string'
  ) {
    return message.message
  }
  return fallback
}

export async function fetchSession(): Promise<AuthSession | null> {
  const res = await fetch(`${API_BASE}/auth/session`, { credentials: 'include' })
  if (res.status === 401) return null
  const body: unknown = await res.json().catch(() => undefined)
  if (!res.ok) throw new ApiError(errorMessage(body, 'Failed to load session'), res.status, body)
  const parsed = sessionResponseSchema.safeParse(body)
  if (!parsed.success) throw new ApiError('Invalid server response', res.status, body)
  return parsed.data.result
}

export async function login(email: string, password: string): Promise<AuthSession> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const body: unknown = await res.json().catch(() => undefined)
  if (!res.ok) throw new ApiError(errorMessage(body, 'Login failed'), res.status, body)
  const parsed = sessionResponseSchema.safeParse(body)
  if (!parsed.success) throw new ApiError('Invalid server response', res.status, body)
  return parsed.data.result
}

export async function logout(): Promise<void> {
  await fetch(`${API_BASE}/auth/logout`, { method: 'POST', credentials: 'include' })
}

export async function apiFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}`, { ...init, credentials: 'include' })
  if (!res.ok) {
    const body: unknown = await res.json().catch(() => undefined)
    throw new ApiError(errorMessage(body, res.statusText || 'API error'), res.status, body)
  }
  return res
}

export async function listReservations(query: ListReservationsDto = { page: 1, perPage: 20 }) {
  const params = new URLSearchParams({ page: String(query.page), perPage: String(query.perPage) })
  if (query.slotId) params.set('slotId', query.slotId)
  if (query.status) params.set('status', query.status)
  if (query.fromDate) params.set('fromDate', query.fromDate.toISOString())
  if (query.toDate) params.set('toDate', query.toDate.toISOString())
  const res = await apiFetch(`/reservations?${params}`)
  const body: unknown = await res.json()
  const parsed = listReservationsResponseSchema.safeParse(body)
  if (!parsed.success) throw new ApiError('Invalid server response', res.status, body)
  return parsed.data
}

export async function listSlots(): Promise<SlotItemDto[]> {
  const res = await apiFetch('/slots')
  const body: unknown = await res.json()
  const parsed = listSlotsResponseSchema.safeParse(body)
  if (!parsed.success) throw new ApiError('Invalid server response', res.status, body)
  return parsed.data.result
}

export async function createReservation(input: CreateReservationDto) {
  const res = await apiFetch('/reservations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      passenger: input.passenger,
      slotId: input.slotId,
      scheduledTo: input.scheduledTo.toISOString(),
    }),
  })
  const body: unknown = await res.json()
  const parsed = createReservationResponseSchema.safeParse(body)
  if (!parsed.success) throw new ApiError('Invalid server response', res.status, body)
  return parsed.data.result
}

const ACTION_PATH: Record<ReservationAction, string> = {
  confirm: 'confirm',
  cancel: 'cancel',
  'check-in': 'check-in',
  complete: 'complete',
}

export async function runReservationAction(id: string, action: ReservationAction) {
  await apiFetch(`/reservations/${id}/${ACTION_PATH[action]}`, { method: 'POST' })
}
