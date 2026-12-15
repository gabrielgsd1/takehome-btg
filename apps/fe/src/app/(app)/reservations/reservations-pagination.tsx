import Link from 'next/link'
import { ReservationsPerPage } from './reservations-per-page'
import { reservationsListHref, type ReservationsListSearchParams } from './reservations-query'

const linkClass =
  'btn-action border border-gray-400 px-3 py-1 hover:border-gray-600 hover:bg-gray-50'
const disabledClass = 'border border-gray-200 px-3 py-1 text-gray-400'

export function ReservationsPagination({
  filters,
  count,
  page,
  perPage,
}: {
  filters: ReservationsListSearchParams
  count: number
  page: number
  perPage: number
}) {
  const totalPages = Math.max(1, Math.ceil(count / perPage))
  const safePage = Math.min(Math.max(page, 1), totalPages)
  const rangeStart = count === 0 ? 0 : (safePage - 1) * perPage + 1
  const rangeEnd = count === 0 ? 0 : Math.min(safePage * perPage, count)

  const pageLink = (targetPage: number) =>
    reservationsListHref(filters, { page: targetPage, perPage })

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border border-t-0 border-gray-200 bg-white px-3 py-2 text-sm">
      <div className="flex flex-wrap items-center gap-4">
        <p className="text-gray-600">
          {count === 0
            ? 'No results'
            : `Showing ${rangeStart}–${rangeEnd} of ${count}`}
        </p>
        <ReservationsPerPage filters={filters} perPage={perPage} />
      </div>
      <div className="flex items-center gap-2">
        {safePage > 1 ? (
          <Link href={pageLink(safePage - 1)} className={linkClass}>
            Previous
          </Link>
        ) : (
          <span className={disabledClass}>Previous</span>
        )}
        <span className="text-gray-600">
          Page {safePage} of {totalPages}
        </span>
        {safePage < totalPages ? (
          <Link href={pageLink(safePage + 1)} className={linkClass}>
            Next
          </Link>
        ) : (
          <span className={disabledClass}>Next</span>
        )}
      </div>
    </div>
  )
}