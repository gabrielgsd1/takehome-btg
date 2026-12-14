type DefaultError = Error

export type Result<T, U extends DefaultError = DefaultError> =
  | {
    success: false;
    error: U;
  }
  | {
    success: true;
    result: T;
  };

export type ResultPromise<T, U extends DefaultError = DefaultError> = Promise<Result<T, U>>

export const ok = <T>(result: T): Result<T> => ({ success: true, result })

export const fail = <E extends Error>(error: E): Result<never, E> => ({
  success: false,
  error,
})