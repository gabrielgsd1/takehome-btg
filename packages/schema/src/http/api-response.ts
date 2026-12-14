import z from 'zod'

/** { result: T } */
export function apiResultSchema<T extends z.ZodType>(data: T) {
  return z.object({
    result: data,
  })
}

export const paginationMetaSchema = z.object({
  count: z.number().int().nonnegative(),
  page: z.number().int().min(1),
  perPage: z.number().int().min(1),
})

/** { result: T[], count, page, perPage } */
export function apiPaginatedResultSchema<T extends z.ZodType>(item: T) {
  return z.object({
    result: z.array(item),
    count: paginationMetaSchema.shape.count,
    page: paginationMetaSchema.shape.page,
    perPage: paginationMetaSchema.shape.perPage,
  })
}