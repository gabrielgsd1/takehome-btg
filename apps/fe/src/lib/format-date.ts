export function formatDateTimeShort(date: Date): string {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'short', timeStyle: 'short' }).format(date)
}

export function formatDateTimeLong(date: Date): string {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeStyle: 'short' }).format(date)
}

export function parseFromDateParam(value: string | undefined): Date | undefined {
  if (!value?.trim()) return undefined
  const d = new Date(`${value}T00:00:00`)
  return Number.isNaN(d.getTime()) ? undefined : d
}

export function parseToDateParam(value: string | undefined): Date | undefined {
  if (!value?.trim()) return undefined
  const d = new Date(`${value}T23:59:59.999`)
  return Number.isNaN(d.getTime()) ? undefined : d
}
