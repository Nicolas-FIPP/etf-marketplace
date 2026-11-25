export type ApiErrorCode = 'not_found' | 'unavailable'

export interface ApiError {
  code: ApiErrorCode
  message: string
}
