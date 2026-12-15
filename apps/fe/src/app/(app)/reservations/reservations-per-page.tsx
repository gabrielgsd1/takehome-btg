'use client'

import { useRouter } from 'next/navigation'
import {
  buildReservationsSearchParams,
  type ReservationsListSearchParams,
} from './reservations-query'

export const RESERVATIONS_PER_PAGE_OPTIONS = [10, 20, 50] as const

export function ReservationsPerPage({
  filters,
  perPage,
}: {
  filters: ReservationsListSearchParams
  perPage: number
}) {
  const router = useRouter()
  const options = Array.from(
    new Set([...RESERVATIONS_PER_PAGE_OPTIONS, perPage]),
  ).sort((a, b) => a - b)

  return (
    <label className="flex items-center gap-2 text-gray-600">
      Per page
      <select
        className="border border-gray-300 bg-white px-2 py-1 text-gray-900"
        value={perPage}
        onChange={(event) => {
          const nextPerPage = Number(event.target.value)
          const params = buildReservationsSearchParams(filters, {
            page: 1,
            perPage: nextPerPage,
          })
          router.push(`/reservations?${params}`)
        }}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}