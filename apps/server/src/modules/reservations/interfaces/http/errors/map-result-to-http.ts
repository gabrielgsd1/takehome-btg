import { throwFromAppError } from '@/shared/http/map-app-error-to-http.js'

export function throwFromResultError(error: Error): never {
  return throwFromAppError(error)
}