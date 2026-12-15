export type ReservationsListSearchParams = {
  slotId?: string
  fromDate?: string
  toDate?: string
  status?: string
  page?: string
  perPage?: string
}

const DEFAULT_PER_PAGE = 20

export function parseReservationsPage(value?: string): number {
  const n = Number(value)
  if (!Number.isInteger(n) || n < 1) return 1
  return n
}

export function parseReservationsPerPage(value?: string): number {
  const n = Number(value)
  if (!Number.isInteger(n) || n < 1 || n > 100) return DEFAULT_PER_PAGE
  return n
}

export function buildReservationsSearchParams(
  filters: ReservationsListSearchParams,
  overrides?: Partial<{ page: number; perPage: number }>,
): URLSearchParams {
  const params = new URLSearchParams()
  const status = filters.status?.trim()
  const slotId = filters.slotId?.trim()
  const fromDate = filters.fromDate?.trim()
  const toDate = filters.toDate?.trim()
  const page = overrides?.page ?? parseReservationsPage(filters.page)
  const perPage = overrides?.perPage ?? parseReservationsPerPage(filters.perPage)

  if (status) params.set('status', status)
  if (slotId) params.set('slotId', slotId)
  if (fromDate) params.set('fromDate', fromDate)
  if (toDate) params.set('toDate', toDate)
  params.set('page', String(page))
  params.set('perPage', String(perPage))
  return params
}

export function reservationsListHref(
  filters: ReservationsListSearchParams,
  overrides?: Partial<{ page: number; perPage: number }>,
): string {
  const query = buildReservationsSearchParams(filters, overrides).toString()
  return `/reservations?${query}`
}