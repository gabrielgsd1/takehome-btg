import { HttpException, HttpStatus } from '@nestjs/common'
import { AppError } from '@/shared/errors/app-error.js'

const STATUS = {
  not_found: HttpStatus.NOT_FOUND,
  bad_request: HttpStatus.BAD_REQUEST,
  unauthorized: HttpStatus.UNAUTHORIZED,
  forbidden: HttpStatus.FORBIDDEN,
  internal: HttpStatus.INTERNAL_SERVER_ERROR,
} as const

export function throwFromAppError(error: Error): never {
  if (error instanceof AppError) {
    throw new HttpException(
      { code: error.code, message: error.message },
      STATUS[error.category],
    )
  }
  throw new HttpException(
    { code: 'UNEXPECTED_ERROR', message: 'Unexpected error' },
    HttpStatus.INTERNAL_SERVER_ERROR,
  )
}