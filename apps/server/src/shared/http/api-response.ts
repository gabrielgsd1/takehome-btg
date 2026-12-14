import type { Paginated } from '@/shared/types/paginated.js'

export type ApiResult<T> = {
  result: T
}

export type ApiPaginatedResult<T> = ApiResult<T[]> & {
  count: number
  page: number
  perPage: number
}

export function apiResult<T>(result: T): ApiResult<T> {
  return { result }
}

export function apiPaginatedResult<T>(
  page: Paginated<T>,
): ApiPaginatedResult<T> {
  return {
    result: page.items,
    count: page.count,
    page: page.page,
    perPage: page.perPage,
  }
}