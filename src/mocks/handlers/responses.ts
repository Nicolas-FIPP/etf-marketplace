import { HttpStatusCode } from 'axios'
import { HttpResponse } from 'msw'
import type { ApiError } from '@/contracts/error'

function respond(status: HttpStatusCode, error: ApiError) {
  return HttpResponse.json(error, { status })
}

export function noContent() {
  return new HttpResponse(null, { status: HttpStatusCode.NoContent })
}

export function notFound(message: string) {
  return respond(HttpStatusCode.NotFound, { code: 'not_found', message })
}

export function conflict(fields: Record<string, string>) {
  return respond(HttpStatusCode.Conflict, {
    code: 'conflict',
    message: 'Revise os campos destacados.',
    fields,
  })
}

export function invalid(fields: Record<string, string>) {
  return respond(HttpStatusCode.UnprocessableEntity, {
    code: 'validation',
    message: 'Revise os campos destacados.',
    fields,
  })
}

export function invalidCredentials() {
  return respond(HttpStatusCode.Unauthorized, {
    code: 'invalid_credentials',
    message: 'E-mail ou senha incorretos.',
  })
}

export function sessionExpired() {
  return respond(HttpStatusCode.Unauthorized, {
    code: 'session_expired',
    message: 'Sua sessão expirou. Entre novamente.',
  })
}
