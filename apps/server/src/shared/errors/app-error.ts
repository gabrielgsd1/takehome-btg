export type AppErrorCategory =
  | 'not_found'
  | 'bad_request'
  | 'unauthorized'
  | 'forbidden'
  | 'internal'

export abstract class AppError extends Error {
  abstract readonly code: string
  abstract readonly category: AppErrorCategory

  constructor(message: string) {
    super(message)
    this.name = new.target.name
    Object.setPrototypeOf(this, new.target.prototype)
  }
}